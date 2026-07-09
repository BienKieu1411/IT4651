const topics = [
  "Internet backbone & IP", "RIP & dynamic routing", "OSPF", "BGP",
  "Private Network & VPN", "IP & Static Routing",
  "RIP & OSPF nâng cao", "BGP, NAT & Firewall", "Multicast & QoS"
];

const state = {
  items: [], topic: topics[0], filter: "all", query: "",
  answers: {}, results: {},
  progress: JSON.parse(localStorage.getItem("ip-quiz-progress-v2") || "{}")
};
const $ = s => document.querySelector(s);
const normalize = s => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

async function loadQuiz() {
  state.items = window.QUIZ_DATA || [];
  if (!state.items.length) {
    $("#emptyState").hidden = false;
    $("#emptyState").innerHTML = "<span>!</span><h3>Không tải được dữ liệu câu hỏi</h3><p>Hãy bảo đảm index.html, app.js và quiz-data.js nằm cùng một thư mục.</p>";
  }
  renderNav();
  render();
}

function renderNav() {
  $("#topicNav").innerHTML = topics.map((topic, index) => {
    const count = state.items.filter(q => q.topic === topic).length;
    return `<button class="topic-link ${state.topic === topic ? "active" : ""}" data-topic="${topic}">
      <span>${String(index + 1).padStart(2, "0")}</span><span>${topic}</span><small>${count}</small>
    </button>`;
  }).join("");
  document.querySelectorAll(".topic-link").forEach(button => button.onclick = () => {
    state.topic = button.dataset.topic;
    renderNav();
    render();
    window.scrollTo({ top: 300, behavior: "smooth" });
  });
}

function filteredItems() {
  const query = normalize(state.query);
  return state.items.filter(q => {
    const status = state.progress[q.id] || "";
    if (!query && q.topic !== state.topic) return false;
    if (state.filter === "todo" && status) return false;
    if (state.filter !== "all" && state.filter !== "todo" && status !== state.filter) return false;
    return !query || normalize(`${q.page} ${q.topic} ${q.prompt} ${q.options.map(o => o.text).join(" ")}`).includes(query);
  });
}

function render() {
  const items = filteredItems();
  const topicIndex = Math.max(0, topics.indexOf(state.topic));
  $("#sectionNumber").textContent = String(topicIndex + 1).padStart(2, "0");
  $("#sectionTitle").textContent = state.query ? "Kết quả tìm kiếm" : state.topic;
  $("#resultCount").textContent = `${items.length} câu hỏi`;
  $("#questionCount").textContent = state.items.length;
  $("#topicCount").textContent = topics.length;
  $("#quizGrid").innerHTML = items.map(questionTemplate).join("");
  $("#emptyState").hidden = items.length > 0;
  bindQuestions();
  updateProgress();
}

function questionTemplate(q) {
  const chosen = state.answers[q.id] || [];
  const result = state.results[q.id];
  const progress = state.progress[q.id] || "";
  if (q.type === "compound") return compoundTemplate(q, chosen, result, progress);
  if (q.type === "free_response") return freeResponseTemplate(q, chosen, result, progress);
  const inputType = q.type === "multiple" ? "checkbox" : "radio";
  const options = q.options.map((option, index) => {
    const checked = chosen.includes(index);
    const resultClass = result
      ? option.correct ? "correct" : checked ? "wrong" : ""
      : "";
    return `<label class="answer-option ${resultClass}">
      <input type="${inputType}" name="${q.id}" value="${index}" ${checked ? "checked" : ""} ${result ? "disabled" : ""}>
      <span class="choice-mark">${q.type === "multiple" ? "□" : String.fromCharCode(65 + index)}</span>
      <span>${formatInline(option.text)}</span>
      ${result && option.correct ? '<b class="answer-icon">✓</b>' : result && checked ? '<b class="answer-icon">×</b>' : ""}
    </label>`;
  }).join("");
  const hasKey = q.options.some(o => o.correct);
  return `<article class="question-card" id="${q.id}">
    <header class="question-meta">
      <div><span>${sourceLabel(q)}</span><small>Trang ${q.page} · ${q.type === "multiple" ? "Chọn nhiều đáp án" : "Chọn một đáp án"}</small></div>
      <button class="status-button ${progress}" data-status="${q.id}" title="Đánh dấu xem lại">${progress === "review" ? "★" : progress === "done" ? "✓" : "☆"}</button>
    </header>
    ${formatPrompt(q.prompt)}
    ${q.image ? `<figure><img src="${q.image}" alt="Hình minh họa cho câu hỏi trang ${q.page}" loading="lazy"></figure>` : ""}
    <div class="answer-list">${options}</div>
    <div class="question-actions">
      <button class="check-button" data-check="${q.id}" ${!chosen.length || result || !hasKey ? "disabled" : ""}>Kiểm tra đáp án</button>
      ${result ? `<p class="feedback ${result === "correct" ? "good" : "bad"}">${result === "correct" ? "Chính xác! Bạn đã chọn đúng." : "Chưa đúng. Đáp án đúng đã được đánh dấu màu xanh."}</p>` : ""}
      ${!hasKey ? '<p class="feedback note">Câu này có đáp án dạng điền/tự luận trong bản gốc.</p>' : ""}
    </div>
  </article>`;
}

