require "yaml"
require "json"
require "fileutils"

ROOT = File.expand_path("..", __dir__)
DATA_FILE = File.join(ROOT, "data", "IP_cki_questions.md")
IMAGE_SOURCE = File.join(ROOT, "data", "images")
APP_SOURCE = File.join(ROOT, "src", "app.js")
STYLE_SOURCE = File.join(ROOT, "src", "styles.css")

documents = YAML.load_stream(File.read(DATA_FILE, encoding: "UTF-8")).compact

def review_topic(source_topic)
  case source_topic
  when "OSPF" then "OSPF"
  when "BGP" then "BGP"
  when /VPN|Private network|DHCP|Broadcast/i then "Private Network & VPN"
  when /Internet gateway|ISP/i then "Internet backbone & IP"
  when /NAT|DNS|Firewall|Email|FTP/i then "BGP, NAT & Firewall"
  when /multicast|IGMP|PIM|QoS/i then "Multicast & QoS"
  else
    abort("Unmapped review topic: #{source_topic}")
  end
end

def app_topic(page, source_topic)
  case page
  when 1..11 then "Internet backbone & IP"
  when 12..27 then "RIP & dynamic routing"
  when 28..60 then "OSPF"
  when 61..75 then "BGP"
  when 76..91 then "Private Network & VPN"
  when 92..105 then review_topic(source_topic)
  when 107..123 then "IP & Static Routing"
  when 125..151 then "RIP & OSPF nâng cao"
  when 153..177 then "BGP, NAT & Firewall"
  else "Multicast & QoS"
  end
end

def convert_question(doc)
  type = doc["type"]
  question = {
    "id" => doc["id"],
    "sourceLabel" => doc["label"],
    "page" => doc["source_pages"].first,
    "source_pages" => doc["source_pages"],
    "topic" => app_topic(doc["source_pages"].first, doc["topic"]),
    "prompt" => doc["prompt"].strip,
    "type" => type,
    "points" => doc["points"] || 1,
    "image" => nil,
    "explanation" => doc["explanation"],
  }

  if doc["images"]&.any?
    question["image"] = File.join("data", "images", File.basename(doc["images"].first))
  end

  case type
  when "single_choice", "multiple_choice"
    answers = doc["answer"] || []
    question["type"] = type == "single_choice" ? "single" : "multiple"
    question["options"] = (doc["options"] || []).map do |option|
      {"text" => option["text"], "correct" => answers.include?(option["id"])}
    end
  when "compound"
    question["options"] = []
    question["parts"] = (doc["parts"] || []).map do |part|
      converted = {
        "prompt" => part["prompt"],
        "input" => part["input"],
        "answer" => part["answer"] || [],
      }
      if part["input"] == "select"
        converted["options"] = part["options"]
        converted["correct"] = part["options"].index((part["answer"] || []).first)
      end
      converted
    end
  when "free_response"
    question["options"] = []
    question["answer"] = doc["answer"] || []
    question["accepted_answers"] = doc["accepted_answers"] || []
  when "true_false_group"
    question["type"] = "compound"
    question["options"] = []
    question["parts"] = (doc["statements"] || []).map do |statement|
      correct = statement["answer"] == true ? 0 : 1
      {
        "prompt" => statement["text"],
        "input" => "select",
        "options" => ["Đúng", "Sai"],
        "correct" => correct,
        "answer" => [correct.zero? ? "Đúng" : "Sai"],
      }
    end
  end
  question
end

# The source PDF truncates this item after one ungraded option.
documents.reject! { |doc| doc["id"] == "p112-cau-12" }
questions = documents.map { |doc| convert_question(doc) }

ids = questions.map { |question| question["id"] }
abort("Duplicate question IDs detected") unless ids.uniq.length == ids.length

questions.each do |question|
  next unless question["image"]
  local_image = File.join(ROOT, question["image"])
  abort("Missing image: #{question["image"]}") unless File.exist?(local_image)
end

serialized = JSON.pretty_generate(questions)
app_source = File.read(APP_SOURCE, encoding: "UTF-8")
File.write(File.join(ROOT, "app.js"), "window.QUIZ_DATA = #{serialized};\n\n#{app_source}")
FileUtils.cp(STYLE_SOURCE, File.join(ROOT, "styles.css"))

puts "Built #{questions.length} questions"
puts "Validated #{Dir.glob(File.join(IMAGE_SOURCE, '*')).length} images"