function compoundTemplate(q, chosen, result, progress) {
  const parts = q.parts.map((part, partIndex) => {
    const value = chosen[partIndex];
    const checked = Array.isArray(result) ? result[partIndex] : null;
    const fieldClass = checked === true ? "correct" : checked === false ? "wrong" : "";
    const field = part.input === "text"
      ? `<input type="text" data-compound="${q.id}" data-part="${partIndex}" class="${fieldClass}" value="${escapeHtml(value || "")}" placeholder="Nhập câu trả lời" ${result ? "disabled" : ""}>`
      : `<select id="${q.id}-part-${partIndex}" data-compound="${q.id}" data-part="${partIndex}" class="${fieldClass}" ${result ? "disabled" : ""}>
          <option value="">Chọn một đáp án</option>
          ${part.options.map((option, index) => `<option value="${index}" ${Number(value) === index ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}
        </select>`;
    const correctText = part.input === "text" ? part.answer[0] : part.options[part.correct];
    return `<div class="question-part">
      <label for="${q.id}-part-${partIndex}"><b>${partIndex + 1}.</b> ${formatInline(part.prompt)}</label>
      ${field}
      ${checked === false ? `<small>Đáp án đúng: <strong>${escapeHtml(correctText)}</strong></small>` : ""}
      ${checked === true ? '<small class="part-correct">✓ Chính xác</small>' : ""}
    </div>`;
  }).join("");
  const answered = chosen.filter(value => value !== undefined && value !== "").length;
  const correctCount = Array.isArray(result) ? result.filter(Boolean).length : 0;
  return `<article class="question-card compound-card" id="${q.id}">
    <header class="question-meta">
      <div><span>${sourceLabel(q)}</span><small>Trang ${q.page} · ${q.points} điểm · Câu nhiều phần</small></div>
      <button class="status-button ${progress}" data-status="${q.id}" title="Đánh dấu xem lại">${progress === "review" ? "★" : progress === "done" ? "✓" : "☆"}</button>
    </header>
    ${formatPrompt(q.prompt)}
    ${q.image ? `<figure><img src="${q.image}" alt="Thiết lập Network trong VirtualBox" loading="lazy"></figure>` : ""}
    <div class="parts-list">${parts}</div>
    <div class="question-actions">
      <button class="check-button" data-check-compound="${q.id}" ${answered !== q.parts.length || result ? "disabled" : ""}>Kiểm tra ${q.points} ý</button>
      ${result ? `<p class="feedback ${correctCount === q.parts.length ? "good" : "bad"}">${correctCount}/${q.parts.length} ý chính xác.</p>` : ""}
    </div>
  </article>`;
}

function freeResponseTemplate(q, chosen, result, progress) {
  return `<article class="question-card" id="${q.id}">
    <header class="question-meta">
      <div><span>${sourceLabel(q)}</span><small>Trang ${q.page} · Điền đáp án</small></div>
      <button class="status-button ${progress}" data-status="${q.id}">${progress === "review" ? "★" : progress === "done" ? "✓" : "☆"}</button>
    </header>
    ${formatPrompt(q.prompt)}
    ${q.image ? `<figure><img src="${q.image}" alt="Hình minh họa câu hỏi" loading="lazy"></figure>` : ""}
    <input class="free-input ${result === true ? "correct" : result === false ? "wrong" : ""}" data-free="${q.id}" value="${escapeHtml(chosen || "")}" placeholder="Nhập câu trả lời..." ${result !== undefined ? "disabled" : ""}>
    <div class="question-actions">
      <button class="check-button" data-check-free="${q.id}" ${!chosen || result !== undefined ? "disabled" : ""}>Kiểm tra đáp án</button>
      ${result === true ? '<p class="feedback good">Chính xác!</p>' : result === false ? `<p class="feedback bad">Đáp án đúng: ${escapeHtml(q.answer[0])}</p>` : ""}
    </div>
  </article>`;
}

function sourceLabel(q) {
  if (q.sourceLabel) return escapeHtml(q.sourceLabel);
  const match = q.prompt.match(/^(Câu\s+(?:\d+|[a-z])|[Cc]\d+)\s*(?:\([^)]*\))?\s*:?/i);
  if (match) return escapeHtml(match[1].toUpperCase());
  const samePage = state.items.filter(item => item.page === q.page);
  const pageIndex = samePage.findIndex(item => item.id === q.id);
  return `TRANG ${q.page}${samePage.length > 1 ? ` · MỤC ${pageIndex + 1}` : ""}`;
}

function escapeHtml(value) {
  const node = document.createElement("div");
  node.textContent = value;
  return node.innerHTML;
}

function formatPrompt(value) {
  const blocks = String(value).trim().split(/\n\s*\n/);
  return `<div class="question-prompt">${blocks.map((block, index) => {
    const isCode = /```|(^|\n)\s{2,}|(^|\n)\s*[-~$#]\s|OSPFv\d|Router-ID|Neighbor List:/m.test(block);
    const cleaned = block.replace(/^```[^\n]*\n?|\n?```$/g, "");
    if (isCode) return `<pre><code>${escapeHtml(cleaned)}</code></pre>`;
    return `<p>${formatInline(cleaned.replace(/\s*\n\s*/g, " "))}</p>`;
  }).join("")}</div>`;
}

function formatInline(value) {
  return escapeHtml(String(value)).replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
}

function bindQuestions() {
  document.querySelectorAll(".answer-option input").forEach(input => input.onchange = () => {
    const q = state.items.find(x => x.id === input.name);
    if (q.type === "multiple") {
      state.answers[q.id] = [...document.querySelectorAll(`input[name="${q.id}"]:checked`)].map(x => Number(x.value));
    } else state.answers[q.id] = [Number(input.value)];
    render();
  });
  document.querySelectorAll("[data-compound]").forEach(select => select.onchange = () => {
    const id = select.dataset.compound;
    const part = Number(select.dataset.part);
    if (!Array.isArray(state.answers[id])) state.answers[id] = [];
    state.answers[id][part] = select.value;
    render();
  });
  document.querySelectorAll("[data-free]").forEach(input => input.oninput = () => {
    state.answers[input.dataset.free] = input.value;
    const button = document.querySelector(`[data-check-free="${input.dataset.free}"]`);
    if (button) button.disabled = !input.value.trim();
  });
  document.querySelectorAll("[data-check]").forEach(button => button.onclick = () => checkAnswer(button.dataset.check));
  document.querySelectorAll("[data-check-compound]").forEach(button => button.onclick = () => checkCompound(button.dataset.checkCompound));
  document.querySelectorAll("[data-check-free]").forEach(button => button.onclick = () => checkFree(button.dataset.checkFree));
  document.querySelectorAll("[data-status]").forEach(button => button.onclick = () => cycleStatus(button.dataset.status));
}

function checkCompound(id) {
  const q = state.items.find(x => x.id === id);
  const chosen = state.answers[id] || [];
  const results = q.parts.map((part, index) => part.input === "text"
    ? (part.answer || []).some(answer => normalizeAnswer(answer) === normalizeAnswer(chosen[index] || ""))
    : Number(chosen[index]) === part.correct);
  state.results[id] = results;
  if (results.every(Boolean)) state.progress[id] = "done";
  saveProgress();
  render();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" });
}

function checkFree(id) {
  const q = state.items.find(x => x.id === id);
  const accepted = [...(q.answer || []), ...(q.accepted_answers || [])];
  state.results[id] = accepted.some(answer => normalizeAnswer(answer) === normalizeAnswer(state.answers[id] || ""));
  if (state.results[id]) state.progress[id] = "done";
  saveProgress();
  render();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" });
}

function normalizeAnswer(value) {
  return normalize(String(value).trim()).replace(/\s+/g, " ");
}
function checkAnswer(id) {
  const q = state.items.find(x => x.id === id);
  const chosen = state.answers[id] || [];
  const correct = q.options.map((o, i) => o.correct ? i : -1).filter(i => i >= 0);
  state.results[id] = chosen.length === correct.length && chosen.every(i => correct.includes(i)) ? "correct" : "wrong";
  if (state.results[id] === "correct") state.progress[id] = "done";
  saveProgress();
  render();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" });
}

function cycleStatus(id) {
  const current = state.progress[id];
  state.progress[id] = current === "review" ? "" : "review";
  if (!state.progress[id]) delete state.progress[id];
  saveProgress();
  render();
}

function customConfirm(message) {
  return new Promise(resolve => {
    const dialog = document.getElementById("confirmDialog");
    document.getElementById("confirmMessage").textContent = message;
    
    const onOk = () => { cleanup(); resolve(true); };
    const onCancel = () => { cleanup(); resolve(false); };
    
    const btnOk = document.getElementById("confirmOk");
    const btnCancel = document.getElementById("confirmCancel");
    
    btnOk.onclick = onOk;
    btnCancel.onclick = onCancel;
    
    dialog.oncancel = () => { onCancel(); return false; };
    dialog.onclick = (e) => {
      if (e.target === dialog) onCancel();
    };

    function cleanup() {
      dialog.close();
      btnOk.onclick = null;
      btnCancel.onclick = null;
      dialog.oncancel = null;
      dialog.onclick = null;
    }
    
    dialog.showModal();
  });
}

async function resetTopic() {
  const topicItems = state.items.filter(item => item.topic === state.topic);
  if (!topicItems.some(item => state.answers[item.id] !== undefined || state.results[item.id] !== undefined || state.progress[item.id])) return;
  
  const confirmed = await customConfirm(`Làm lại toàn bộ ${topicItems.length} câu trong chuyên đề “${state.topic}”?`);
  if (!confirmed) return;

  topicItems.forEach(item => {
    delete state.answers[item.id];
    delete state.results[item.id];
    delete state.progress[item.id];
  });
  saveProgress();
  renderNav();
  render();
  document.querySelector(".section-heading")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function saveProgress() {
  localStorage.setItem("ip-quiz-progress-v2", JSON.stringify(state.progress));
}

function updateProgress() {
  const done = Object.values(state.progress).filter(x => x === "done").length;
  const total = state.items.length;
  $("#doneCount").textContent = done;
  $("#progressText").textContent = `${done} / ${total} đã ôn`;
  $("#progressBar").style.width = `${total ? done / total * 100 : 0}%`;
}

$("#searchInput").addEventListener("input", e => { state.query = e.target.value; render(); });
document.querySelectorAll(".filter").forEach(button => button.onclick = () => {
  document.querySelectorAll(".filter").forEach(x => x.classList.remove("active"));
  button.classList.add("active");
  state.filter = button.dataset.filter;
  render();
});
$("#resetTopic").onclick = resetTopic;
$("#themeButton").onclick = () => document.body.classList.toggle("dark");
document.addEventListener("keydown", e => {
  if (e.key === "/" && document.activeElement.tagName !== "INPUT") {
    e.preventDefault(); $("#searchInput").focus();
  }
});

loadQuiz();
