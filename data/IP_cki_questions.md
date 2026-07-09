---
id: p4-1
label: null
source_pages: [4]
topic: "Internet backbone"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Internet được tổ chức và vận hành theo mô hình phân cấp. Nó được thể hiện ở
  quan điểm nào sau đây?
options:
  - id: A
    text: "Downlink và Uplink là 2 loại kết nối giữa các công ty hạ tầng đường truyền, được triển khai theo cùng một công nghệ kết nối nhưng cách tính giá thành khác nhau."
  - id: B
    text: "Internet là mạng của các mạng."
  - id: C
    text: "Các công ty hạ tầng kết nối mua lưu lượng kết nối (traffic) từ hạ tầng cấp dưới và bán cho hạ tầng cấp trên."
  - id: D
    text: "Các công ty đường truyền liên kết với nhau theo chiều ngang (peering) để tạo nên một hạ tầng mạng rất lớn, phủ sóng toàn cầu."
answer:
  - C
explanation: null
---
id: p4-2
label: null
source_pages: [4]
topic: "Internet backbone"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  ISP là nhà cung cấp hạ tầng kết nối backbone cho người sử dụng trong một
  quốc gia. Ở Việt Nam có một số ISP như Viettel, VNPT, FPT, v.v... Các ISP luôn
  hoạt động ở mức 3 trong mô hình phân tầng kết nối hạ tầng Internet. Đúng
  hay sai?
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - B
explanation: null
---
id: p6-c1
label: "C1"
source_pages: [6]
topic: "Kết nối liên mạng với IP"
type: free_response
points: 1
answer_status: confirmed
images: []
prompt: |
  Truyền dữ liệu trên tầng IP được thực thi bằng cách chuyển tiếp gói tin IP
  giữa các router. Mỗi bước chuyển tiếp đó gọi là một bước nhảy. Bước nhảy
  đầu tiên (FHR) và bước nhảy cuối cùng (LHR) của gói tin IP gắn với thiết bị
  Internet Box tại các mạng gia đình. Trong ngôn ngữ chuyên môn mạng máy
  tính (tiếng Anh), bước nhảy này được gọi là gì?
answer:
  - "hop"
accepted_answers:
  - "hop"
explanation: null
---
id: p6-c2
label: "C2"
source_pages: [6]
topic: "Kết nối liên mạng với IP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong mỗi bước nhảy của gói tin IP, 2 router gửi và nhận gói tin IP cho
  nhau thông qua kết nối ở tầng 2 (Data Link). Như vậy, 2 router này luôn phải
  được kết nối với nhau trực tiếp thông qua một kênh truyền vật lý. Nhận định
  này đúng hay sai?
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - A
explanation: null
---
id: p6-c3
label: "C3"
source_pages: [6, 7]
topic: "Kết nối liên mạng với IP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong quá trình chuyển tiếp gói tin IP tại mỗi router, cần một cơ chế để xác định
  đường đi tiếp theo cho gói tin IP. Hãy lựa chọn các nhận định đúng về cơ chế tìm
  đường này:
options:
  - id: A
    text: "Router chạy một số thuật toán (như là Dijkstra) để xác định bước chuyển tiếp theo mỗi khi nhận được một gói tin IP."
  - id: B
    text: "Bảng định tuyến được sử dụng để tra cứu bước chuyển tiếp theo cho gói tin IP. Như vậy TẤT CẢ các đường đi có thể của gói tin IP trên mạng Internet đều phải được có mặt trong bảng định tuyến của router."
  - id: C
    text: "Việc liệt kế tất cả đường đi có thể trên mạng Internet (đến từng địa chỉ đích) cho từng router khiến router trở nên quá tải trong xử lý, và đây là điểm nghẽn của phương pháp chuyển tiếp gói tin IP hiện tại."
answer:
  - B
  - C
explanation: |
  Tính chất phân cấp trong cơ cấu các mạng hạ tầng của Internet cho phép tối ưu
  bảng định tuyến. Giống như nhiều xe oto đi từ một tỉnh phía nam đến nhiều địa chỉ
  ở các quận/huyện khác nhau trong Hà Nội, thì chỉ cần sử dụng chung một chỉ dẫn
  đường đi đến cửa ngõ phía nam của Hà Nội (sau đó khi vào trong Hà Nội thì sẽ
  được chỉ dẫn tiếp đến từng quận/huyện).
---
id: p9-c1
label: "c1"
source_pages: [9]
topic: "Thực hành: Kết nối liên mạng với routing tĩnh"
type: compound
points: 4
answer_status: confirmed
images: []
prompt: |
  Các thông số (tối thiểu) để giả lập một router theo hướng dẫn là gì?
parts:
  - id: 1
    prompt: "Số core CPU:"
    input: text
    answer:
      - "1"
  - id: 2
    prompt: "Số memory (tính theo GB):"
    input: text
    answer:
      - "1"
  - id: 3
    prompt: "Kích thước lữu trữ (tính theo GB)"
    input: text
    answer:
      - "8"
  - id: 4
    prompt: "Phiên bản hệ điều hành Linux 32 hay 64 bit (chỉ nhập vào con số)?"
    input: text
    answer:
      - "64"
explanation: null
---
id: p9-c2
label: "c2"
source_pages: [9]
topic: "Thực hành: Kết nối liên mạng với routing tĩnh"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Hệ điều hành cài đặt cho router theo hướng dẫn là gì?
options:
  - id: A
    text: "Linux 64 bit"
  - id: B
    text: "Ubuntu Server 20"
  - id: C
    text: "Ubuntu Server 24"
  - id: D
    text: "Ubuntu Client"
answer:
  - B
explanation: null
---
id: p9-c3
label: "c3"
source_pages: [9]
topic: "Thực hành: Kết nối liên mạng với routing tĩnh"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Những tool nào cần được cài đặt bổ sung vào hệ điều hành Ubuntu để hỗ trợ máy
  ảo làm router?
options:
  - id: A
    text: "SSH Server, dùng để biến router thành một SSH server, cho phép ssh từ máy thật vào máy ảo trong quá trình làm việc."
  - id: B
    text: "ifconfig, dùng để cấu hình mạng"
  - id: C
    text: "nano, dùng để soạn thảo các file config (file text)"
  - id: D
    text: "frr, là thành phần bổ sung vào hệ điều hành Linux, cung cấp khả năng routing protocol"
answer:
  - A
  - B
  - C
  - D
explanation: null
---
id: p10-c4
label: "c4"
source_pages: [10]
topic: "Thực hành: Kết nối liên mạng với routing tĩnh"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Phương pháp nào dùng để xác định kết nối mạng (Network Interface) trong máy ảo
  tương ứng với kết nối mạng trong router khi dùng lệnh ifconfig?
options:
  - id: A
    text: "Dựa vào địa chỉ IP"
  - id: B
    text: "Dựa vào thứ tự các kết nối nạng"
  - id: C
    text: "Dựa vào tên kết nối mạng"
  - id: D
    text: "Dựa vào địa chỉ MAC"
answer:
  - D
explanation: null
---
id: p10-c5
label: "c5"
source_pages: [10, 11]
topic: "Thực hành: Kết nối liên mạng với routing tĩnh"
type: compound
points: 3
answer_status: confirmed
images:
  - "images/page-10-c5-virtualbox.png"
prompt: |
  Khi lựa chọn kiểu kết nối mạng cho các NIC của máy ảo trong VirtualBox,
  kiểu kết nối nào phù hợp cho mục đích của router sử dụng máy ảo này?
parts:
  - id: 1
    prompt: "Router cần truy nhập ra Internet thông qua kết nối Internet của máy host?"
    input: select
    options:
      - "NAT"
      - "Bridged Adapter"
      - "Internal Network"
      - "Host-only Adapter"
      - "Generic Driver"
      - "NAT Network"
      - "Cloud Network"
    answer:
      - "NAT"
  - id: 2
    prompt: "Router kết nối với một router khác trong môi trường mạng ảo của VirtualBox?"
    input: select
    options:
      - "NAT"
      - "Bridged Adapter"
      - "Internal Network"
      - "Host-only Adapter"
      - "Generic Driver"
      - "NAT Network"
      - "Cloud Network"
    answer:
      - "Internal Network"
  - id: 3
    prompt: "Router kết nối với máy host để có thể chạy ssh từ máy host vào router, phục vụ thiết lập cấu hình cho router?"
    input: select
    options:
      - "NAT"
      - "Bridged Adapter"
      - "Internal Network"
      - "Host-only Adapter"
      - "Generic Driver"
      - "NAT Network"
      - "Cloud Network"
    answer:
      - "Host-only Adapter"
explanation: null
---
id: p15-1
label: null
source_pages: [15]
topic: "Dynamic routing & routing protocol"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  So sánh giữa giao thức IP với các routing protocol, hãy chọn các nhận định
  đúng sau đây:
options:
  - id: A
    text: "IP là một routing protocol."
  - id: B
    text: "IP được sử dụng bằng cách tra cứu đường đi trong bảng routing. Routing protocol được sử dụng để tạo nên bảng routing."
  - id: C
    text: "IP được sử dụng khi đường đi đã được xây dựng bằng routing protocol, nên IP còn được gọi là \"routed protocol\""
  - id: D
    text: "Mọi router phải hiểu và trao đổi dữ liệu được với nhau bằng giao thức IP."
  - id: E
    text: "Phần lớn router hiện nay đều có khả năng xử lý một số routing protocol để tự động xây dựng bảng routing."
answer:
  - B
  - C
  - D
  - E
explanation: null
---
id: p15-2
label: null
source_pages: [15]
topic: "Dynamic routing & routing protocol"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Router trong trường hợp routing động cần bổ sung thêm gì khi so sánh với
  router trong cơ chế routing tĩnh?
options:
  - id: A
    text: "Cần thêm tầng mới để xử lý gói tin IP"
  - id: B
    text: "Cần thêm tầng mới để xử lý các goi tin routing protocol"
  - id: C
    text: "Cần thêm tầng mới để xử lý gói tin TCP"
  - id: D
    text: "Không cần bổ sung gì"
answer:
  - B
explanation: null
---
id: p17-1
label: null
source_pages: [17]
topic: "RIP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Hãy lựa chọn các nhận định đúng về giao thức RIP.
options:
  - id: A
    text: "Là giao thức cho phép các router tự tìm đường (routing) đi đến các mạng đích mà không cần người quản trị thiết lập bảng routing"
  - id: B
    text: "Là một trong các giao thức thuộc loại IGP"
  - id: C
    text: "Đường đi được \"tìm\" theo tiêu chí cần ít nhất số lần nhảy qua các router trung gian"
  - id: D
    text: "Được các router sử dụng mỗi khi nhận được một gói tin IP để tìm đường cho gói tin IP này"
answer:
  - A
  - B
  - C
explanation: null
---
id: p17-2
label: null
source_pages: [17]
topic: "RIP"
type: compound
points: 2
answer_status: confirmed
images: []
prompt: |
  Hoàn thành nhận định về tầng và cổng hoạt động của RIP.
parts:
  - id: 1
    prompt: "RIP hoạt động trên tầng"
    input: select
    options:
      - "Application"
      - "Transport"
      - "IP"
    answer:
      - "Transport"
  - id: 2
    prompt: "tại cổng"
    input: select
    options:
      - "500"
      - "510"
      - "520"
      - "530"
    answer:
      - "520"
explanation: null
---
id: p17-3
label: null
source_pages: [17]
topic: "RIP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Chọn các ý đúng dưới đây khi tóm lược các hoạt động dựa trên láng giềng
  của RIP.
options:
  - id: A
    text: "RIP không hoạt động dựa trên liên lạc giữa các router láng giềng"
  - id: B
    text: "RIP hiện nay sử dụng ICMP để phát hiện láng giềng"
  - id: C
    text: "224.0.0.9 là địa chỉ (IP multicast) để các router RIP trao đổi thông tin giữa các láng giềng"
  - id: D
    text: "RIP không cần quá trình xác định router láng giềng mà đã tham gia vào địa chỉ multicast 224.0.0.9"
answer:
  - C
  - D
explanation: null
---
id: p18-1
label: null
source_pages: [18]
topic: "RIP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Hoạt động cơ bản của RIP được tóm tắt qua các nhận định bên dưới. Hãy
  chọn những nhận định đúng.
options:
  - id: A
    text: "Dựa trên kết nối láng giềng (là kết nối trực tiếp giữa 2 router) để lan tỏa các dòng trong bảng routing (gọi là RTE - Route Table Entry), dần dần từ một router đến tất cả các router trong hệ thống"
  - id: B
    text: "Tư tưởng cơ bản là khi Router nhận RTE chứa một network prefix (địa chỉ mạng) từ một router láng giềng, nó hiểu là router láng giềng này biết đường đi đến network prefix đó nên sẽ đưa vào bảng routing của mình (khi hoạt động, gặp một gói tin IP cần gửi đến network prefix chỉ cần forward gói tin IP về router láng giềng)."
  - id: C
    text: "RTE chứa giá trị metric là khoảng cách từ router đến network prefix, nên khi cập nhật sang router láng giềng, metric được tăng lên 1."
  - id: D
    text: "Quá trình loan báo giữa các router với RIP sẽ dừng lại ở một điểm \"hội tụ\", khi mọi RTE đã được loan báo đến tất cả các router trong AS và các router tự xây dựng được cho mình bảng routing phù hợp"
answer:
  - A
  - B
  - C
  - D
explanation: null
---
id: p20-1
label: null
source_pages: [20]
topic: "RIP - xử lý RTE"
type: compound
points: 4
answer_status: confirmed
images: []
prompt: |
  Khi R2 loan báo các RTE của mình đến cho láng giềng R4, biết rằng R4 chưa
  có thông tin gì về các network prefix network #1 và network #2. Hãy lựa
  chọn các giá trị mà R4 sẽ cập nhật vào bảng routing của mình.

  Routing table của R2:
  - RTE1: network #1, next hop = R1, metric = 1
  - RTE2: network #2, next hop = direct, metric = 0

  Routing table của R4:
parts:
  - id: 1
    prompt: "RTE1: network #1, next hop ="
    input: select
    options:
      - "R1"
      - "R2"
      - "R4"
    answer:
      - "R2"
  - id: 2
    prompt: "RTE1: network #1, metric ="
    input: select
    options:
      - "1"
      - "2"
      - "3"
    answer:
      - "2"
  - id: 3
    prompt: "RTE2: network #2, next hop ="
    input: select
    options:
      - "R1"
      - "R2"
      - "R4"
    answer:
      - "R2"
  - id: 4
    prompt: "RTE2: network #2, metric ="
    input: select
    options:
      - "1"
      - "2"
      - "3"
      - "4"
    answer:
      - "1"
explanation: null
---
id: p20-2
label: null
source_pages: [20, 21]
topic: "RIP - xử lý RTE"
type: compound
points: 4
answer_status: confirmed
images: []
prompt: |
  Khi R5 loan báo các RTE của mình đến cho láng giềng R6, biết rằng R6 đã
  nhận được các thông tin về network prefix network #1 và network #2 từ R4.
  Hãy lựa chọn các giá trị mà R6 sẽ cập nhật vào bảng routing của mình.

  Routing table của R5:
  - RTE1: network #1, next hop = R3, metric = 3
  - RTE2: network #2, next hop = R3, metric = 2

  Routing table của R6:
  - RTE1: network #1, next hop = R4, metric = 3
  - RTE2: network #2, next hop = R4, metric = 2
parts:
  - id: 1
    prompt: "RTE3: network #1, next hop ="
    input: select
    options:
      - "R3"
      - "R4"
      - "R5"
      - "chưa gửi"
    answer:
      - "R5"
  - id: 2
    prompt: "RTE3: network #1, metric ="
    input: select
    options:
      - "2"
      - "3"
      - "4"
      - "5"
      - "chưa gửi"
    answer:
      - "4"
  - id: 3
    prompt: "RTE4: network #2, next hop ="
    input: select
    options:
      - "R3"
      - "R4"
      - "R5"
      - "chưa gửi"
    answer:
      - "R5"
  - id: 4
    prompt: "RTE4: network #2, metric ="
    input: select
    options:
      - "2"
      - "3"
      - "4"
      - "5"
      - "chưa gửi"
    answer:
      - "3"
explanation: null
---
id: p22-1
label: null
source_pages: [22]
topic: "RIP - split horizon và route poisoning"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Router Rn nhận được các RTE liên quan đến network perfix network #1 và
  network #1 từ láng giềng và đưa vào bảng routing của mình:

  Routing table của Rn:
  - RTE1: network #1, next hop = R6, metric = 4
  - RTE2: network #2, next hop = R6, metric = 3

  Khi bảng routing của Rn lần đầu tiên được loan báo đến láng giềng của Rn là
  R6. Điều gì xảy ra?
options:
  - id: A
    text: "R6 nhận được RTE1 và RTE2 từ Rn, cộng 1 vào metric và đưa vào bảng routing của mình"
  - id: B
    text: "R6 thấy RTE liên quan đến network #1 và network #2 có metric lớn hơn metric đã có trong bảng routing của mình nên bỏ qua"
  - id: C
    text: "R6 nhận RTE từ Rn và tìm đường ngắn nhất đến network #1 và network #2 để cập nhật vào bảng routing"
  - id: D
    text: "R6 không nhận được các RTE1 và RTE2 này được gửi từ Rn"
answer:
  - D
explanation: null
---
id: p22-2
label: null
source_pages: [22, 23]
topic: "RIP - split horizon và route poisoning"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Router Rn nhận được các RTE liên quan đến network perfix network #1 và
  network #1 từ láng giềng và đưa vào bảng routing của mình:

  Routing table của Rn:
  - RTE1: network #1, next hop = R7, metric = 7
  - RTE2: network #2, next hop = R7, metric = 8

  Khi bảng routing của Rn lần đầu tiên được loan báo đến láng giềng của Rn là
  R6. Điều gì xảy ra?
options:
  - id: A
    text: "R6 nhận RTE từ Rn và tìm đường ngắn nhất đến network #1 và network #2 để cập nhật vào bảng routing"
  - id: B
    text: "R6 thấy RTE liên quan đến network #1 và network #2 có metric lớn hơn metric đã có trong bảng routing của mình nên bỏ qua"
  - id: C
    text: "R6 không nhận được các RTE1 và RTE2 này được gửi từ Rn"
  - id: D
    text: "R6 nhận được RTE1 và RTE2 từ Rn, cộng 1 vào metric và đưa vào bảng routing của mình"
answer:
  - D
explanation: null
---
id: p23-1
label: null
source_pages: [23]
topic: "RIP - route poisoning"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Khi kết nối R4-R6 xảy ra sự cố, những cặp router nào xử lý trao đổi thông tin
  route poisoning?
options:
  - id: A
    text: "R2-R4"
  - id: B
    text: "R4-R6"
  - id: C
    text: "R6-Rn"
  - id: D
    text: "R6-R5"
answer:
  - A
  - C
  - D
explanation: null
---
id: p23-2
label: null
source_pages: [23]
topic: "RIP - route poisoning"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Khi kết nối R3-R5 xảy ra sự cố, R5 xử lý route poisoning và gửi RIP message
  đến R6. RTE nào được R5 gửi đến R6 mà liên quan đến route poisoning?
options:
  - id: A
    text: "network #1, next hop = R3, metric = vô cùng"
  - id: B
    text: "network #1, next hop = R4, metric = vô cùng"
  - id: C
    text: "network #1, next hop = R5, metric = vô cùng"
  - id: D
    text: "network #1, next hop = R6, metric = vô cùng"
answer:
  - C
explanation: null
---
id: p25-1
label: null
source_pages: [25]
topic: "Thực hành: RIP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Các router và trạm làm việc trong video hướng dẫn thực hành sử dụng loại
  mạng gì để giả lập hệ thống mạng trong môi trường ảo?
options:
  - id: A
    text: "Internal Network"
  - id: B
    text: "Host-only Adapter"
  - id: C
    text: "Generic Driver"
  - id: D
    text: "NAT"
answer:
  - A
explanation: null
---
id: p25-2
label: null
source_pages: [25]
topic: "Thực hành: RIP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Sau khi cấu hình địa chỉ IP cho các trạm làm việc và các router, nếu ping từ
  trạm làm việc A đến trạm làm việc X thì nhận được kết quả gì?
options:
  - id: A
    text: "ping hiển thị kết quả destination unreachable"
  - id: B
    text: "ping hiển thị kết quả host not found"
  - id: C
    text: "ping thành công"
  - id: D
    text: "ping bị treo, không nhận được kết quả gì"
answer:
  - A
explanation: |
  Router chưa được cấu hình bảng routing nên khi nhận được gói tin ICMP (bọc
  trong gói tin IP) gửi từ A đến X, nó sẽ không tìm được đường đi đến X. Router
  khi không tìm được đường đi sẽ hủy gói tin IP hiện tại và gửi về cho máy A một
  thông điệp ICMP có kiểu là "destination unreachable".
---
id: p25-3
label: null
source_pages: [25, 26]
topic: "Thực hành: RIP"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-26-p25-3-1.png"
prompt: |
  Dưới đây là bảng routing được hiển thị trong data-plane (FIB) và
  control-plane (RIB) của một router RIP. Những RTE trong bảng routing mà
  được router tự động xây dựng và cập nhật theo giao thức RIP có gì khác so
  với các RTE được cấu hình thủ công?
options:
  - id: A
    text: "Bảng routing ở data-plane không có gì phân biệt giữa 2 loại RTE"
  - id: B
    text: "Bảng routing ở data-plane phân biệt giữa 2 loại RTE bằng giá trị cột metric"
  - id: C
    text: "Bảng routing ở control-plane phân biệt giữa 2 loại RTE bằng ký tự đầu tiên của RTE: R - RIP, S - static"
  - id: D
    text: "Bảng routing ở control-plane phân biệt giữa 2 loại RTE bằng cột next hop"
answer:
  - A
  - C
explanation: null
---
id: p26-1
label: null
source_pages: [26, 27]
topic: "Thực hành: RIP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Khả năng tự động đáp ứng với sự thay đổi về hình trạng mạng của giao thức
  RIP là kết quả của chức năng RIP nào sau đây?
options:
  - id: A
    text: "Router RIP nhận được RTE có metric nhỏ hơn sẽ lựa chọn \"tuyến đường\" này để đưa vào bảng routing."
  - id: B
    text: "Router RIP lan tỏa định kỳ các gói tin RIP đến láng giềng"
  - id: C
    text: "Router RIP lan tỏa các RTE và +1 vào metric."
  - id: D
    text: "Không đáp ứng hoàn toàn tự động, admin phải khởi động lại router để cập nhật hình trạng mới của hệ thống mạng"
answer:
  - A
explanation: null
---
---
---
id: p31-1
label: null
source_pages: [31]
topic: "OSPF overview"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Hãy lựa chọn các nhận định đúng về OSPF.
options:
  - id: A
    text: "OSPF hoạt động dựa trên một đồ thị được mô hình hóa từ hệ thống mạng, trong đó các nút đồ thị là các router, các cạnh đồ thị thể hiện kết nối giữa các router và giá (cost) của cạnh cho biết trạng thái đường truyền giữa các router."
  - id: B
    text: "Đồ thị mô hình hóa được các router OSPF tự động xây dựng và lưu trữ trên tất cả các router OSPF trong hệ thống."
  - id: C
    text: "Việc tìm đường từ một router đến một network trở thành tìm đường đi tối ưu (có tổng cost nhỏ nhất) từ nút đại diện cho router trong đồ thị đến một nút lá đại diện cho network trong đồ thị."
  - id: D
    text: "Thuật toán Dijistra được chạy trên từng router, cho từng network prefix để xây dựng bảng routing."
answer:
  - A
  - B
  - C
  - D
explanation: null
---
id: p33-1
label: null
source_pages: [33]
topic: "OSPF concepts"
type: compound
points: 3
answer_status: confirmed
images: []
prompt: |
  Hãy lựa chọn khái niệm thích hợp để điền vào chỗ trống dựa theo mô tả.
parts:
  - id: 1
    prompt: "... là trạng thái kết nối mạng của một router OSPF. Trạng thái này nói lên tình trạng (tốc độ) kết nối của router vào kênh truyền vật lý và thay đổi theo thời gian. Tình trạng kết nối này cũng thay đổi theo lượng dữ liệu đang được truyền trên kênh truyền (gây ùn tắc hay không)."
    input: select
    options:
      - "Link state"
      - "Link state database"
      - "Link state advertisement"
      - "chưa gửi"
    answer:
      - "Link state"
  - id: 2
    prompt: "... là dữ liệu trạng thái kết nối của tất cả các router OSPF trong hệ thống. Dữ liệu này được lưu trữ (nhân bản) trên tất cả các router OSPF, đảm bảo mỗi router đều lưu trữ phiên bản cập nhất mới nhất của đồ thị mô hình hóa hệ thống mạng."
    input: select
    options:
      - "Link state"
      - "Link state database"
      - "Link state advertisement"
      - "chưa gửi"
    answer:
      - "Link state database"
  - id: 3
    prompt: "... là thông tin trạng thái kết nối mạng của một router OSPF đang được lan truyền trên hệ thống. Thông tin này khi lan truyền đến từng router sẽ được lưu trữ lại để phục vụ quá trình tính toán đường đi tối ưu."
    input: select
    options:
      - "Link state"
      - "Link state database"
      - "Link state advertisement"
      - "chưa gửi"
    answer:
      - "Link state advertisement"
explanation: null
---
id: p33-2
label: null
source_pages: [33, 34]
topic: "OSPF concepts"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Khi một router OSPF nhận được một bản ghi LSA, nó sẽ làm gì?
options:
  - id: A
    text: "Kiểm tra phiên bản (version) của LSA này có mới hơn phiên bản LSA đang lưu trữ trong Link state database của mình hay không. Nếu lớn hơn thì mới lưu lại và chuyển tiếp đến router láng giềng."
  - id: B
    text: "Không làm gì, chuyển tiếp bản ghi LSA này đến router láng giềng."
  - id: C
    text: "Chạy thuật toán Dijistra để tính toán đường đi tối ưu mới."
  - id: D
    text: "Lưu trữ ngay vào Link state database của mình."
answer:
  - A
explanation: null
---
id: p36-cau-4
label: "Câu 4"
source_pages: [36]
topic: "OSPF LSA fields"
type: compound
points: 3
answer_status: confirmed
images: []
prompt: |
  Hãy lựa chọn các trường thích hợp của gói tin OSPF LSA để điền vào chỗ trống dựa theo thông tin mô tả.
parts:
  - id: 1
    prompt: "... xác định tuổi của LSA (tính bằng giây), được thiết lập bằng 0 mỗi khi sinh ra và được tăng lên theo thời gian. Mỗi router cần duy trì một bộ đếm thời gian để tự động tăng giá trị tuổi của các LSA đang lưu trữ trong LS Database lên 1 sau mỗi giây. Khi đạt giá trị tối đa (MaxAge - có giá trị bằng 3600), LSA sẽ bị xóa khỏi LS Database tại các router OSPF."
    input: select
    options:
      - "LS age"
      - "LS Sequence number"
      - "Adv router"
    answer:
      - "LS age"
  - id: 2
    prompt: "... xác định phiên bản của LSA. Khi LSA mới sinh ra, trường này có giá trị khởi điểm (InitialSequenceNumber) là 0x80000001. Mỗi lần router xác định trạng thái của link state thay đổi, nó cập nhật trạng thái mới cho LSA và tăng trường này thêm 1 rồi lan tỏa LSA. Các router dựa vào trường này để biết giá trị trạng thái LSA có mới hơn so với LSA đang được lưu trữ trong LS Database của mình hay không."
    input: select
    options:
      - "LS age"
      - "LS Sequence number"
      - "Adv router"
    answer:
      - "LS Sequence number"
  - id: 3
    prompt: "... xác định router đang chịu trách nhiệm giám sát LSA này. Cùng với LS Type và Link State ID, bộ ba (LS Type, Link State ID, Advertising Router) xác định duy nhất một LSA trong hệ thống. Các router sử dụng bộ 3 này để quản lý các LSA trong LS Database của mình."
    input: select
    options:
      - "LS age"
      - "LS Sequence number"
      - "Adv router"
    answer:
      - "Adv router"
explanation: null
---
id: p37-1
label: null
source_pages: [37]
topic: "OSPF Router LSA & Network LSA"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-37-network-diagram.png"
prompt: |
  Có 2 router R1 và R2 kết nối trực tiếp với nhau để cung cấp đường truyền kết nối 2 mạng LAN #1 và LAN #2 như trong hình vẽ sau:

      LAN #1               LAN #2
         |                    |
         R1-------------------R2

  Hệ thống có bao nhiêu link state và được lan tỏa bằng bao nhiêu Router LSA?
options:
  - id: A
    text: "Có 2 link state và lan tỏa bằng 2 Router LSA."
  - id: B
    text: "Có 2 link state và lan tỏa bằng 4 Router LSA."
  - id: C
    text: "Có 4 link state và lan tỏa bằng 2 Router LSA."
  - id: D
    text: "Có 4 link state và lan tỏa bằng 4 Router LSA."
answer:
  - C
explanation: null
---
id: p37-cau-6
label: "Câu 6"
source_pages: [37]
topic: "OSPF Router LSA & Network LSA"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-37-network-diagram.png"
prompt: |
  Có 2 router R1 và R2 kết nối trực tiếp với nhau để cung cấp đường truyền kết nối 2 mạng LAN #1 và LAN #2 như trong hình vẽ sau:

      LAN #1               LAN #2
         |                    |
         R1-------------------R2

  Có bao nhiêu LSA được lan tỏa trong hệ thống?
options:
  - id: A
    text: "Có 2 router LSA và không có network LSA nào (vì network LSA chỉ dùng cho mạng transit khi có nhiều router cùng kết nối)."
  - id: B
    text: "Có 2 router LSA và 1 network LSA (network nối 2 router được coi là 1 mạng transit đặc biệt)."
  - id: C
    text: "Có 2 router LSA và 2 network LSA (mỗi router cùng lan tỏa network LSA để cung cấp thông tin trạng thái kết nối giữa 2 router)."
  - id: D
    text: "Có 2 router LSA và 4 network LSA (router có 2 kết nối mạng nên mối router lan tỏa 2 network LSA)."
answer:
  - B
explanation: null
---
id: p40-1
label: null
source_pages: [40]
topic: "OSPF practice"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Khi bật IGP duy nhất là OSPF cho router, chạy lệnh kiểm tra trạng thái `sudo service frr status` sẽ thấy các tiến trình (service) nào đang chạy để hỗ trợ OSPF?
options:
  - id: A
    text: "watchfrr"
  - id: B
    text: "rip"
  - id: C
    text: "zebra"
  - id: D
    text: "ospf"
  - id: E
    text: "ospfd"
  - id: F
    text: "staticd"
answer:
  - A
  - C
  - E
  - F
explanation: null
---
id: p40-2
label: null
source_pages: [40, 41]
topic: "OSPF practice"
type: compound
points: 5
answer_status: confirmed
images: []
prompt: |
  Điền các giá trị còn thiếu trong bản ghi gói tin OSPF Hello sau.

  03:45:15.419629 IP (tos 0xc0, ttl 1, id 27223, offset 0, flags [none], proto OSPF (89), length 68)
      192.168.1.2 > [1] : OSPFv2, Hello, length 48
          Router-ID 2.2.2.2, Area 0.0.0.1, Authentication Type: none (0)
          Options [External]
            Hello Timer 10s, Dead Timer 40s, Mask 255.255.255.0, Priority 1
            Designated Router 192.168.1.1, Backup Designated Router 192.168.1.2
            Neighbor List: [2]

  03:45:18.057860 IP (tos 0xc0, ttl 1, id 27834, offset 0, flags [none], proto OSPF (89), length 68)
      [3] > [4] : OSPFv2, Hello, length 48
          Router-ID 1.1.1.1, Area 0.0.0.1, Authentication Type: none (0)
          Options [External]
            Hello Timer 10s, Dead Timer 40s, Mask 255.255.255.0, Priority 1
            Designated Router 192.168.1.1, Backup Designated Router 192.168.1.2
            Neighbor List: [5]
parts:
  - id: 1
    prompt: "Địa chỉ đích của gói OSPF Hello thứ nhất."
    input: select
    options:
      - "192.168.1.2"
      - "224.0.0.5"
      - "192.168.1.0"
      - "192.168.1.255"
    answer:
      - "224.0.0.5"
  - id: 2
    prompt: "Neighbor List của gói OSPF Hello thứ nhất."
    input: select
    options:
      - "192.168.1.1"
      - "192.168.1.2"
      - "1.1.1.1"
      - "2.2.2.2"
    answer:
      - "1.1.1.1"
  - id: 3
    prompt: "Địa chỉ nguồn của gói OSPF Hello thứ hai."
    input: select
    options:
      - "192.168.1.0"
      - "192.168.1.1"
      - "192.168.1.2"
      - "192.168.1.3"
    answer:
      - "192.168.1.1"
  - id: 4
    prompt: "Địa chỉ đích của gói OSPF Hello thứ hai."
    input: select
    options:
      - "255.255.255.255"
      - "224.0.0.5"
      - "192.168.1.0"
      - "192.168.1.1"
    answer:
      - "224.0.0.5"
  - id: 5
    prompt: "Neighbor List của gói OSPF Hello thứ hai."
    input: select
    options:
      - "192.168.1.1"
      - "192.168.1.2"
      - "1.1.1.1"
      - "2.2.2.2"
    answer:
      - "2.2.2.2"
explanation: null
---
id: p41-1
label: null
source_pages: [41]
topic: "OSPF practice"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Để lan tỏa một mạng nghiệp vụ (business network) vào trong hệ thống OSPF (giúp cho các router OSPF biết được sự tồn tại của mạng nghiệp vụ này và xây dựng đường đi đến nó), thì cú pháp cấu hình OSPF là gì? Giả sử mạng nghiệp vụ có địa chỉ IP là 192.168.1.0/24.
options:
  - id: A
    text: "network 192.168.1.0/24"
  - id: B
    text: "export 192.168.1.0/24"
  - id: C
    text: "network 192.168.1.0/24 area 0"
  - id: D
    text: "distribute 192.168.1.0/24"
answer:
  - C
explanation: null
---
id: p42-1
label: null
source_pages: [42]
topic: "OSPF practice"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Cấu hình sau đây cho phép thiết lập thông tin gì?

  ```
  interface enp0s3
    bandwidth 100
  exit
  ```
options:
  - id: A
    text: "Thiết lập băng thông kết nối mạng enp0s3 của router OSPF."
  - id: B
    text: "Thiết lập băng thông tất cả các kết nối mạng của router."
  - id: C
    text: "Thiết lập metric dựa trên băng thông của router."
  - id: D
    text: "Thiết lập băng thông kết nối mạng enp0s3 của router RIP."
answer:
  - A
explanation: null
---
id: p46-1
label: null
source_pages: [46]
topic: "OSPF multi area"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Cơ chế đa vùng (multi area) trong hệ thống OSPF có thể được tóm lược qua các nhận định nào dưới đây?
options:
  - id: A
    text: "Khi trạng thái một kết nối mạng bị thay đổi, LSA được lan tỏa và cập nhật đến LS Database của tất cả các router. Cần chạy thuật toán Dijistra trên mỗi router cho tất cả các mạng đích trong hệ thống để cập nhật đường định tuyến mới. Cơ chế này của OSPF khiến các router quá tải và không khả thi với mạng lớn, có số router nhiều."
  - id: B
    text: "Nếu chia hệ thống mạng thành các vùng, những vùng xa nhau có thể không cần \"vẽ lại đồ thị\" và cập nhật đường đi khi có thay đổi về trạng thái mạng, bởi vì đường đi giữa các vùng này có thể luôn cố định."
  - id: C
    text: "Router đặc biệt nằm ở rìa của một vùng (gọi là ABR) có vai trò tương tự như Gateway khi nối một mạng riêng với mạng Internet. ABR chịu trách nhiệm chuyển tiếp tất cả các gói tin IP qua lại giữa nội vùng và ngoại vùng. Điều này cho phép ngoại vùng không cần phải biết nội vùng có cấu trúc mạng hoặc trạng thái các đường truyền thay thế nào."
  - id: D
    text: "Cần qui định phương pháp chia vùng để router tự động xác định ai là ABR cũng như hạn chế lan truyền các LSA giữa các vùng một cách không cần thiết. Giải pháp OSPF multi area yêu cầu chia vùng theo một backbone (vùng trung tâm) và các vùng nghiệp vụ phải kết nối vào vùng backbone này."
answer:
  - A
  - B
  - C
  - D
explanation: null
---
id: p46-2
label: null
source_pages: [46, 47]
topic: "OSPF multi area"
type: compound
points: 5
answer_status: confirmed
images: []
prompt: |
  Điền các giá trị còn thiếu trong bản ghi gói tin OSPF Hello sau.

  03:45:15.419629 IP (tos 0xc0, ttl 1, id 27223, offset 0, flags [none], proto OSPF (89), length 68)
      192.168.1.2 > [1] : OSPFv2, Hello, length 48
          Router-ID 2.2.2.2, Area 0.0.0.1, Authentication Type: none (0)
          Options [External]
            Hello Timer 10s, Dead Timer 40s, Mask 255.255.255.0, Priority 1
            Designated Router 192.168.1.1, Backup Designated Router 192.168.1.2
            Neighbor List: [2]

  03:45:18.057860 IP (tos 0xc0, ttl 1, id 27834, offset 0, flags [none], proto OSPF (89), length 68)
      [3] > [4] : OSPFv2, Hello, length 48
          Router-ID 1.1.1.1, Area 0.0.0.1, Authentication Type: none (0)
          Options [External]
            Hello Timer 10s, Dead Timer 40s, Mask 255.255.255.0, Priority 1
            Designated Router 192.168.1.1, Backup Designated Router 192.168.1.2
            Neighbor List: [5]
parts:
  - id: 1
    prompt: "Địa chỉ đích của gói OSPF Hello thứ nhất."
    input: select
    options:
      - "192.168.1.2"
      - "224.0.0.5"
      - "192.168.1.0"
      - "192.168.1.255"
    answer:
      - "224.0.0.5"
  - id: 2
    prompt: "Neighbor List của gói OSPF Hello thứ nhất."
    input: select
    options:
      - "192.168.1.1"
      - "192.168.1.2"
      - "1.1.1.1"
      - "2.2.2.2"
    answer:
      - "1.1.1.1"
  - id: 3
    prompt: "Địa chỉ nguồn của gói OSPF Hello thứ hai."
    input: select
    options:
      - "192.168.1.0"
      - "192.168.1.1"
      - "192.168.1.2"
      - "192.168.1.3"
    answer:
      - "192.168.1.1"
  - id: 4
    prompt: "Địa chỉ đích của gói OSPF Hello thứ hai."
    input: select
    options:
      - "255.255.255.255"
      - "224.0.0.5"
      - "192.168.1.0"
      - "192.168.1.1"
    answer:
      - "224.0.0.5"
  - id: 5
    prompt: "Neighbor List của gói OSPF Hello thứ hai."
    input: select
    options:
      - "192.168.1.1"
      - "192.168.1.2"
      - "1.1.1.1"
      - "2.2.2.2"
    answer:
      - "2.2.2.2"
explanation: null
---
id: p47-1
label: null
source_pages: [47, 48]
topic: "OSPF Summary LSA"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Lựa chọn các nhận định đúng về Summary LSA.
options:
  - id: A
    text: "Do các ABR tạo ra và lan truyền vào vùng ngoài, khi ABR nhận được Router LSA hoặc Network LSA ở vùng trong."
  - id: B
    text: "Số lượng Summary LSA được ABR tạo ra bằng với số network prefix ở vùng trong. Một cách cụ thể hơn, khi ABR nhận được một Router LSA hoặc Network LSA ở vùng trong, nó phải chạy thuật toán SPF (Dijistra) để tính toán cost đến tất cả các network prefix trong vùng trong, và nếu có thay đổi về cost đến một network prefix nào đó, ABR lan tỏa ra vùng ngoài thông tin network prefix này bằng một Summary LSA cùng với giá trị cost mới (được đưa vào trường metric). Nếu Router LSA hoặc Network LSA làm thay đổi cost đi từ ABR đến tất cả các network trong nội vùng, thì ABR lan tỏa Summary LSA cho tất cả các network prefix của nội vùng."
  - id: C
    text: "Các router ở vùng ngoài nhận được Summary LSA sẽ không cần \"vẽ lại\" đồ thị mạng cũng như chạy lại thuật toán SPF."
  - id: D
    text: "Đường đi từ một router vùng ngoài đến các network prefix ở vùng trong vẫn phải đi qua ABR, nhưng được cập nhật với giá trị cost mới (lấy từ metric trong Summary LSA)."
answer:
  - A
  - B
  - C
  - D
explanation: null
---
id: p48-1
label: null
source_pages: [48, 49]
topic: "OSPF Summary LSA"
type: free_response
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong video bài giảng, giả sử Router R thuộc Area 0 đang duy trì bảng routing chứa đường đi đến network N đâu đó trong Area 1.

  Hiện tại hệ thống các router OSPF đang vận hành với đường đi tối ưu từ R đến N là qua ABR R1 với tổng cost 150.

  Area 1 có thay đổi trạng thái mạng ở network #1 làm kích hoạt summary-LSA từ 2 ABR lan truyền sang Area 0. R nhận được các summary-LSA này với thông số lần lượt là R1:(prefix_N, sum_N = 55) và R2:(prefix_N, sum_N = 65). Biết rằng Area 0 không có thay đổi trạng thái, và cost đường đi từ R đến các ABR R1 và R2 vẫn duy trì lần lượt là 100 và 80. Hãy xác định đường đi tối ưu từ R đến N theo trạng thái mới của hệ thống mạng và tính toán giá trị cost của đường đi này.
answer:
  - "145"
accepted_answers:
  - "qua R2, cost 145"
  - "R2, 145"
explanation: |
  Khi có Summary-LSA lan tỏa từ các ABR đến R, R tính lại các đường đi đến N:
  - Nếu đi qua R1: Cost (R-N) = Cost (R-R1) + Cost (R1-N) = 100 + 55 = 155
  - Nếu đi qua R2: Cost (R-N) = Cost (R-R2) + Cost (R2-N) = 80 + 65 = 145
  - Không còn đường đi nào khác ngoài 2 đường đi này.

  Như vậy, đường đi tối ưu mới là min(Cost(R-N)). Là đường đi qua R2 và có cost 145.
---
id: p51-1
label: null
source_pages: [51]
topic: "OSPF External-LSA"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Hãy lựa chọn các nhận định đúng của tính năng kết nối với hệ thống ngoài thông qua External-LSA.
options:
  - id: A
    text: "External-LSA được các router liên vùng ABR kích hoạt và lan tỏa vào trong vùng."
  - id: B
    text: "Mỗi network prefix ở hệ thống ngoài được loan báo bằng một External-LSA vào trong hệ thống OSPF."
  - id: C
    text: "Khi nhận được External-LSA chứa một network prefix ở hệ thống ngoài, các router OSPF đưa network prefix vào bảng routing với next hop là router khởi phát LSA (Advertising router)."
  - id: D
    text: "Cú pháp redistribute dùng để khai báo tự động cập nhật thông tin định tuyến của một hệ thống ngoài vào OSPF."
answer:
  - B
  - D
explanation: null
---
id: p51-2
label: null
source_pages: [51, 52]
topic: "OSPF External-LSA"
type: compound
points: 4
answer_status: confirmed
images:
  - "images/page-51-external-lsa-diagram.png"
prompt: |
  Dựa trên sơ đồ và giải thích sau, hãy lựa chọn và điền các thông tin thích hợp vào các chỗ trống.

            10.1.0.2/24       10.2.0.2/24
  R1 ---------------- R2 -------------- R3 ------- [External AS: 192.168.56.0/24]
    10.1.0.1/24        10.2.0.1/24       10.3.0.1/24

  Giải thích:
  - Router R1 và R2 kết nối với nhau lần lượt có địa chỉ IP 10.1.0.1/24 và 10.1.0.2/24.
  - Router R2 và R3 kết nối với nhau lần lượt có địa chỉ IP 10.2.0.1/24 và 10.2.0.2/24.
  - Router R3 kết nối với hệ thống ngoài theo địa chỉ IP 10.3.0.1/24.
  - Hệ thống ngoài có một mạng địa chỉ 192.168.56.0/24.
parts:
  - id: 1
    prompt: "Router R3 kích hoạt External-LSA với network prefix nào?"
    input: select
    options:
      - "0.0.0.0/0"
      - "10.3.0.1/24"
      - "10.3.0.0/24"
      - "192.168.56.0/24"
    answer:
      - "192.168.56.0/24"
  - id: 2
    prompt: "Router R3 kích hoạt External-LSA với địa chỉ Advertising Router nào?"
    input: select
    options:
      - "10.2.0.2/24"
      - "10.3.0.1/24"
      - "10.3.0.0/24"
      - "192.168.56.0/24"
    answer:
      - "10.2.0.2/24"
  - id: 3
    prompt: "Router R1 nhận được External-LSA lan truyền qua R2 với Advertising Router nào?"
    input: select
    options:
      - "10.1.0.2/24"
      - "10.2.0.1/24"
      - "10.2.0.2/24"
      - "10.3.0.1/24"
    answer:
      - "10.2.0.2/24"
  - id: 4
    prompt: "Router R1 cập nhật thông tin định tuyến đến network prefix từ External-LSA và next hop là gì?"
    input: select
    options:
      - "10.1.0.1/24"
      - "10.1.0.2/24"
      - "10.2.0.1/24"
      - "10.2.0.2/24"
    answer:
      - "10.1.0.2/24"
explanation: null
---
id: p54-1
label: null
source_pages: [54]
topic: "OSPF stub area"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Tối ưu routing OSPF theo stub area được thể hiện qua các nhận định nào đúng sau đây?
options:
  - id: A
    text: "Số lượng network ở hệ thống ngoài có thể là rất nhiều, không thể lan tỏa bằng External-LSA cho mỗi mạng ngoài được."
  - id: B
    text: "External-LSA cho network prefix 0.0.0.0/0 được lan truyền để đại diện cho tất cả các network ở ngoài hệ thống."
  - id: C
    text: "Áp dụng cơ chế default gateway để gộp tất cả các mạng ngoài, thay vì phải tạo từng dòng trong bảng routing."
  - id: D
    text: "Cơ chế default gateway đòi hỏi chỉ có 1 router làm cửa ngõ (gateway đi ra bên ngoài), nên stub area chỉ được phép có 1 router liên vùng (ABR)."
answer:
  - A
  - B
  - C
explanation: null
---
id: p56-1
label: null
source_pages: [56, 57]
topic: "OSPF multi area practice"
type: compound
points: 8
answer_status: confirmed
images:
  - "images/page-56-p56-1.png"
prompt: |
  Hệ thống OSPF được chia vùng như hình bên dưới. Hãy phán đoán và điền vào phần trống trong cấu hình các router.
parts:
  - id: 1
    prompt: "R1: từ khóa cấu hình trước network 192.168.0.0/24."
    input: select
    options:
      - "export"
      - "router LSA"
      - "network"
      - "connect"
    answer:
      - "network"
  - id: 2
    prompt: "R1: area của network 192.168.0.0/24."
    input: select
    options:
      - "area 0"
      - "area 1"
      - "area 2"
    answer:
      - "area 1"
  - id: 3
    prompt: "R1: từ khóa cấu hình trước network 192.168.1.0/24."
    input: select
    options:
      - "export"
      - "router LSA"
      - "network"
      - "connect"
    answer:
      - "network"
  - id: 4
    prompt: "R1: area của network 192.168.1.0/24."
    input: select
    options:
      - "area 0"
      - "area 1"
      - "area 2"
    answer:
      - "area 0"
  - id: 5
    prompt: "R2: từ khóa cấu hình trước network 192.168.1.0/24."
    input: select
    options:
      - "export"
      - "router LSA"
      - "network"
      - "connect"
    answer:
      - "network"
  - id: 6
    prompt: "R2: area của network 192.168.1.0/24."
    input: select
    options:
      - "area 0"
      - "area 1"
      - "area 2"
    answer:
      - "area 0"
  - id: 7
    prompt: "R2: từ khóa cấu hình trước network 192.168.2.0/24."
    input: select
    options:
      - "export"
      - "router LSA"
      - "network"
      - "connect"
    answer:
      - "network"
  - id: 8
    prompt: "R2: area của network 192.168.2.0/24."
    input: select
    options:
      - "area 0"
      - "area 1"
      - "area 2"
    answer:
      - "area 0"
explanation: null
---
id: p58-cau-9
label: "Câu 9"
source_pages: [58, 59]
topic: "OSPF multi area practice"
type: compound
points: 9
answer_status: confirmed
images:
  - "images/page-58-cau-9-1.png"
prompt: |
  Tiếp tục với cấu hình phân vùng OSPF. Hãy cho biết số lượng các LSA trong mỗi Area là bao nhiêu (chỉ nhập con số, không nhập ký tự khác hoặc dấu cách)?
parts:
  - id: 1
    prompt: "Area 0 - Router LSA"
    input: text
    answer:
      - "4"
  - id: 2
    prompt: "Area 0 - Network LSA"
    input: text
    answer:
      - "2"
  - id: 3
    prompt: "Area 0 - Summary LSA"
    input: text
    answer:
      - "3"
  - id: 4
    prompt: "Area 1 - Router LSA"
    input: text
    answer:
      - "1"
  - id: 5
    prompt: "Area 1 - Network LSA"
    input: text
    answer:
      - "0"
  - id: 6
    prompt: "Area 1 - Summary LSA"
    input: text
    answer:
      - "2"
  - id: 7
    prompt: "Area 2 - Router LSA"
    input: text
    answer:
      - "2"
  - id: 8
    prompt: "Area 2 - Network LSA"
    input: text
    answer:
      - "1"
  - id: 9
    prompt: "Area 2 - Summary LSA"
    input: text
    answer:
      - "6"
explanation: null
---
id: p59-1
label: null
source_pages: [59, 60]
topic: "OSPF multi area & external practice"
type: compound
points: 3
answer_status: confirmed
images: []
prompt: |
  Một AS sử dụng OSPF gồm nhiều vùng, trong đó có router R1 đóng vai trò ASBR để kết nối với bên ngoài AS.

  Hãy hoàn thành cấu hình R1 để toàn bộ nội vùng AS kết nối được với máy chủ Gooogle tại địa chỉ 8.8.8.8.

  ```
  R1:~$ sudo vtysh
  R1# show running-config
  router-id 1.1.1.1
  !
  ip [1] [2] 192.168.56.1
  !
  router ospf
    redistribute [3]
  !
  ```
parts:
  - id: 1
    prompt: "Từ khóa sau `ip`."
    input: select
    options:
      - "export"
      - "static"
      - "route"
      - "network"
    answer:
      - "route"
  - id: 2
    prompt: "Địa chỉ đích trong lệnh static route."
    input: select
    options:
      - "192.168.56.0"
      - "0.0.0.0"
      - "8.8.8.8"
      - "8.8.8.8/32"
    answer:
      - "8.8.8.8/32"
  - id: 3
    prompt: "Loại route cần redistribute trong OSPF."
    input: select
    options:
      - "kernel"
      - "connected"
      - "static"
      - "bgp"
    answer:
      - "static"
explanation: null
---
---
---
id: p64-1
label: null
source_pages: [64]
topic: "BGP & inter-AS routing"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Cấu trúc backbone của Internet được hình thành bằng việc liên kết các backbone của nhiều Autonomous System (AS).
  Xét về cơ chế định tuyến và trao đổi thông tin giữa các AS, phát biểu nào sau đây là chính xác?
options:
  - id: A
    text: "Trong nội bộ một AS, các router sử dụng Interior Gateway Protocol (IGP) như OSPF hoặc RIP để tìm đường đi tối ưu dựa trên metric nội bộ."
  - id: B
    text: "Giữa các AS, Exterior Gateway Protocol (EGP) — cụ thể là BGP — được dùng để trao đổi thông tin định tuyến, đồng thời hỗ trợ áp dụng chính sách định tuyến theo quan hệ peering hoặc uplink/downlink."
  - id: C
    text: "Các router biên của AS (border routers) có thể sử dụng đồng thời cả IGP và EGP, trong đó IGP đóng vai trò chính trong việc trao đổi thông tin định tuyến giữa các AS."
  - id: D
    text: "Trong kiến trúc backbone, BGP đóng vai trò thiết yếu giúp các AS quảng bá prefix mạng của mình ra Internet, từ đó hình thành một bảng định tuyến toàn cầu."
answer:
  - A
  - B
  - D
explanation: null
---
id: p66-1
label: null
source_pages: [66]
topic: "BGP & inter-AS routing"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Kết nối các AS dựa trên một backbone kết nối các BGP.
  Hãy chọn các phát biểu đúng sau đây:
options:
  - id: A
    text: "Các router BGP thuộc các AS được admin khai báo cấu hình kết nối đôi một láng giềng với nhau, theo cơ chế TCP Socket cổng 179. Mạng lưới kết nối các BGP này tạo nên một backbone kết nối các AS."
  - id: B
    text: "Các network prefix trong một AS được loan báo bằng các thông điệp BGP đến các AS khác thông qua mạng lưới BGP. Cơ chế loan báo dựa trên quá trình trao đổi thông điệp BGP giữa các router láng giềng."
  - id: C
    text: "Thông điệp eBGP được sử dụng để trao đổi thông tin định tuyến giữa các BGP thuộc AS khác nhau, trong khi iBGP hoạt động giữa các BGP thuộc cùng một AS."
  - id: D
    text: "Khi chuyển thông điệp iBGP, các router BGP luôn được kết nối trực tiếp bằng liên kết vật lý để trao đổi thông tin định tuyến một cách đáng tin cậy."
answer:
  - A
  - B
  - C
explanation: null
---
id: p66-2
label: null
source_pages: [66, 67]
topic: "BGP & inter-AS routing"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Hệ thống kết nối BGP gồm nhiều router thuộc cùng một AS hoặc kết nối giữa các AS khác nhau.
  Phát biểu nào sau đây về iBGP và eBGP là không đúng?
options:
  - id: A
    text: "Các router BGP chuyển tiếp gói tin BGP trên tầng TCP Socket, độc lập với tầng IP bên dưới. Cho nên eBGP với iBGP đều được chuyển tiếp giống nhau giữa các router BGP."
  - id: B
    text: "Để ngăn chặn việc lan tỏa các thông điệp BGP theo một vòng (loop) giữa các router BGP, eBGP dựa vào AS_PATH trong khi iBGP dựa vào cơ chế nội bộ của AS (ví dụ split-horizon của RIP, hay thuật toán đường đi ngắn nhất SPF của OSPF)."
  - id: C
    text: "Khi loan báo iBGP, mọi router IGP trong AS phải mở phiên socket BGP trực tiếp với nhau để luân chuyển gói tin BGP."
  - id: D
    text: "Các router loan báo gói tin eBGP thường sử dụng TTL=1 vì kết nối trực tiếp, còn khi loan báo iBGP thường sử dụng TTL cao để đảm bảo vượt qua nhiều nhiều bước nhảy (hop) nội bộ trong AS."
answer:
  - A
  - B
  - D
explanation: null
---
id: p69-1
label: null
source_pages: [69]
topic: "BGP policy-based routing"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong cơ chế policy-based routing của BGP, router lựa chọn đường đi dựa trên các chính sách định tuyến (routing policies) thay vì chỉ dựa vào khoảng cách hoặc metric.
  Phát biểu nào sau đây là đúng về cách BGP thực hiện định tuyến theo chính sách?
options:
  - id: A
    text: "BGP cho phép quản trị viên ưu tiên đường đi ra khỏi AS bằng cách tăng giá trị LOCAL_PREF, giúp kiểm soát lưu lượng đi ra (outbound traffic)."
  - id: B
    text: "Thuộc tính MED (Multi-Exit Discriminator) được dùng để gợi ý cho AS lân cận chọn đường vào AS của mình (inbound traffic) qua cổng mong muốn."
  - id: C
    text: "Khi lựa chọn đường đi, BGP luôn ưu tiên tuyến có độ dài AS_PATH dài hơn, nhằm đảm bảo tính ổn định và tránh lệ thuộc vào ít nhà cung cấp hơn."
  - id: D
    text: "Các chính sách BGP có thể được triển khai thông qua route-maps hoặc policy filters, cho phép chấp nhận, loại bỏ hoặc sửa đổi các thuộc tính route theo ý muốn của quản trị viên mạng."
answer:
  - A
  - B
  - D
explanation: null
---
id: p71-1
label: null
source_pages: [71]
topic: "BGP & IGP integration"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Khi một router BGP nhận được thông điệp eBGP từ một router BGP láng giềng, nó sẽ xử lý và quyết định một đường định tuyến (mới hoặc update trong bảng routing) đến network prefix nằm ngoài AS thông qua các hoạt động nào sau đây?
options:
  - id: A
    text: "Router BGP khi nhận loan báo từ láng giềng, trước tiên là nó xác minh thông điệp eBGP, kiểm tra tính hợp lệ của các thuộc tính như AS_PATH, hay ebgp-requires-policy trước khi chấp nhận."
  - id: B
    text: "Nếu là một thông điệp eBGP hợp lệ, nó sẽ được lưu vào Adj-RIB-In; sau đó router BGP áp dụng chính sách (policy) để chọn đường định tuyến phù hợp đến network prefix (ở bên ngoài AS) có trong eBGP này. Trường hợp được chọn, đường định tuyến có next hop chính là router BGP láng giềng đã gửi thông điệp eBGP."
  - id: C
    text: "Sau khi được thiết lập, đường định tuyền đến network prefix ở bên ngoài AS sẽ chỉ được lưu trong bảng định tuyến của router BGP mà không được BGP lan tỏa đến các router khác trong AS. Có nghĩa là các router khác trong AS không được cập nhật đường đi đến network prefix này."
  - id: D
    text: "BGP tiếp tục quảng bá đường định tuyến tối ưu vừa lựa chọn đến tất cả các router trong AS bằng giao thức BGP để tất cả các router cập nhật đường đi đến network prefix nằm ngoài AS này."
answer:
  - A
  - B
  - C
explanation: null
---
id: p73-1
label: null
source_pages: [73, 74]
topic: "BGP practice"
type: compound
points: 9
answer_status: confirmed
images:
  - "images/page-73-bgp-diagram.png"
prompt: |
  Dựa trên sơ đồ và cấu hình BGP bên dưới, lựa chọn giá trị thích hợp để điền vào các chỗ trống.

  [10.1.2.0/24]....... R1 ------- R2 ........[192.168.1.0/24]
  \-------------- AS123 ----/     \---- AS456 ------------------/

  R1# show running-config
  router ______
   no bgp ebgp-requires-______
   no bgp network import-______
   neighbor 192.168.1.2 ______
   address-family ipv4 unicast
        network 10.1.2.0/24
   exit-address-family
  ...

  R2# show running-config
  router ______
   no bgp ebgp-requires-______
   no bgp network import-______
   neighbor ______ ______
   address-family ipv4 unicast
        network 192.168.1.0/24
   exit-address-family
  ...
parts:
  - id: 1
    prompt: "R1: router ______"
    input: select
    options:
      - "bgp 456"
      - "bgp AS456"
      - "bgp 123"
      - "bgp AS123"
    answer:
      - "bgp 123"

  - id: 2
    prompt: "R1: no bgp ebgp-requires-______"
    input: select
    options:
      - "check"
      - "import"
      - "network"
      - "policy"
    answer:
      - "policy"

  - id: 3
    prompt: "R1: no bgp network import-______"
    input: select
    options:
      - "check"
      - "import"
      - "network"
      - "policy"
    answer:
      - "check"

  - id: 4
    prompt: "R1: neighbor 192.168.1.2 ______"
    input: select
    options:
      - "remote AS123"
      - "remote-as 123"
      - "remote AS456"
      - "remote-as 456"
    answer:
      - "remote-as 456"

  - id: 5
    prompt: "R2: router ______"
    input: select
    options:
      - "bgp 456"
      - "bgp AS456"
      - "bgp 123"
      - "bgp AS123"
    answer:
      - "bgp 456"

  - id: 6
    prompt: "R2: no bgp ebgp-requires-______"
    input: select
    options:
      - "check"
      - "import"
      - "network"
      - "policy"
    answer:
      - "policy"

  - id: 7
    prompt: "R2: no bgp network import-______"
    input: select
    options:
      - "check"
      - "import"
      - "network"
      - "policy"
    answer:
      - "check"

  - id: 8
    prompt: "R2: neighbor ______"
    input: select
    options:
      - "192.168.0.1"
      - "192.168.1.0"
      - "192.168.1.2"
      - "192.168.1.20"
    answer:
      - "192.168.1.20"

  - id: 9
    prompt: "R2: neighbor 192.168.1.20 ______"
    input: select
    options:
      - "remote AS123"
      - "remote-as 123"
      - "remote AS456"
      - "remote-as 456"
    answer:
      - "remote-as 123"
explanation: null
---
id: p74-1
label: null
source_pages: [74, 75]
topic: "BGP & IGP integration"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-74-bgp-igp-diagram.png"
prompt: |
  Sơ đồ mạng như bên dưới. AS123 kết nối với AS456 thông qua 2 BGP R1 và R2. Trong các AS này có các network 10.1.2.0/24 và 192.168.1.0/24 và nhiều network khác. AS123 sử dụng RIP cho IGP. AS456 sử dụng OSPF cho IGP.

  [10.1.2.0/24]....... R1 ---- (BGP) ---- R2 ........[192.168.1.0/24]
  \--------- AS123: RIP ----/             \---- AS456: OSPF ------------/

  Để các router ở cả 2 AS có thể chuyển tiếp gói tin IP đến tất cả các network nội bộ trong 2 AS.
  Những thao tác gì dưới đây cần được thực hiện?
options:
  - id: A
    text: "Tại AS123 cần quảng bá toàn bộ local network từ IGP vào BGP, nên sử dụng cú pháp redistribute rip cho cấu hình BGP."
  - id: B
    text: "Tại AS123 cần quảng bá toàn bộ external network từ BGP vào IGP, nên sử dụng cú pháp redistribute bgp cho cấu hình RIP."
  - id: C
    text: "Tại AS456 cần quảng bá toàn bộ local network từ IGP vào BGP, nên sử dụng cú pháp redistribute ospf cho cấu hình BGP."
  - id: D
    text: "Tại AS456 cần quảng bá toàn bộ external network từ BGP vào IGP, nên sử dụng cú pháp redistribute bgp cho cấu hình OSPF."
answer:
  - A
  - B
  - C
  - D
explanation: null
---
id: p79-1
label: null
source_pages: [79]
topic: "Private Network & VPN"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Mạng riêng (private network) chỉ có thể sử dụng private IP để cấu hình cho các máy trong mạng.
  Đúng hay sai?
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - B
explanation: null
---
id: p79-2
label: null
source_pages: [79, 80]
topic: "Private Network & VPN"
type: compound
points: 5
answer_status: confirmed
images: []
prompt: |
  Chọn và điền vào chỗ trống các từ thích hợp.
parts:
  - id: 1
    prompt: "Kết nối giữa mạng private với public luôn bằng một thiết bị router, và nó được gọi là ______."
    input: select
    options:
      - "VPN"
      - "NAT"
      - "DMZ"
      - "Firewall"
      - "Gateway"
    answer:
      - "Gateway"

  - id: 2
    prompt: "Để bảo vệ tài nguyên mạng private khỏi truy nhập từ public Internet, giải pháp thông thường là bổ sung cơ chế đặc biệt tại gateway để lọc (filter) các gói tin đi vào và đi ra mạng private. Cơ chế này gọi là ______."
    input: select
    options:
      - "VPN"
      - "NAT"
      - "DMZ"
      - "Firewall"
      - "Gateway"
    answer:
      - "Firewall"

  - id: 3
    prompt: "Khu vực đặc biệt trong mạng private mà cần phải cho phép truy nhập có kiểm soát từ public Internet gọi là khu vực ______."
    input: select
    options:
      - "VPN"
      - "NAT"
      - "DMZ"
      - "Firewall"
      - "Gateway"
    answer:
      - "DMZ"

  - id: 4
    prompt: "Các trạm trong private network sử dụng địa chỉ IP riêng nên khi kết nối public Internet cần cơ chế hỗ trợ trên Gateway gọi là ______."
    input: select
    options:
      - "VPN"
      - "NAT"
      - "DMZ"
      - "Firewall"
      - "Gateway"
    answer:
      - "NAT"

  - id: 5
    prompt: "Các mạng private xa nhau sử dụng mạng public Internet để chia sẻ tài nguyên với nhau một cách an toàn, tạo nên một mạng private to hơn gọi là ______."
    input: select
    options:
      - "VPN"
      - "NAT"
      - "DMZ"
      - "Firewall"
      - "Gateway"
    answer:
      - "VPN"
explanation: null
---
id: p82-1
label: null
source_pages: [82]
topic: "DHCP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong DHCP, những thông số nào có thể được server cấp phát cho client?
options:
  - id: A
    text: "Default Gateway"
  - id: B
    text: "DNS Server"
  - id: C
    text: "MAC Address mới"
  - id: D
    text: "Địa chỉ IP và subnet Mask"
answer:
  - A
  - B
  - D
explanation: null
---
id: p82-2
label: null
source_pages: [82]
topic: "DHCP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong hình thức tấn công giả mạo DHCP server (gọi là Rogue DHCP), kẻ tấn công khai thác điểm yếu nào của DHCP client?
options:
  - id: A
    text: "Client luôn chọn DHCP server trả lời đầu tiên"
  - id: B
    text: "Client bỏ qua tất cả DHCP Offer trừ server với MAC đã biết"
  - id: C
    text: "Client không kiểm tra tính hợp lệ của gateway"
  - id: D
    text: "Client từ chối lease có thời hạn > 12h"
answer:
  - A
  - C
explanation: null
---
id: p84-1
label: null
source_pages: [84]
topic: "Inter-LAN, VLAN & Gateway"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong mạng có nhiều router đóng vai trò là gateway, ICMP Redirect giúp gì cho host?
options:
  - id: A
    text: "Tự động cập nhật bảng định tuyến"
  - id: B
    text: "Chuyển từ IPv4 sang IPv6"
  - id: C
    text: "Thay đổi qui hoạch và cấu hình gateway của mạng"
  - id: D
    text: "Tăng tốc ARP resolution"
answer:
  - A
explanation: null
---
id: p86-1
label: null
source_pages: [86]
topic: "Private IP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Hãy chọn các nhận định đúng về private IP.
options:
  - id: A
    text: "Các thiết bị (router, switch, server, v.v..) không phân biệt xử lý public IP với private IP."
  - id: B
    text: "Private IP là một số vùng địa chỉ IP mà được xử lý đặc biệt về mặt cấp phát địa chỉ. Nó hoàn toàn chỉ là vấn đề quản lý không gian địa chỉ, không liên quan đến các vấn đề kỹ thuật mạng."
  - id: C
    text: "Các mạng private khác nhau có thể sử dụng cùng một không gian địa chỉ IP private. Có nghĩa là 2 trạm làm việc ở 2 mạng private đều có cùng địa chỉ 192.168.1.1 mà chúng vẫn có thể kết nối với nhau để trao đổi thông tin."
  - id: D
    text: "Theo quy định của IETF (RFC1918, RFC6598), địa chỉ IP private không được phép xuất hiện hoặc được định tuyến trên Internet backbone."
answer:
  - A
  - B
  - C
  - D
explanation: null
---
id: p88-1
label: null
source_pages: [88]
topic: "NAT & NAPT"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Hãy chọn các nhận định đúng về NAT (Network Address Translation).
options:
  - id: A
    text: "Cơ chế NAT dùng để giải quyết bài toán khi một trạm ở mạng private, sử dụng địa chỉ IP private, chủ động kết nối với một trạm ở public Internet."
  - id: B
    text: "Khi gửi gói tin IP từ một trạm ở mạng private đến một trạm ở public Internet, do việc chuyển tiếp gói tin IP chỉ dựa vào địa chỉ IP của trạm nhận, nên gói tin từ trạm private (sử dụng IP private) có thể đi đến trạm nhận ở vùng public Internet."
  - id: C
    text: "Ở chiều quay về, gói tin trả lời từ trạm public Internet không thể đi đến trạm private do địa chỉ IP của trạm nhận lúc này là private IP (các router trên Internet backbone không được cấu hình để chuyển tiếp các gói tin theo địa chỉ IP private)."
  - id: D
    text: "NAT xử lý thay đổi địa chỉ IP nguồn của gói tin thi nó được gửi từ private ra public, giúp cho gói tin trả lời sẽ quay về được đến Gateway nằm giữa private và public."
answer:
  - A
  - B
  - C
  - D
explanation: null
---
id: p88-2
label: null
source_pages: [88]
topic: "NAT & NAPT"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong NAPT, tại sao router (gateway) có thể cho phép nhiều thiết bị nội bộ cùng chia sẻ một địa chỉ IP public?
options:
  - id: A
    text: "Vì sử dụng MAC address để phân biệt"
  - id: B
    text: "Vì IP công cộng không giới hạn số kết nối"
  - id: C
    text: "Vì sử dụng số Port nguồn để ánh xạ từng phiên"
  - id: D
    text: "Vì sử dụng TTL khác nhau"
answer:
  - C
explanation: null
---
id: p88-3
label: null
source_pages: [88, 89]
topic: "NAT & NAPT"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Với cơ chế thay đổi các thông tin địa chỉ IP và Port trong gói tin IP, cơ chế NAT và NAPT tạo ra một số những vấn đề gì cho các ứng dụng khi kết nối trên mạng Internet?
  Hãy chọn các nhận định đúng.
options:
  - id: A
    text: "Giới hạn về số lượng Port. NAPT sử dụng port nguồn để phân biệt các kết nối. Gateway chỉ có khoảng 64.000 port có thể sử dụng, dẫn đến số kết nối tối đa từ private ra public bị giới hạn. Đặc biệt ảnh hưởng đối với các mạng private lớn hoặc khi có NAT chồng NAT."
  - id: B
    text: "Vấn đề với các giao thức nhúng thông tin IP/Port. Một số giao thức trao đổi địa chỉ IP trong phần payload của gói tin tầng ứng dụng, ví dụ SIP (Session Initiation Protocol), FTP (Active Mode) hay Một số VPN. Gateway NAT không sửa được địa chỉ trong payload dẫn đến gây lỗi kết nối tầng ứng dụng."
  - id: C
    text: "Vấn đề với IP Reputation / GeoIP. Do toàn bộ mạng private chia sẻ 1 IP public dẫn đến nếu một người vi phạm (spam, quét cổng) thì IP public sẽ bị đưa vào blacklisted, dẫn đến tất cả người dùng trong private network bị ảnh hưởng."
  - id: D
    text: "NAT gây khó khăn cho an ninh mạng. Logs khó phân tích vì nhiều người dùng dùng chung 1 IP. Khó truy tìm nguồn gốc tấn công. Các hệ thống IDS/IPS khó theo dõi vì không thấy IP thật của client."
answer:
  - A
  - B
  - C
  - D
explanation: null
---
---
---
id: p91-1
label: null
source_pages: [91]
topic: "VPN"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Khi VPN Host-to-Net được bật, máy client sẽ được cấp thêm thông tin nào từ VPN server?
options:
  - id: A
    text: "Virtual IP thuộc mạng nội bộ"
  - id: B
    text: "VLAN ID"
  - id: C
    text: "MAC address mới"
  - id: D
    text: "Public IP của nhà mạng"
answer:
  - A
explanation: null
---
id: p91-2
label: null
source_pages: [91]
topic: "VPN"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong net-to-net VPN, thiết bị chịu trách nhiệm tạo đường hầm IP (tunnel) là gì?
options:
  - id: A
    text: "Switch Layer 3 trong các private network"
  - id: B
    text: "Load Balancer chung cho 2 private network"
  - id: C
    text: "Gateway tại hai đầu site (các private network)"
  - id: D
    text: "Laptop người dùng"
answer:
  - C
explanation: null
---
id: p93-1
label: "1"
source_pages: [93]
topic: "OSPF"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Giá trị nào (hoặc những giá trị nào) quyết định đến kết quả quá trình lựa chọn Designated Router trong giao thức OSPF Hello?
options:
  - id: A
    text: "IP Address"
  - id: B
    text: "Router ID"
  - id: C
    text: "Priority"
  - id: D
    text: "Code version"
answer:
  - B
  - C
explanation: null
---
id: p93-2
label: "2"
source_pages: [93]
topic: "OSPF"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Hãy chọn nhận định đúng.
options:
  - id: A
    text: "SPF sử dụng TCP để truyền dữ liệu."
  - id: B
    text: "OSPF sử dụng UDP để truyền dữ liệu."
  - id: C
    text: "OSPF sử dụng mã 98 để vận hành trực tiếp trên tầng IP."
  - id: D
    text: "Không có câu nào đúng trong các câu kể trên."
answer:
  - D
explanation: null
---
id: p93-3
label: "3"
source_pages: [93]
topic: "OSPF"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Để thiết lập cost của kết nối mạng trong cấu hình OSPF, trong môi trường thực hành, khai báo nào trong cấu hình interface của router cho phép thiết lập cost=1563?
options:
  - id: A
    text: "bandwidth 64"
  - id: B
    text: "ospf cost 1563"
  - id: C
    text: "bandwidth 56"
  - id: D
    text: "bandwidth 64k"
  - id: E
    text: "bandwidth 56k"
answer:
  - A
  - B
explanation: null
---
id: p93-4
label: "4"
source_pages: [93]
topic: "OSPF"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Từ khóa nào dùng để khai báo một vùng (area) là totally stub?
options:
  - id: A
    text: "totally stub"
  - id: B
    text: "stub totally"
  - id: C
    text: "no-summary"
  - id: D
    text: "summarize"
answer:
  - C
explanation: null
---
id: p93-5
label: "5"
source_pages: [93]
topic: "OSPF"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Cú pháp để khai bào area 3 là dạng totally stub trong môi trường Quagga/FRR là gì?
options:
  - id: A
    text: "area 3 no-summary"
  - id: B
    text: "area 3 stub no-summary"
  - id: C
    text: "area 3 stub"
  - id: D
    text: "area 3 stub summary"
answer:
  - B
explanation: null
---
id: p93-6
label: "6"
source_pages: [93, 94]
topic: "OSPF"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Cú pháp cấu hình area 10 là loại Stub trong môi trường Quagga/FRR là gì?
options:
  - id: A
    text: "area 10 stub"
  - id: B
    text: "router ospf 1"
  - id: C
    text: "router ospf id 1"
  - id: D
    text: "area 10 stub enable"
answer:
  - A
explanation: null
---
id: p94-7
label: "7"
source_pages: [94]
topic: "BGP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Bảng routing của một router BGP có thể được tính toán lại và cập nhật trong 2 trường hợp nào?
options:
  - id: A
    text: "router nhận được bản ghi iBGP"
  - id: B
    text: "router nhận được bản ghi eBGP"
  - id: C
    text: "router nhận được bản ghi IGP"
answer:
  - B
  - C
explanation: null
---
id: p94-8
label: "8"
source_pages: [94]
topic: "BGP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Khi lựa chọn đường đi theo quy tắc policy, ưu tiên nào được các router BGP áp dụng theo mặc định?
options:
  - id: A
    text: "Local preference, AS path, multi-exit discriminator"
  - id: B
    text: "AS path, local preference, multi-exit discriminator"
  - id: C
    text: "AS path, multi-exit discriminator, local preference"
  - id: D
    text: "Multi-exit discriminator, AS path, local preference"
  - id: E
    text: "Tất cả đều sai"
answer:
  - A
explanation: null
---
id: p94-9
label: "9"
source_pages: [94]
topic: "VPN IP-in-IP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong mô hình VPN sử dụng giải pháp IP-in-IP, điều gì xảy ra khi một gói tin được truyền qua tunnel IPin-IP?
options:
  - id: A
    text: "Gói tin được mã hóa bằng SSL/TLS để đảm bảo an toàn."
  - id: B
    text: "Một header IP mới được thêm vào gói tin gốc, tạo ra một tunnel và chuyển gói tin qua mạng Internet."
  - id: C
    text: "Một giao thức định tuyến đặc biệt được sử dụng để định tuyến gói tin đến đích."
  - id: D
    text: "Gói tin được chuyển trực tiếp từ nguồn đến đích với giải thuật mã hóa do tầng ứng dụng qui định."
answer:
  - B
explanation: null
---
id: p94-10
label: "10"
source_pages: [94]
topic: "VPN IP-in-IP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong mô hình VPN sử dụng giải pháp đường hầm IP-in-IP, các biện pháp bảo mật thông tin nào được triển khai để đảm bảo an toàn cho dữ liệu khi đi qua kết nối đường hầm trên mạng Internet?
options:
  - id: A
    text: "VPN IP-in-IP có thể sử dụng mô hình chứng thực hai yếu tố để tăng cường lớp bảo mật, yêu cầu người dùng cung cấp cả mật khẩu và mã xác thực để truy cập vào kết nối VPN."
  - id: B
    text: "IP-in-IP trong VPN thường kết hợp mã hóa SSL/TLS và giao thức HMAC để đảm bảo tính toàn vẹn và xác thực của dữ liệu truyền tải qua kết nối đường hầm Internet."
  - id: C
    text: "Việc sử dụng IP-in-IP trong VPN tự nó đã đảm bảo an toàn cho dữ liệu mà không cần các biện pháp bảo mật bổ sung."
  - id: D
    text: "Phương pháp chính để bảo vệ an toàn dữ liệu là sử dụng mã hóa end-to-end, với các thuật toán phức tạp như AES (Advanced Encryption Standard) trong quá trình truyền dữ liệu qua tunnel IP-in-IP."
answer:
  - B
explanation: null
---
id: p94-11
label: "11"
source_pages: [94, 95]
topic: "VPN"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  So sánh mô hình Customer Provision VPN và Provider Provision VPN, hãy chọn các phương án đúng.
options:
  - id: A
    text: "Customer Provision VPN và Provider Provision VPN đều tập trung vào việc cung cấp dịch vụ VPN cho người dùng."
  - id: B
    text: "Một mô hình nào đặc trưng bởi việc khách hàng tự quản lý và duy trì kết nối VPN của mình, trong khi mô hình kia là do nhà cung cấp dịch vụ quản lý."
  - id: C
    text: "Customer Provision VPN thường sử dụng giao thức routing riêng, trong khi Provider Provision VPN thường sử dụng giao thức routing chuẩn."
  - id: D
    text: "Provider Provision VPN được xem xét là giải pháp linh hoạt hơn, trong khi Customer Provision VPN thường được chọn để tối ưu hóa hiệu suất."
answer:
  - A
  - B
explanation: null
---
id: p95-12
label: "12"
source_pages: [95]
topic: "Private network"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Chọn các nhận định đúng dưới đây về mạng nội bộ (private network).
options:
  - id: A
    text: "là một mạng LAN"
  - id: B
    text: "là một Autonomous System (AS)"
  - id: C
    text: "sử dụng địa chỉ IP private khi kết nối Internet"
  - id: D
    text: "tách rời khỏi Internet để đảm bảo an toàn"
  - id: E
    text: "phục vụ các hoạt động nghiệp vụ trên mạng của một tổ chức"
answer:
  - C
  - E
explanation: null
---
id: p95-13
label: "13"
source_pages: [95]
topic: "DHCP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Cơ chế nào sau đây có thể hỗ trợ trạm làm việc tìm được đúng DHCP server khi tham gia kết nối vào mạng nội bộ để tránh nhận được các thông tin cấu hình sai? Chọn các câu trả lời đúng.
options:
  - id: A
    text: "DHCP kết hợp với hệ thống khóa công khai của người sử dụng (PKI) IP security"
  - id: B
    text: "DHCP server cấu hình sẵn trong trạm làm việc"
  - id: C
    text: "danh sách máy chủ DHCP giả mạo (blacklist DHCP)"
  - id: D
    text: "Không có cơ chế nào. DHCP được thiết kế không tính đến việc tránh giả mạo máy chủ"
answer:
  - D
explanation: null
---
id: p95-14
label: "14"
source_pages: [95]
topic: "Internet gateway & ISP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Mạng nội bộ của một tổ chức ở Việt Nam kết nối Internet thông qua một ISP bằng những phương án khả thi nào sau đây?
options:
  - id: A
    text: "như một AS nối vào Internet backbone tier 1"
  - id: B
    text: "như một prefix của ISP, được ISP export đến các AS backbone Internet"
  - id: C
    text: "như một AS kết nối BGP với ISP"
  - id: D
    text: "như một mạng LAN độc lập (tự chủ admin) và kết nối với backbone của ISP bằng một router"
answer:
  - B
  - C
  - D
explanation: null
---
id: p95-15
label: "15"
source_pages: [95]
topic: "DHCP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Khi một trạm kết nối vào mạng nội bộ, nó gửi yêu cầu đến DHCP server xin cấp địa chỉ IP. Máy chủ DHCP được xác định thế nào để nhận yêu cầu DHCP từ máy trạm?
options:
  - id: A
    text: "địa chỉ DHCP server được cấu hình trước trong máy trạm"
  - id: B
    text: "gói tin DHCP được IP broadcast đến toàn bộ hệ thống mạng nội bộ"
  - id: C
    text: "gói tin HDCP được broadcast ở tầng data link đến toàn bộ broadcast zone tầng 2"
  - id: D
    text: "gói tin HDCP được multicast đến các DHCP server theo dải địa chỉ IP multicast"
answer:
  - C
  - D
explanation: null
---
id: p95-16
label: "16"
source_pages: [95]
topic: "Internet gateway & default gateway"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Cấu hình các Internet gateway và default gateway của một mạng nội bộ được triển khai thế nào? Chọn các câu trả lời đúng.
options:
  - id: A
    text: "được qui hoạch dựa theo sơ đồ kết nối mạng nội bộ và phù hợp với kết nối ra Internet"
  - id: B
    text: "là một router BGP để nối mạng nội bộ với các mạng bên ngoài"
  - id: C
    text: "được thiết lập cấu hình trên từng trạm làm việc"
  - id: D
    text: "có thể được thiết lập chung cho toàn bộ trạm làm việc của mạng nội bộ thông qua dịch vụ DHCP"
  - id: E
    text: "luôn đóng vai trò là bước nhảy đầu tiên (First-Hop Router) khi một trạm gửi gói tin IP ra Internet"
answer:
  - A
  - C
  - D
explanation: null
---
id: p96-17a
label: "17"
source_pages: [96]
topic: "NAT"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-96-17-1.png"
prompt: |
  Trong bài thực hành, hệ thống mạng riêng gồm 2 máy trạm A, B và router R1 được giả lập bằng VirtualBox trên máy host và kết nối Internet thông qua máy host bằng NAT. Máy host cũng được kết nối Internet bằng NAT. Máy host cũng được kết nối Internet bằng NAT. Các trạm A và B thực hiện 2 phiên truyền thông ping 8.8.8.8 đồng thời đến Google.

  Chức năng NAT đang được vận hành trên các máy nào trong hệ thống?
options:
  - id: A
    text: "A và B"
  - id: B
    text: "R1"
  - id: C
    text: "Host"
  - id: D
    text: "gateway Internet"
  - id: E
    text: "Google server"
answer:
  - B
  - C
  - D
explanation: null
---
id: p96-17b
label: "17"
source_pages: [96]
topic: "Broadcast"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-96-17-1.png"
prompt: |
  Các máy A, B và Host có địa chỉ IP thuộc cùng dải net id là 192.168.1.0/24. Khi máy A gửi gói tin broadcast đến địa chỉ 192.168.1.255 thì các máy nào nhận được?
options:
  - id: A
    text: "B"
  - id: B
    text: "R1"
  - id: C
    text: "Host"
  - id: D
    text: "gateway Internet"
answer:
  - A
  - B
explanation: null
---
id: p96-18
label: "18"
source_pages: [96]
topic: "NAT"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-96-18-1.png"
prompt: |
  Địa chỉ máy A (máy ảo) và địa chỉ máy Host (máy thật) cùng dải địa chỉ IP private 192.168.1.0/24. Như vậy là cấu hình sai phải không?
options:
  - id: A
    text: "Đúng. Cấu hình sai, cần đổi máy A sang địa chỉ IP khác cho phù hợp"
  - id: B
    text: "Không phải. Hệ thống vẫn chạy với cấu hình này"
answer:
  - B
explanation: null
---
id: p96-19
label: "19"
source_pages: [96, 97]
topic: "DNS & Firewall"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Để cấm các máy trạm trong private network sử dụng DNS trên public (như là 8.8.8.8) mà phải dùng DNS server nội bộ thì sử dụng phương pháp nào?
options:
  - id: A
    text: "DHCP thiết lập tự động DNS server"
  - id: B
    text: "Firewall cấm cổng outbound 53 cho vùng các máy trạm"
  - id: C
    text: "Firewall cấm cổng inbound 53 tới vùng các máy trạm"
  - id: D
    text: "Xử lý cấu hình liên quan DNS tại các switch vùng máy trạm"
answer:
  - B
  - D
explanation: null
---
id: p97-20
label: "20"
source_pages: [97]
topic: "DNS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Kiển bản ghi nào gắn với chức năng Reverse DNS?
options:
  - id: A
    text: "SRV record"
  - id: B
    text: "SPF record"
  - id: C
    text: "AAAA record"
  - id: D
    text: "PTR record"
  - id: E
    text: "TXT record"
answer:
  - D
explanation: null
---
id: p97-21
label: "21"
source_pages: [97]
topic: "DNS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Đâu là từ khóa để khai báo domain alias trong dịch vụ DNS?
options:
  - id: A
    text: "NS"
  - id: B
    text: "MX"
  - id: C
    text: "PTR"
  - id: D
    text: "CNAME"
answer:
  - D
explanation: null
---
id: p97-22
label: "22"
source_pages: [97]
topic: "DNS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Đâu là bản ghi cần được đăng ký tại TLD name server?
options:
  - id: A
    text: "SRV records"
  - id: B
    text: "A records"
  - id: C
    text: "SOA records"
  - id: D
    text: "NS records"
  - id: E
    text: "CNAME record"
answer:
  - D
explanation: null
---
id: p97-23
label: "23"
source_pages: [97]
topic: "Email"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Chọn các nhận định đúng sau đây về các giao thức email.
options:
  - id: A
    text: "SMTP, POP3, IMAP, MIME là các giao thức liên quan đến dịch vụ email"
  - id: B
    text: "POP3 và IMAP là 2 giao thức liên lạc giữa email client và email server"
  - id: C
    text: "POP3 dùng để gửi email, IMAP dùng để nhận email"
  - id: D
    text: "SMTP dùng để vừa nhận mail và gửi mail giữa các server"
answer:
  - B
  - D
explanation: null
---
id: p97-24
label: "24"
source_pages: [97]
topic: "Email"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Chọn các nhận định đúng sau đây về dịch vụ email.
options:
  - id: A
    text: "Giống như trong dịch vụ bưu chính, dịch vụ Email được thiết kế để server người gửi chuyển tiếp email qua nhiều server trung gian, dựa theo tên miền của email người nhận, cho đến khi email được chuyển đến server người nhận"
  - id: B
    text: "Các máy chủ chuyển tiếp email bằng sử dụng giao thức SMTP"
  - id: C
    text: "Một cách mặc định, máy chủ email chỉ nhận chuyển tiếp email từ các người dùng địa phương, không nhận chuyển tiếp email từ người dùng lạ"
  - id: D
    text: "Giống như trong dịch vụ bưu chính, email không được tự động chuyển ngay đến người nhận mà dừng tại máy chủ email địa phương của người nhận (như là bưu cục địa phương). Người nhận phải chủ động kết nối đến máy chủ email địa phương này để lấy email về đọc"
answer:
  - B
  - D
explanation: null
---
id: p98-25
label: "25"
source_pages: [98]
topic: "FTP & NAT"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Tại sao user không truy nhập được đến dịch vụ FTP trên Internet thông qua NAT Gateway?
options:
  - id: A
    text: "Do FTP hoạt động theo cơ chế không xác định cổng"
  - id: B
    text: "Do FTP sử dụng 2 cổng riêng rẽ cho 2 kết nối: control và data"
  - id: C
    text: "Do chế độ Active, server chủ động thiết lập kết nối data với client mà client lại nằm trong private network"
  - id: D
    text: "Do chế độ Pasive, client nhận được địa chỉ IP của server thông qua gói tin FTP tầng ứng dụng"
answer:
  - C
  - D
explanation: null
---
id: p98-26
label: "26"
source_pages: [98]
topic: "DNS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Đâu là thông tin được định nghĩa trong SOA (Start of Authority) để báo cho secondary DNS thời điểm cần kết nối và cập nhật dữ liệu từ primary DNS?
options:
  - id: A
    text: "Expiry"
  - id: B
    text: "Refresh"
  - id: C
    text: "Retry"
  - id: D
    text: "Serial"
answer:
  - B
explanation: null
---
id: p98-27
label: "27"
source_pages: [98]
topic: "Firewall"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Một firewall hoạt động ở tầng network còn được gọi là?
options:
  - id: A
    text: "Stateful Filters"
  - id: B
    text: "Packet Filters"
  - id: C
    text: "personal firewall"
  - id: D
    text: "Area Filters"
answer:
  - B
explanation: null
---
id: p98-28
label: "28"
source_pages: [98]
topic: "Firewall"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Một gateway ở tầng ứng dụng (Application-level gateway) được coi là một proxy firewall. Đúng hay sai?
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - A
explanation: null
---
id: p98-29
label: "29"
source_pages: [98, 99]
topic: "Firewall & DMZ"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-99-29-1.png"
prompt: |
  Firewall được cấu hình luật chuyển tiếp gói tin từ public Internet (vùng 'red') đến các server dịch vụ (vùng DMZ) như sau:

  red => orange: Closed. Use port forwarding

  Các nhận định nào sau đây là đúng?
options:
  - id: A
    text: "Các truy nhập từ public Internet đến Web server tại DMZ luôn bị cấm"
  - id: B
    text: "DNS server đặt tại DMZ có thể tham gia vào hệ thống DNS toàn cầu để cung cấp địa chỉ IP của các máy thuộc mạng private"
  - id: C
    text: "Email server đặt tại DMZ là hợp lý"
  - id: D
    text: "Người dùng wifi và local luôn truy nhập được đến các server tại DMZ"
answer:
  - B
  - C
explanation: null
---
id: p99-30
label: "30"
source_pages: [99]
topic: "Firewall"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Loại firewall nào cung cấp khả năng an toàn kém hơn cho private network?
options:
  - id: A
    text: "Application/Proxy Firewall"
  - id: B
    text: "Packet Filtering Firewall"
answer:
  - A
explanation: null
---
id: p100-31
label: "31"
source_pages: [100]
topic: "Firewall zones"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-100-31-1.png"
prompt: |
  Người dùng wifi (vùng 'blue') mặc dù thuộc mạng private nhưng không tin cậy. Vì vậy chỉ được phép truy nhập đến các server dịch vụ (vùng DMZ), mà không được truy nhập đến vùng local user (vùng 'green') và Internet (vùng 'red'). Các cấu hình nào sau đây cần được áp dụng?
options:
  - id: A
    text: "blue => red: NAT"
  - id: B
    text: "blue => red: Close"
  - id: C
    text: "blue => green: Close"
  - id: D
    text: "blue => orange: Open"
answer:
  - B
  - C
  - D
explanation: null
---
id: p100-32
label: "32"
source_pages: [100]
topic: "IP multicast"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Các router hỗ trợ xử lý gói tin IP multicast như thế nào?
options:
  - id: A
    text: "dựa trên routing table"
  - id: B
    text: "dựa trên multicast routing table"
  - id: C
    text: "địa chỉ nguồn được sử dụng để xác định đường chuyển tiếp gói tin"
  - id: D
    text: "địa chỉ đích được sử dụng để xác định đường chuyển tiếp gói tin"
  - id: E
    text: "địa chỉ nguồn và địa chỉ đích được sử dụng để xác định đường chuyển tiếp gói tin"
answer:
  - B
  - E
explanation: null
---
id: p100-33
label: "33"
source_pages: [100]
topic: "IP multicast"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Lệnh sau đây trên Windows command lines sẽ cho kết quả gì?

  netsh / int ip / show joins
options:
  - id: A
    text: "hiển thị tất cả các địa chỉ IP multicast của máy tính"
  - id: B
    text: "hiển thị tất cả các địa chỉ IP unicast lớp 224 của máy tính"
  - id: C
    text: "hiển thị tất cả các địa chỉ IP multicast đã liên lạc với máy tính"
  - id: D
    text: "hiển thị thông tin joins trong các địa chỉ IP multicast"
answer:
  - A
explanation: null
---
id: p101-34
label: "34"
source_pages: [101]
topic: "IP multicast"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trường TTL trong gói tin IP multicast được xử lý thế nào?
options:
  - id: A
    text: "Giống như xử lý TTL trong gói tin IP unicast"
  - id: B
    text: "Mỗi khi gói tin đi qua router, trường TTL được giảm đi 1"
  - id: C
    text: "Khi 'nhân bản' gói tin IP multicast tại các nhánh cây multicast, router reset TTL về giá trị ban đầu"
  - id: D
    text: "Khi TTL giảm về 0, router gửi ICMP 'TTL time exceeded' về gốc cây multicast"
answer:
  - A
  - B
  - D
explanation: null
---
id: p101-35
label: "35"
source_pages: [101]
topic: "Multicast addresses"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Một router OSPF kết nối vào mạng backbone của một ISP (nhà cung cấp kết nối Internet). Các địa chỉ multicast nào sau đây được tự động gán cho router này?
options:
  - id: A
    text: "224.0.0.1"
  - id: B
    text: "224.0.0.2"
  - id: C
    text: "224.0.0.3"
  - id: D
    text: "224.0.0.5"
  - id: E
    text: "224.0.0.12"
  - id: F
    text: "224.0.0.13"
  - id: G
    text: "224.0.0.22"
  - id: H
    text: "224.0.0.23"
answer:
  - A
  - B
  - D
  - G
explanation: null
---
id: p101-36
label: "36"
source_pages: [101]
topic: "IP multicast"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Để thực hiện phiên truyền thông multicast, cần cấu hình các địa chỉ IP. Hãy chọn các nhận định đúng sau đây.
options:
  - id: A
    text: "Cần cấu hình địa chỉ IP Multicast thay cho địa chỉ IP unicast thông thường"
  - id: B
    text: "Sử dụng DHCP để nhận các địa chỉ IP ở máy trạm"
  - id: C
    text: "Cấu hình tĩnh các địa chỉ IP vì multicast không làm việc được với địa chỉ IP động"
  - id: D
    text: "Join các kết nối mạng của máy trạm vào địa chỉ nhóm"
answer:
  - B
  - D
explanation: null
---
id: p101-37
label: "37"
source_pages: [101]
topic: "IP multicast"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Gói tin multicast được mô tả như sau. Hãy chọn các câu mô tả đúng.
options:
  - id: A
    text: "Là một gói tin của giao thức IP"
  - id: B
    text: "Là một gói tin của giao thức Multicast"
  - id: C
    text: "Có trường multicast=1 trong gói tin"
  - id: D
    text: "Có địa chỉ nguồn là trạm gửi"
  - id: E
    text: "Có địa chỉ đích là các trạm nhận"
  - id: F
    text: "Có địa chỉ đích là nhóm các trạm nhận"
  - id: G
    text: "Có trường TTL (time to live) để tránh lỗi routing"
  - id: H
    text: "Được xử lý tại các router, dựa trên bảng multicast routing"
answer:
  - A
  - D
  - F
  - G
  - H
explanation: null
---
id: p101-38
label: "38"
source_pages: [101]
topic: "IGMP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Phát biểu nào sau đây về IGMPv3 là đúng?
options:
  - id: A
    text: "Nó gửi IGMP query có giá trị TTL là 1 đến nhóm các máy trạm hỗ trợ multicast (224.0.0.1)."
  - id: B
    text: "Nó chấp nhận IGMP query theo kiểu nhóm xác định (specific) mà được gửi từ trạm muốn tham gia nhóm multicast lên router thượng lưu."
  - id: C
    text: "Nó cho phép một trạm gửi đến gateway (có vai trò là 'first hop router') một IGMP report yêu cầu nhận luồng gói tin multicast"
  - id: D
    text: "Nó được sử dụng tại cả trạm làm việc và router, để gửi các yêu cầu tham gia hoặc rời khỏi một nhóm multicast."
answer:
  - C
  - D
explanation: null
---
id: p101-39
label: "39"
source_pages: [101, 102]
topic: "PIM SSM"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong PIM SSM (Source Specific), các router sử dụng cơ chế Reverse Path để tự động xác định các router upstream và gửi PIM Join (yêu cầu gắn cành) để xây dựng cây multicast. Giả sử hệ thống đang sử dụng một giao thức routing protocol IGP. Việc tối ưu cây multicast như vậy được diễn ra như thế nào?
options:
  - id: A
    text: "Mở rộng OSPF để tối ưu theo trạng thái đường truyền."
  - id: B
    text: "Mở rộng RIP để tối ưu theo đường đi ngắn nhất từ router đến gốc cây multicast."
  - id: C
    text: "Tối ưu đường Reverse Path được thiết lập sẵn trong bảng unicast routing."
  - id: D
    text: "PIM là giao thức không phụ thuộc (IGP Protocol Independent) nên không xử lý tối ưu multicast gì với IGP như RIP hay OSPF."
answer:
  - C
  - D
explanation: null
---
id: p102-40
label: "40"
source_pages: [102]
topic: "PIM sparse mode"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Đâu là một đặc điểm của giao thức PIM sparse mode?
options:
  - id: A
    text: "Nó sử dụng một cơ chế 'cắt cành' (prun) khi tối ưu cây multicast để hủy bỏ các luồng gói tin multicast đến các giao diện kết nối mạng mà không có các trạm nghe vùng hạ lưu."
  - id: B
    text: "Nó cần xác lập trước một điểm Rendez-Vouse Point (RP) để đóng vai trò là gốc cây multicast khi nguồn phát chưa xác định."
  - id: C
    text: "Nó xây dựng cây multicast bằng cách phát tràn (flooding) các dòng multicast lên tất cả các giao diện kết nối mạng."
  - id: D
    text: "Nó được sử dụng trong môi trường mạng diện rộng, có mật độ trạm nhận thưa thớt"
  - id: E
    text: "Nó được thiết kế để áp dụng cho các môi trường mạng mà trạm thu xuất hiện trên mạng con trong hệ thống."
answer:
  - B
  - D
explanation: null
---
id: p102-41
label: "41"
source_pages: [102]
topic: "PIM"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Câu nào dưới đây mô tả đúng một đặc điểm của quá trình định tuyến multicast trên IP?
options:
  - id: A
    text: "PIM hello message dùng để thiết lập quan hệ láng giềng (neighbour) giữa các router PIM."
  - id: B
    text: "Phương pháp tràn (flood) và tỉa cành (prun) của PIM dense mode lặp lại ba phút một lần."
  - id: C
    text: "PIM sparse mode xây dựng cây multicast bằng việc gửi tràn (flooding) các lưu lượng multicast trên mọi giao diện kết nối mạng"
  - id: D
    text: "PIM spare mode và dense mode đều yêu cầu có Rendez-Vous Point (RP)"
answer:
  - A
  - B
explanation: null
---
id: p102-42
label: "42"
source_pages: [102]
topic: "PIM Auto-RP"
type: free_response
points: 1
answer_status: confirmed
images: []
prompt: |
  PIM-SM hoạt động dựa trên Rendez-Vous Point (RP). RP có thể được cấu hình tĩnh trên từng router, hoặc được tự động cấu hình với phương pháp Auto-RP của Cisco. Phương pháp này sử dụng một wellknow multicast IP để các router liên lạc với nhau và chia sẻ thông tin RP. Địa chỉ well-know multicast IP đó là gì?
answer:
  - "224.0.1.40"
accepted_answers:
  - "224.0.1.40"
explanation: null
---
id: p102-43
label: "43"
source_pages: [102]
topic: "PIM RP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Đâu là cơ chế chuẩn, không phụ thuộc vào nhà cung cấp thiết bị, để các router trao đổi thông tin về Rendez-Vous Point (RP)?
options:
  - id: A
    text: "RPF"
  - id: B
    text: "Auto-RP"
  - id: C
    text: "BSR"
  - id: D
    text: "Static RP"
answer:
  - C
explanation: null
---
id: p102-44
label: "44"
source_pages: [102, 103]
topic: "IP multicast"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Đại học BKHN thực hiện truyền hình trực tuyến các buổi semina từ hội trường C2 đến toàn bộ các trạm làm việc trong khuôn viên nhà trường. Phương án nào nên được sử dụng?
options:
  - id: A
    text: "Multicast flooding với cây khung."
  - id: B
    text: "PIM dense mode."
  - id: C
    text: "PIM sparse mode."
  - id: D
    text: "PIM nguồn phát xác định (SSM)."
answer:
  - A
  - B
explanation: null
---
id: p103-45
label: "45"
source_pages: [103]
topic: "PIM-SSM"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Để cấu hình PIM-SSM (Source-Specific Multicast) và cho phép người dùng từ các miền khác nhau có thể truy cập vào một phiên truyền thông multicast trực tiếp, người quản trị cần thực hiện những hành động nào sau đây?
options:
  - id: A
    text: "Kích hoạt IGMP trên các kết nối của router."
  - id: B
    text: "Kích hoạt PIM dense mode trên các router."
  - id: C
    text: "Kích hoạt PIM sparse mode trên các router."
  - id: D
    text: "Cấu hình prefix-list cho phép SSM chứa địa chỉ multicast."
  - id: E
    text: "Cấu hình Rendez-Vous Point (RP) cho các router."
answer:
  - A
  - C
  - D
explanation: null
---
id: p103-46
label: "46"
source_pages: [103]
topic: "QoS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Đâu không phải là một QoS PHB?
options:
  - id: A
    text: "Default Forwarding (DF)"
  - id: B
    text: "Best Effort (BE)"
  - id: C
    text: "Assured Forwarding (AF)"
  - id: D
    text: "Expedited Forwarding (EF)"
  - id: E
    text: "Class Selector (CS)"
answer:
  - B
explanation: null
---
id: p103-47
label: "47"
source_pages: [103]
topic: "QoS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Những bộ chỉ số nào sau đây được áp dụng cho QoS?
options:
  - id: A
    text: "Jitter, Delay, Packet-loss."
  - id: B
    text: "SNR, Delay, WRED."
  - id: C
    text: "Latency, WRED, Attenuation."
  - id: D
    text: "AIS, Latency, NEXT"
answer:
  - A
explanation: null
---
id: p103-48
label: "48"
source_pages: [103]
topic: "DiffServ QoS"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  DiffServ triển khai QoS theo các tư tưởng nào? Hãy chọn các nhận định đúng.
options:
  - id: A
    text: "xử lý độc lập trên từng router (gọi là PHB - Per Hop Behavior)"
  - id: B
    text: "dựa trên IntServ nhưng bỏ đi per-flow vì nó đòi hỏi xử lý quá nặng đối với các router"
  - id: C
    text: "sử dụng giao thức RSVP"
  - id: D
    text: "sử dụng trường ToS để phân loại các gói tin IP"
  - id: E
    text: "có thể hỗ trợ QoS cho từng ứng dụng trên tầng Application"
  - id: F
    text: "giữ lại 2 modul là Classifier và Scheduler trong IntServ"
answer:
  - A
  - B
  - D
  - F
explanation: null
---
id: p103-49
label: "49"
source_pages: [103, 104]
topic: "IntServ QoS"
type: compound
points: 4
answer_status: confirmed
images: []
prompt: |
  Mô hình IntServ yêu cầu mỗi router cần được thiết kế và vận hành dựa trên 4 module. Hãy kể tên 4 module đó theo các mô tả.
parts:
  - id: 1
    prompt: "Cho phép router giao tiếp với các thành phần khác trên mạng để thiết lập các thông số QoS cho từng luồng truyền tin."
    input: text
    answer:
      - "RSVP"
  - id: 2
    prompt: "Cho phép xử lý các gói tin theo các hàng đợi khác nhau."
    input: text
    answer:
      - "Scheduler"
  - id: 3
    prompt: "Cho phép router xác định các gói tin IP để đưa vào các hàng đợi phù hợp."
    input: text
    answer:
      - "Classifier"
  - id: 4
    prompt: "Cho phép quản trị router."
    input: text
    answer:
      - "Admin"
explanation: null
---
id: p104-50
label: "50"
source_pages: [104]
topic: "QoS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Những yếu tố thông tin nào sau đây KHÔNG được sử dụng cho QoS?
options:
  - id: A
    text: "MPLS EXP bits."
  - id: B
    text: "DSCP bits."
  - id: C
    text: "802.1X"
  - id: D
    text: "802.1P"
answer:
  - C
explanation: null
---
id: p104-51
label: "51"
source_pages: [104]
topic: "IntServ QoS"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Mô hình IntServ có tham vọng hỗ trợ QoS theo từng dòng truyền giữa trạm nguồn và trạm đích (perflow). Các thông số nào trong gói tin IP cho phép xác định dòng truyền này?
options:
  - id: A
    text: "trường ToS"
  - id: B
    text: "địa chỉ IP nguồn và IP đích"
  - id: C
    text: "số hiệu cổng (port) TCP/UDP"
  - id: D
    text: "trường Protocol"
answer:
  - B
explanation: null
---
id: p104-52
label: "52"
source_pages: [104]
topic: "QoS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Mô hình QoS nào sau đây tập trung xử lý vấn đề tài nguyên mạng để cung cấp mức độ đảm bảo QoS cao nhất?
options:
  - id: A
    text: "best-effort"
  - id: B
    text: "IntServ"
  - id: C
    text: "soft QoS"
  - id: D
    text: "DiffServ"
answer:
  - B
explanation: null
---
id: p104-53
label: "53"
source_pages: [104]
topic: "QoS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  QoS có thể xử lý vấn đề nào?
options:
  - id: A
    text: "Kết nối không ổn định"
  - id: B
    text: "Thiếu băng thông"
  - id: C
    text: "Cuộc gọi thoại trên mạng IP (VoIP) bị rớt (dropped) khi mạng có nhiều người truy nhập"
  - id: D
    text: "Vùng nhớ đệm (buffer) lưu trữ gói tin được gửi đến tại một kết nối mạng bị tràn"
answer:
  - C
explanation: null
---
id: p104-54
label: "54"
source_pages: [104]
topic: "QoS classifier"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Những thông tin nào được sử dụng cho module Classifier trong router?
options:
  - id: A
    text: "Source and Destination Address"
  - id: B
    text: "Source or Destination Port"
  - id: C
    text: "Advertising Router"
  - id: D
    text: "IP TTL"
answer:
  - A
  - B
explanation: null
---
id: p104-55
label: "55"
source_pages: [104]
topic: "DiffServ QoS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Mô hình QoS nào sau đây sử dụng DSCP bits để phân loại các gói tin IP thành 64 possible nhóm dịch vụ?
options:
  - id: A
    text: "DiffServ"
  - id: B
    text: "FIFO"
  - id: C
    text: "best-effort"
  - id: D
    text: "IntServ"
answer:
  - A
explanation: null
---
id: p104-56
label: "56"
source_pages: [104, 105]
topic: "QoS traffic control"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Mô hình toán học nào được sử dụng để cài đặt giải pháp điều khiển lưu lượng mạng?

  Gợi ý: cũng được cài đặt như một phần của qdisc trong nhân Linux.
options:
  - id: A
    text: "FIFO metering"
  - id: B
    text: "Token bucket"
  - id: C
    text: "Predictor or stacker"
  - id: D
    text: "RED"
answer:
  - B
explanation: null
---
id: p107-cau-1
label: "Câu 1"
source_pages: [107]
topic: "IP addressing"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Địa chỉ IP 152.16.168.196/28 và 162.16.168.30 có nằm trong cùng một mạng không?
options:
  - id: A
    text: "Yes"
  - id: B
    text: "No"
answer:
  - B
explanation: null
---
id: p107-cau-2
label: "Câu 2"
source_pages: [107]
topic: "IP addressing"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Unicast là một phương pháp truyền tin. Đúng hay sai?
options:
  - id: A
    text: "True"
  - id: B
    text: "False"
answer:
  - A
explanation: null
---
id: p107-cau-3
label: "Câu 3"
source_pages: [107]
topic: "CIDR"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Cú pháp /28 trong địa chỉ IP nói lên điều gì?
options:
  - id: A
    text: "Số lượng máy trạm trong mạng"
  - id: B
    text: "Số lượng bit trong phần net id"
  - id: C
    text: "Số lượng bit trong phần host id"
  - id: D
    text: "Các câu trả lời trên không có câu nào đúng"
answer:
  - B
explanation: null
---
id: p107-cau-4
label: "Câu 4"
source_pages: [107]
topic: "IP addressing"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Địa chỉ quảng bá (broadcast) của một network có máy trạm 192.168.242.5/20 là:
options:
  - id: A
    text: "192.168.251.251"
  - id: B
    text: "192.168.250.250"
  - id: C
    text: "192.168.250.251"
  - id: D
    text: "192.168.255.255"
answer:
  - D
explanation: null
---
id: p107-cau-5
label: "Câu 5"
source_pages: [107]
topic: "IP addressing"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Địa chỉ mạng (net ID) của một máy tính có địa chỉ IP 192.168.242.5/20 là:
options:
  - id: A
    text: "192.168.242.2"
  - id: B
    text: "192.168.241.1"
  - id: C
    text: "192.168.240.5"
  - id: D
    text: "192.168.240.0"
answer:
  - D
explanation: null
---
id: p107-cau-6
label: "Câu 6"
source_pages: [107]
topic: "IP addressing"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Giá trị mặt nạ mạng (network mask) là 255.255.240.0 thì mạng đó chứa bao nhiêu máy trạm?
options:
  - id: A
    text: "100"
  - id: B
    text: "4094"
  - id: C
    text: "256"
  - id: D
    text: "192.168.250.252"
answer:
  - B
explanation: null
---
id: p107-cau-7
label: "Câu 7"
source_pages: [107]
topic: "IP addressing"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Tên đầy đủ của địa chỉ IP là:
options:
  - id: A
    text: "Internet Provider address"
  - id: B
    text: "Internet Processing address"
  - id: C
    text: "Internet Protocol address"
  - id: D
    text: "None of the above"
answer:
  - C
explanation: null
---
id: p109-cau-8
label: "Câu 8"
source_pages: [109]
topic: "Static routing"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-109-cau-8-1.png"
prompt: |
  Hãy triển khai trên môi trường thực hành và chọn những nhận định đúng sau đây.
options:
  - id: A
    text: "Máy A chạy \"tracepath\" đến Google (8.8.8.8) thì dòng kết quả đầu tiên là default gateway của máy A."
  - id: B
    text: "Máy X chạy \"tracepath\" đến Google (8.8.8.8) thì dòng kết quả đầu tiên là router R1."
  - id: C
    text: "Máy A chạy \"tracepath\" đến máy X thì dòng kết quả đầu tiên là router R1."
  - id: D
    text: "Máy A chạy \"tracepath\" đến máy X thì dòng kết quả đầu tiên là router R2."
answer:
  - A
  - C
explanation: null
---
id: p109-cau-9
label: "Câu 9"
source_pages: [109, 110]
topic: "Static routing"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-109-cau-8-1.png"
prompt: |
  Để các trạm A và B kết nối được Internet thì bắt buộc cần cấu hình R1 là default gateway của mạng 192.168.1.0/24. Nhận định này là đúng hay sai?
options:
  - id: A
    text: "Đúng."
  - id: B
    text: "Sai."
answer:
  - B
explanation: null
---
id: p110-cau-10
label: "Câu 10"
source_pages: [110, 111]
topic: "Default gateway"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-109-cau-8-1.png"
prompt: |
  Thiết lập default gateway cho các trạm và các router trong hệ thống như thế nào?
options:
  - id: A
    text: "Máy A, B có default gateway là R1."
  - id: B
    text: "Router R2 có default gateway là R1."
  - id: C
    text: "Router R3 có default gateway là R1."
  - id: D
    text: "Máy X có default gateway là R1."
answer:
  - A
  - B
explanation: null
---
id: p111-cau-11
label: "Câu 11"
source_pages: [111, 112]
topic: "Static routing"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-112-cau-11-1.png"
prompt: |
  Các trạm A và B được cấu hình default gateway là R1 để có thể kết nối Internet thông qua router R1. Để ping được từ A đến X, mức độ tối thiểu cần thêm vào các bảng routing trên từng router như thế nào?
options:
  - id: A
    text: "Thêm vào bảng routing của R1 đường đi đến mạng 192.168.1.0."
  - id: B
    text: "Thêm vào bảng routing của R1 đường đi đến mạng 192.168.2.0."
  - id: C
    text: "Thêm vào bảng routing của R1 đường đi đến mạng 192.168.3.0."
  - id: D
    text: "Thêm vào bảng routing của R2 đường đi đến mạng 192.168.1.0."
  - id: E
    text: "Thêm vào bảng routing của R2 đường đi đến mạng 192.168.2.0."
  - id: F
    text: "Thêm vào bảng routing của R2 đường đi đến mạng 192.168.3.0."
  - id: G
    text: "Thêm vào bảng routing của R3 đường đi đến mạng 192.168.1.0."
  - id: H
    text: "Thêm vào bảng routing của R3 đường đi đến mạng 192.168.2.0."
  - id: I
    text: "Thêm vào bảng routing của R3 đường đi đến mạng 192.168.3.0."
answer:
  - C
  - F
  - G
explanation: null
---
id: p112-cau-12
label: "Câu 12"
source_pages: [112, 113]
topic: "Static routing"
type: multiple_choice
points: 1
answer_status: unclear
images:
  - "images/page-112-cau-11-1.png"
prompt: |
  Hãy cho biết những nhận định nào sau đây là đúng?
options:
  - id: A
    text: "Bảng routing của R1 có prefix LAN1 (192.168.1.0/24) với next hop chính là R1."
answer: []
explanation: null
---
id: p115-cau-13
label: "Câu 13"
source_pages: [115]
topic: "IP packet forwarding"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-115-cau-13-diagram.png"
prompt: |
  Thiết lập hệ thống kết nối liên mạng như sau: đường kết nối từ H1 đến H2 và H3 đi qua 2 router trung gian R1 và R2. H2 và H3 là 2 host kết với switch S1, và nối với router R2. Sơ đồ: H1 (192.169.1.100/24) -> R1 -> R2 -> S1 -> H2 (192.168.1.10/25) & H3 (192.168.1.20/25). Chạy ping từ H1 đến H2, bắt các gói tin IP trên kênh truyền từ R1 đến R2, những nhận định sau cái nào đúng?
options:
  - id: A
    text: "Gói tin IP có địa chỉ nguồn là 192.169.1.100 và đích là 192.168.1.10."
  - id: B
    text: "Gói tin IP có địa chỉ mạng nguồn là 192.169.1.0/24 và mạng đích là 192.168.1.0/24."
  - id: C
    text: "Gói tin IP có địa chỉ mạng nguồn là 192.169.1.0/24 và mạng đích là 192.168.1.0/25."
  - id: D
    text: "Gói tin IP chứa thông tin netmask là \"/25\" để báo cho các router biết cách lấy địa chỉ mạng từ địa chỉ đích."
answer:
  - A
explanation: null
---
id: p115-cau-14
label: "Câu 14"
source_pages: [115]
topic: "Static routing"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-115-cau-14-diagram.png"
prompt: |
  Thiết lập hệ thống kết nối liên mạng: H1 (192.168.1.100/24) qua R1, R2, R3 đến H2 (192.168.128.100/25) và H3 (192.168.128.200/25). Cấu hình static routing trên R1 gồm 5 luật. Thực hiện ping từ H1 đến H2, R1 kiểm tra thấy có thể sử dụng những luật nào trong routing table để chuyển tiếp gói tin?
options:
  - id: A
    text: "Luật 1: $192.168.0.0/16 >> R2$."
  - id: B
    text: "Luật 2: $192.168.128.0/24 >> R2$."
  - id: C
    text: "Luật 3: $192.168.128.100/25 >> R2$."
  - id: D
    text: "Luật 4: $192.168.128.200/25 >> R2$."
  - id: E
    text: "Luật 5: $192.168.128.64/26 >> R2$."
answer:
  - A
  - B
  - C
  - E
explanation: null
---
id: p115-cau-15
label: "Câu 15"
source_pages: [115, 116]
topic: "Static routing"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-115-cau-15-diagram.png"
prompt: |
  (Cùng sơ đồ và cấu hình luật như Câu 14). Thực hiện ping từ H1 đến H2, R1 sử dụng luật nào trong routing table để chuyển tiếp gói tin?
options:
  - id: A
    text: "Luật 1."
  - id: B
    text: "Luật 2."
  - id: C
    text: "Luật 3."
  - id: D
    text: "Luật 4."
  - id: E
    text: "Luật 5."
answer:
  - E
explanation: null
---
id: p116-cau-16
label: "Câu 16"
source_pages: [116]
topic: "Route aggregation"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-116-cau-16-diagram.png"
prompt: |
  Thiết lập hệ thống: H1 (192.168.1.100/24) qua R1, R2, R3 đến H2 (192.168.128.100/25) và H3 (192.168.128.200/25). Bảng routing R2 có 2 luật:
  $192.168.128.0/25 >> R3$
  và $192.168.128.128/25 >> R3$.
  Để tối ưu, 2 luật này có thể được gộp lại. Những luật nào sau đây có thể sử dụng làm luật "gộp"?
options:
  - id: A
    text: "$192.168.0.0/16 >> R3$."
  - id: B
    text: "$192.168.128.0/24 >> R3$."
  - id: C
    text: "$192.168.128.100/25 >> R3$."
  - id: D
    text: "$192.168.128.200/25 >> R3$."
answer:
  - A
  - B
explanation: null
---
id: p116-cau-17
label: "Câu 17"
source_pages: [116]
topic: "Classful/classless routing"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-116-cau-17-diagram.png"
prompt: |
  Dựa trên sơ đồ hệ thống tại Câu 13. Những nhận định nào sau đây là đúng?
options:
  - id: A
    text: "R1 và R2 cùng vận hành routing với cơ chế classfull."
  - id: B
    text: "R1 và R2 cùng vận hành routing với cơ chế classless."
  - id: C
    text: "R1 chạy classfull routing, R2 chạy classless routing."
  - id: D
    text: "R1 chạy classless routing, R2 chạy classfull routing."
answer:
  - B
explanation: null
---
id: p118-cau-18
label: "Câu 18"
source_pages: [118]
topic: "ICMP Redirect"
type: true_false_group
points: 5
answer_status: confirmed
images:
  - "images/page-118-cau-18-1.png"
prompt: |
  Cho sơ đồ kết nối mạng (Ảnh đính kèm). Các hoạt động đánh số từ 1 đến 4 trên hình vẽ là kết quả của lệnh ping sau đây:

  $ ping 203.162.0.11
  PING 203.162.0.11 56(84) bytes of data.
  From 10.0.0.1: icmp_seq=1 Redirect Host (New nexthop: a.b.c.d)
  64 bytes from 203.162.0.11: icmp_seq=1 ttl=62 time=4.24 ms
  From 10.0.0.1: icmp_seq=1 Redirect Host (New nexthop: a.b.c.d)
  64 bytes from 203.162.0.11: icmp_seq=2 ttl=62 time=5.05 ms

  Hãy lựa chọn Đúng/Sai cho các nhận định sau đây.
statements:
  - id: a
    text: "Giá trị của a.b.c.d là 10.0.0.1."
    answer: false
  - id: b
    text: "Gói tin số 1 trong hình vẽ là ICMP Echo Request có địa chỉ nguồn là 10.0.0.100 và đích là 203.162.0.11."
    answer: true
  - id: c
    text: "Các địa chỉ IP và dữ liệu trong gói tin số 4 và gói tin số 1 là giống nhau."
    answer: true
  - id: d
    text: "Gói tin ICMP Echo Reply không được thể hiện trên hình vẽ."
    answer: true
  - id: e
    text: "ICMP Redirect thông báo đang có hiện tượng routing đi vòng. Để loại bỏ tình huống này, cần thêm một gateway nữa vào routing table của máy Host."
    answer: true
explanation: null
---
id: p119-cau-19
label: "Câu 19"
source_pages: [119]
topic: "ICMP Redirect"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-119-cau-19-1.png"
prompt: |
  Cho sơ đồ kết nối mạng (Ảnh đính kèm). Giải thích bối cảnh:

  1. Gateway G1 (10.0.0.1) nhận gói tin IP từ máy Host (10.0.0.100) để gửi đến một máy trong Network X.
  2. G1 kiểm tra bảng định tuyến và thấy next hop là G2 (10.0.0.2).
  3. Vì G2 nằm cùng mạng với máy Host (10.0.0.0/24), xuất hiện tình huống "routing vòng" (trạm nguồn có thể gửi trực tiếp đến G2). G1 gửi gói tin ICMP redirect thông báo trạm nguồn có thể gửi trực tiếp qua G2.
  4. G1 vẫn tiếp tục chuyển tiếp gói tin đó đến G2.

  Hãy chọn các nhận định đúng.
options:
  - id: A
    text: "Quá trình routing vòng vẫn tiếp diễn nhưng gói tin vẫn gửi đến đích."
  - id: B
    text: "Gói tin trả lời từ Network X về máy Host, đi qua G2 và vòng qua G1 rồi mới đến máy Host."
  - id: C
    text: "Máy Host gửi gói tin đến Network X phải chuyển tiếp qua G1 vì tại máy Host khai báo G1 là default gateway."
  - id: D
    text: "G1 xác định next hop cho gói tin gửi đến Network X là G2 vì nó được khai báo trong bảng routing của G1."
answer:
  - A
  - C
  - D
explanation: null
---
---
id: p121-1
label: null
source_pages: [121]
topic: "IP & Static Routing"
type: compound
points: 10
answer_status: unclear
images: []
prompt: |
  Hãy hoàn thành đoạn cấu hình mạng bằng netplan cho một router dưới đây.
parts:
  - id: 1
    prompt: "Tên file cấu hình trong lệnh: sudo nano /etc/netplan/____"
    input: text
    answer:
      - "config.yaml"
  - id: 2
    prompt: "Dòng gốc của file cấu hình netplan."
    input: text
    answer:
      - "network:"
  - id: 3
    prompt: "Mục khai báo Ethernet trong file cấu hình."
    input: text
    answer:
      - "ethernets:"
  - id: 4
    prompt: "Tên interface thứ nhất."
    input: text
    answer:
      - "enp0s3:"
  - id: 5
    prompt: "Địa chỉ IP của interface enp0s3 trong mục addresses."
    input: text
    answer:
      - "[192.168.1.2/24]"
  - id: 6
    prompt: "Giá trị ở trường routes -> to cho default gateway qua 192.168.1.1."
    input: text
    answer:
      - "default"
  - id: 7
    prompt: "Địa chỉ IP của interface enp0s8 trong mục addresses."
    input: text
    answer:
      - "[192.168.2.1/24]"
  - id: 8
    prompt: "Giá trị ở trường routes -> to cho route qua 192.168.2.2."
    input: text
    answer:
      - "192.168.3.0/24"
  - id: 9
    prompt: "Giá trị ở trường routes -> via cho route đến 192.168.3.0/24."
    input: text
    answer:
      - "192.168.2.2"
  - id: 10
    prompt: "Tham số trong lệnh: sudo netplan ____"
    input: text
    answer:
      - "apply"
explanation: null
---
id: p122-1
label: null
source_pages: [122]
topic: "IP & Static Routing"
type: compound
points: 8
answer_status: confirmed
images: []
prompt: |
  Hãy hoàn thành đoạn cấu hình mạng bằng netplan cho một máy trạm dưới đây.
parts:
  - id: 1
    prompt: "Tên file cấu hình trong lệnh: sudo nano /etc/netplan/____"
    input: text
    answer:
      - "config.yaml"
  - id: 2
    prompt: "Dòng gốc của file cấu hình netplan cho trạm làm việc."
    input: text
    answer:
      - "network:"
  - id: 3
    prompt: "Mục khai báo Ethernet trong file cấu hình."
    input: text
    answer:
      - "ethernets:"
  - id: 4
    prompt: "Tên interface của máy trạm."
    input: text
    answer:
      - "enp0s8:"
  - id: 5
    prompt: "Giá trị dhcp4."
    input: text
    answer:
      - "false"
  - id: 6
    prompt: "Địa chỉ IP của interface trong mục addresses."
    input: text
    answer:
      - "192.168.1.20/24"
  - id: 7
    prompt: "Giá trị default route qua trường via."
    input: text
    answer:
      - "192.168.1.1"
  - id: 8
    prompt: "Tham số trong lệnh: sudo netplan ____"
    input: text
    answer:
      - "apply"
explanation: null
---
id: p123-1
label: null
source_pages: [123]
topic: "IP & Static Routing"
type: compound
points: 6
answer_status: confirmed
images: []
prompt: |
  Sau khi hoàn thành cấu hình một router, người quản trị thực hiện kiểm tra kết nối mạng trên router này bằng các command line và xem kết quả. Hãy lựa chọn mục thích hợp trong List và điền vào những chỗ còn trống dưới đây.
parts:
  - id: 1
    prompt: "Lệnh kiểm tra trạng thái IP forwarding: sudo sysctl ____"
    input: text
    answer:
      - "net.ipv4.ip_forward"
  - id: 2
    prompt: "Lệnh bật IP forwarding: sudo sysctl ____"
    input: text
    answer:
      - "-w net.ipv4.ip_forward=1"
  - id: 3
    prompt: "Đích trong lệnh ping: ping ____"
    input: text
    answer:
      - "192.168.3.1"
  - id: 4
    prompt: "Tham số trong lệnh tracepath -n đến 8.8.8.8."
    input: text
    answer:
      - "8.8.8.8"
  - id: 5
    prompt: "Tham số interface trong lệnh: sudo tcpdump ____"
    input: text
    answer:
      - "-i enp0s3"
  - id: 6
    prompt: "Tham số hiển thị trong lệnh tcpdump sau interface enp0s3."
    input: text
    answer:
      - "-nv"
explanation: null
---
id: p125-cau-20
label: "Câu 20"
source_pages: [125]
topic: "RIP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong giao thức RIPv1, quá trình router xác định các router láng giềng thì gói tin nào được sử dụng?
options:
  - id: A
    text: "RIP Hello"
  - id: B
    text: "ICMP Hello"
  - id: C
    text: "ICMP Solicitation"
  - id: D
    text: "ICMP Advertisement"
answer:
  - C
  - D
explanation: null
---
id: p125-cau-21
label: "Câu 21"
source_pages: [125]
topic: "RIP"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-125-cau-21-1.png"
prompt: |
  Sử dụng môi trường thực hành, xây dựng hệ thống kết nối liên mạng gồm các router R1, R2, R3, Rx và các host H1, H2.
  Sơ đồ:

  Rx -- ... -- R1 ---- R2 ---- R3
                         /      \
              H1: 192.168.1.10/24  H2: 192.168.2.20/24

  Xem thông tin router Rx thấy có 2 RTE, bỏ qua thông tin next hop:
  - prefix #1, metric: 4
  - prefix #2, metric: 5

  prefix #1 và prefix #2 là các địa chỉ mạng chứa H1 và H2.
  Những nhận định nào đúng sau đây, khi các router trao đổi RTE từ router láng giềng?
options:
  - id: A
    text: "Rx nhận từ R1: (prefix #1, metric: 3)"
  - id: B
    text: "R1 nhận từ R2: (prefix #1, metric: 0)"
  - id: C
    text: "R1 nhận từ R3: (prefix #2, metric: 0)"
  - id: D
    text: "R1 nhận từ R2: (prefix #2, metric: 1)"
  - id: E
    text: "Rx nhận (prefix #1, metric: 3)"
  - id: F
    text: "Rx nhận (prefix #2, metric: 4)"
answer:
  - B
  - D
  - E
  - F
explanation: null
---
id: p125-cau-22
label: "Câu 22"
source_pages: [125, 126]
topic: "RIP"
type: free_response
points: 1
answer_status: confirmed
images:
  - "images/page-126-cau-22-1.png"
prompt: |
  Cho sơ đồ mạng gồm các router R và các host H1, H2. Kết nối R1 <--> R2 được xây dựng bằng một trục các router R kết nối đôi một trực tiếp với nhau: R1--R--...--R--R--R2.

  Sơ đồ:

  R1 -- R ---- .... ---- R2 ---- R3
   \                         /      \
    R4 -------------------- R5       H2: 192.168.2.20/24
                         /
                H1: 192.168.1.10/24

  Một số RIP message trên hệ thống như sau:
  - R3 gửi: (192.168.2.0/24, metric: 0)
  - R2 gửi: (192.168.1.0/24, metric: 0)
  - R1 nhận: (192.168.2.0/24, metric: 3)
  - (192.168.2.0/24, metric: ???? )
  - (192.168.1.0/24, metric: 4)
  - (192.168.1.0/24, metric: 2)
answer:
  - "3"
accepted_answers:
  - "3 router"
explanation: null
---
id: p126-cau-23
label: "Câu 23"
source_pages: [126]
topic: "RIP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong giao thức RIP, router xác định một RTE từ Control Plane và đưa vào Data Plane vào thời điểm nào?
options:
  - id: A
    text: "Mỗi khi router nhận được gói tin RIP"
  - id: B
    text: "Mỗi khi router nhận được gói tin IP và xác định được bước nhảy kế tiếp (next hop)"
  - id: C
    text: "Khi các giá trị Metric được cập nhật trong Control Plane"
  - id: D
    text: "Khi các giá trị Metric được cập nhật trong Data Plane"
answer:
  - C
explanation: null
---
id: p126-cau-24
label: "Câu 24"
source_pages: [126]
topic: "RIP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Mục tiêu của giao thức RIP là giúp các router tự động liên lạc với nhau để xác định tất cả các đường đi có thể từ một router đến các mạng đích. Ngoài ra còn cho phép tính toán "khoảng cách" từ mỗi router đến mạng đích, được đo bằng số router trung gian. Nhận định này đúng hay sai?
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - A
explanation: null
---
id: p126-cau-25
label: "Câu 25"
source_pages: [126]
topic: "RIP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  So sánh routing protocol và routed protocol: routing protocol được các router sử dụng để xây dựng dữ liệu trong Control Plane, routed protocol là giao thức chuyển tiếp gói tin IP dựa trên bảng routing nằm ở Data Plane. Phát biểu này đúng hay sai?
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - A
explanation: null
---
id: p126-cau-26
label: "Câu 26"
source_pages: [126, 127]
topic: "RIP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Giao thức RIP được gọi là giao thức distance vector bởi vì các router tính toán đường đi tối ưu bằng giải thuật Dijkstra. Kết quả là đường đi tối ưu dựa trên số router trung gian nhỏ nhất. Nhận định này đúng hay sai?
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - B
explanation: null
---
id: p127-cau-27
label: "Câu 27"
source_pages: [127]
topic: "RIP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Sử dụng môi trường giả lập mạng, bắt gói tin giữa các router RIPv2. Hãy cho biết những nhận định nào sau đây là đúng?
options:
  - id: A
    text: "ICMP được gửi unicast giữa các router khi trả lời trực tiếp đến một router"
  - id: B
    text: "ICMP được gửi đến địa chỉ 224.0.0.9 khi router muốn tìm kiếm router láng giềng"
  - id: C
    text: "RIP được gửi broadcast giữa các router khi router muốn quảng bá sự có mặt của mình"
  - id: D
    text: "RIP được gửi multicast giữa các router khi router muốn lan tỏa các RTE trong bảng routing của mình"
answer:
  - D
explanation: null
---
id: p127-cau-28
label: "Câu 28"
source_pages: [127]
topic: "RIP"
type: free_response
points: 1
answer_status: confirmed
images:
  - "images/page-127-cau-28-1.png"
prompt: |
  Hệ thống có sơ đồ: H1 -- R1 -- (trục các router R) -- R2 -- R3 -- H2.
  Xem thông tin data-plane:
  - R3: (192.168.2.0/24, metric: 0)
  - R2: (192.168.1.0/24, metric: 0)
  - R1: (192.168.2.0/24, metric: 4) và (192.168.1.0/24, metric: 4)

  Hãy cho biết số lượng router R nằm giữa R1 và R2 là bao nhiêu?
answer:
  - "3"
accepted_answers:
  - "3 router"
explanation: null
---
id: p127-cau-29
label: "Câu 29"
source_pages: [127, 128]
topic: "RIP"
type: free_response
points: 1
answer_status: confirmed
images:
  - "images/page-128-cau-29-1.png"
prompt: |
  Sơ đồ kết nối backbone trục.
  Xem thông tin mạng đích và metric trong các router, bỏ qua thông tin next hop:
  - R3: (192.168.2.0/24, metric: 0)
  - R2: (192.168.1.0/24, metric: 0) và (192.168.2.0/24, metric: 1)
  - R1: (192.168.2.0/24, metric: 10) và (192.168.1.0/24, metric: 9)

  Hãy cho biết số lượng router R nằm giữa R1 và R2 là bao nhiêu?
answer:
  - "8"
accepted_answers:
  - "8 router"
explanation: null
---
id: p128-cau-30
label: "Câu 30"
source_pages: [128]
topic: "RIP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Khi một kết nối mạng giữa 2 router RIP bị đứt, các router sẽ loan báo và cập nhật lại bảng routing như thế nào?
options:
  - id: A
    text: "Router tự động phát hiện kết nối mạng bị đứt và cập nhật bảng routing tức thời"
  - id: B
    text: "Quản trị mạng cấu hình lại router RIP để thông báo kết nối mạng không dùng được"
  - id: C
    text: "Router tự động (sau một khoảng thời gian định kỳ) lan truyền cập nhật bảng routing"
  - id: D
    text: "Tự động lan truyền bảng routing định kỳ, kể cả trường hợp không có kết nối mạng bị đứt"
answer:
  - C
  - D
explanation: null
---
id: p128-cau-31
label: "Câu 31"
source_pages: [128]
topic: "RIP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong giao thức RIPv1, khi nhận được yêu cầu tìm kiếm router láng giềng, router RIP trả lời về sự có mặt của mình bằng gói tin nào sau đây?
options:
  - id: A
    text: "RIP Reply"
  - id: B
    text: "ICMP Reply"
  - id: C
    text: "ICMP Advertisement"
  - id: D
    text: "ICMP Solicitation"
answer:
  - C
explanation: null
---
id: p128-cau-32
label: "Câu 32"
source_pages: [128]
topic: "RIP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Kiểm tra khai báo "network" trong cấu hình RIP cho một router có những tác dụng gì?
options:
  - id: A
    text: "Thông báo cho các router khác về một network trong hệ thống"
  - id: B
    text: "Kết nối router vào network này"
  - id: C
    text: "Kích hoạt (enable) kết nối mạng này của router để quảng bá các router khác bằng giao thức RIP"
  - id: D
    text: "Tìm kiếm router láng giềng trên local link ứng với kết nối mạng network"
answer:
  - C
  - D
explanation: null
---
id: p130-1
label: null
source_pages: [130]
topic: "RIP"
type: compound
points: 5
answer_status: confirmed
images:
  - "images/page-130-p130-1-1.png"
prompt: |
  Trên một đường truyền vật lý kết nối các router có các traffic RIP. Dựa vào thông tin traffic, hãy trả lời các câu hỏi sau đây.
parts:
  - id: 1
    prompt: "Có bao nhiêu router RIP kết nối với đường truyền vật lý này?"
    input: text
    answer:
      - "3"
  - id: 2
    prompt: "Các router RIP kết nối với đường truyền vật lý này được cấu hình các địa chỉ IP theo dải mạng bao nhiêu? Nhập theo cú pháp a.b.c.d/n."
    input: text
    answer:
      - "192.168.56.0/24"
  - id: 3
    prompt: "Router RIP yêu cầu nhận thông tin RIP bằng cách gửi RIP request đến địa chỉ IP nào?"
    input: text
    answer:
      - "224.0.0.9"
  - id: 4
    prompt: "Các router RIP trả lời bằng bản tin RIP response gửi trực tiếp (unicast) đến địa chỉ IP của router đã gửi request. IP đó là bao nhiêu?"
    input: text
    answer:
      - "192.168.56.12"
  - id: 5
    prompt: "Ngoài việc gửi unicast trực tiếp đến router RIP đã gửi request, các router RIP còn gửi trả lời đến tất cả các router RIP khác trên kết nối vật lý này bằng một IP đặc biệt. IP đó là bao nhiêu?"
    input: text
    answer:
      - "224.0.0.9"
explanation: null
---
id: p131-1
label: null
source_pages: [131, 132]
topic: "RIP"
type: compound
points: 5
answer_status: confirmed
images:
  - "images/page-131-p131-1-1.png"
prompt: |
  Trên một đường truyền vật lý kết nối các router có các traffic RIP. Mỗi bản tin được gắn với một timestamp. Dựa vào thông tin traffic, hãy trả lời các câu hỏi sau đây.
parts:
  - id: 1
    prompt: "Hệ thống xuất hiện sự cố đường truyền và cơ chế route poisoning được kích hoạt. Thời điểm đầu tiên lan tỏa thông tin route poisoning có timestamp bao nhiêu?"
    input: text
    answer:
      - "05:27:25.642964"
  - id: 2
    prompt: "Router có kết nối mạng gặp sự cố có địa chỉ IP bằng bao nhiêu?"
    input: text
    answer:
      - "192.168.56.11"
  - id: 3
    prompt: "Prefix liên quan đến sự cố mạng là gì? Nhập theo cú pháp a.b.c.d/n."
    input: text
    answer:
      - "192.168.1.0/24"
  - id: 4
    prompt: "Traffic ở timestamp cuối cùng có liên quan đến cơ chế route poisoning. Nó liên quan thế nào đến sự cố nói đến ở câu hỏi số 1?"
    input: select
    options:
      - "Có liên quan"
      - "Chính là sự cố nói đến ở câu hỏi số 1"
      - "Không liên quan"
      - "không đủ thông tin để xác định"
    answer:
      - "Không liên quan"
  - id: 5
    prompt: "Traffic ở timestamp đầu tiên (04:58:20.104263) có phải là một thông báo route poisoning không?"
    input: select
    options:
      - "Đúng, đó là một thông báo route poisoning"
      - "Không phải"
    answer:
      - "Không phải"
explanation: null
---
id: p132-1
label: null
source_pages: [132]
topic: "RIP"
type: compound
points: 5
answer_status: confirmed
images: []
prompt: |
  RFF router mặc định gửi cập nhật các RTE đến router láng giềng theo định kỳ 3 phút. Hãy chọn và điền vào các lệnh cấu hình bên dưới để đổi giá trị mặc định này thành 10 giây.
parts:
  - id: 1
    prompt: "Lệnh vào môi trường FRRouting: sudo ____"
    input: text
    answer:
      - "vtysh"
  - id: 2
    prompt: "Lệnh kiểm tra trạng thái RIP: show ip ____"
    input: text
    answer:
      - "rip status"
  - id: 3
    prompt: "Lệnh vào chế độ cấu hình."
    input: text
    answer:
      - "configure"
  - id: 4
    prompt: "Lệnh chọn router trong chế độ config: router ____"
    input: text
    answer:
      - "rip"
  - id: 5
    prompt: "Lệnh cấu hình timers trong chế độ config-router: timers ____"
    input: text
    answer:
      - "basic 10 180 120"
explanation: null
---
id: p134-cau-33
label: "Câu 33"
source_pages: [134]
topic: "OSPF"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Nhận định sau đúng hay sai? Mô hình OSPF single area giải quyết được nhược điểm cơ bản của mô hình RIP là các việc xác định đường đi tối ưu cho gói tin sẽ được cập nhật theo trạng thái đường truyền. Các gói tin không bị dồn theo một đường đi cố định dẫn đến nghẽn kết nối trong khi đường đi khác đang "thông thoáng".
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - A
explanation: null
---
id: p134-cau-34
label: "Câu 34"
source_pages: [134]
topic: "OSPF"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Nhận định sau đúng hay sai? RIP sử dụng phương pháp định tuyến dựa trên khoảng cách (distance vector) trong khi OSPF sử dụng phương pháp định tuyến dựa trên trạng thái đường truyền (link state). Cả hai giao thức định tuyến này cùng hướng đến mục tiêu tự động xây dựng bảng routing dựa trên cơ chế router tự động xác định láng giềng bằng ICMP và lan tỏa các thông điệp RIP hoặc OSPF.
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - B
explanation: null
---
id: p134-cau-35
label: "Câu 35"
source_pages: [134]
topic: "OSPF"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Địa chỉ IP nào được các router OSPF sử dụng để trao đổi LSA?
options:
  - id: A
    text: "224.0.0.5"
  - id: B
    text: "224.0.1.5"
  - id: C
    text: "224.0.0.2"
  - id: D
    text: "224.0.0.1"
answer:
  - A
explanation: null
---
id: p134-cau-36
label: "Câu 36"
source_pages: [134]
topic: "OSPF"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Hãy chọn nhận định đúng.
options:
  - id: A
    text: "OSPF sử dụng TCP để truyền dữ liệu."
  - id: B
    text: "OSPF sử dụng UDP để truyền dữ liệu."
  - id: C
    text: "OSPF sử dụng mã 98 để vận hành trực tiếp trên tầng IP."
  - id: D
    text: "Không có câu nào đúng trong các câu kể trên."
answer:
  - D
explanation: null
---
id: p134-cau-37
label: "Câu 37"
source_pages: [134]
topic: "OSPF"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Giá trị nào (hoặc những giá trị nào) quyết định đến kết quả quá trình lựa chọn Designated Router trong giao thức OSPF Hello?
options:
  - id: A
    text: "IP Address"
  - id: B
    text: "Router ID"
  - id: C
    text: "Priority"
  - id: D
    text: "Code version"
answer:
  - B
  - C
explanation: null
---
id: p134-cau-38
label: "Câu 38"
source_pages: [134]
topic: "OSPF"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Nhận định sau đúng hay sai? Giá trị cost của Link State tăng lên tỷ lệ theo tốc độ đường truyền của kết nối mạng tăng lên.
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - B
explanation: null
---
id: p134-cau-39
label: "Câu 39"
source_pages: [134, 135]
topic: "OSPF"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Để thiết lập cost của kết nối mạng trong cấu hình OSPF, trong môi trường thực hành, khai báo nào trong cấu hình interface của router cho phép thiết lập cost=1563?
options:
  - id: A
    text: "bandwidth 64"
  - id: B
    text: "ospf cost 1563"
  - id: C
    text: "bandwidth 56"
  - id: D
    text: "bandwidth 64k"
  - id: E
    text: "bandwidth 56k"
answer:
  - A
  - B
explanation: null
---
id: p135-cau-40
label: "Câu 40"
source_pages: [135]
topic: "OSPF"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-135-router-ring-diagram.png"
prompt: |
  Hệ thống kết nối liên mạng có sơ đồ 4 router nối vòng với nhau, và mỗi router nối với 1 business network. Các LSA lan tỏa trong area này bao gồm?
options:
  - id: A
    text: "4 router-LSA"
  - id: B
    text: "8 router-LSA"
  - id: C
    text: "12 router-LSA"
  - id: D
    text: "1 network-LSA"
  - id: E
    text: "4 network-LSA"
  - id: F
    text: "8 network-LSA"
answer:
  - A
  - E
explanation: null
---
id: p135-cau-41
label: "Câu 41"
source_pages: [135, 136]
topic: "OSPF"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-135-router-ring-diagram.png"
prompt: |
  Hệ thống kết nối liên mạng có sơ đồ 4 router nối vòng với nhau, và mỗi router nối với 1 business network. Khi đường kết nối R3 - R4 bị giảm tốc độ còn 50%, các LSA nào được lan truyền trong hệ thống?
options:
  - id: A
    text: "1 router-LSA"
  - id: B
    text: "2 router-LSA"
  - id: C
    text: "1 network-LSA"
  - id: D
    text: "2 network-LSA"
answer:
  - A
explanation: null
---
id: p136-cau-42
label: "Câu 42"
source_pages: [136]
topic: "OSPF"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-135-router-ring-diagram.png"
prompt: |
  Hệ thống kết nối liên mạng có sơ đồ 4 router nối vòng với nhau, và mỗi router nối với 1 business network. R4 gặp sự cố nên đường kết nối chiều từ R4 đến R3, R1 đồng thời bị giảm tốc độ còn 50%, chiều ngược lại từ R1, R3 đến R4 không bị ảnh hưởng. Các LSA nào được lan truyền trong hệ thống?
options:
  - id: A
    text: "1 router-LSA"
  - id: B
    text: "2 router-LSA"
  - id: C
    text: "1 network-LSA"
  - id: D
    text: "2 network-LSA"
answer:
  - A
explanation: null
---
id: p136-cau-43
label: "Câu 43"
source_pages: [136]
topic: "OSPF"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Mạng trục backbone và nối 4 router R1, R2, R3, R4 để nối với các mạng nghiệp vụ. Các router khai báo quảng bá thông tin OSPF cho tất cả các mạng mà nó kết nối trực tiếp. Các LSA được quảng bá trong hệ thống là:
options:
  - id: A
    text: "1 router-LSA"
  - id: B
    text: "4 router-LSA"
  - id: C
    text: "1 network-LSA"
  - id: D
    text: "4 network-LSA"
answer:
  - B
  - C
explanation: null
---
id: p137-cau-44
label: "Câu 44"
source_pages: [137]
topic: "OSPF"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong giao thức OSPF, router sử dụng thành phần nào trong gói tin OSPF để lan tỏa thông tin liên quan đến trạng thái mạng? Hãy chọn 2 câu trả lời đúng.
options:
  - id: A
    text: "OSPF header"
  - id: B
    text: "OSPF advertisement"
  - id: C
    text: "Router Link State Advertisement (Router-LSA)"
  - id: D
    text: "Network Link State Advertisement (Network-LSA)"
  - id: E
    text: "Single Area Advertisement"
answer:
  - C
  - D
explanation: null
---
id: p139-1
label: null
source_pages: [139]
topic: "OSPF"
type: compound
points: 4
answer_status: confirmed
images:
  - "images/page-139-p139-1-1.png"
prompt: |
  Khi một router OSPF tham gia vào hệ thống, nó sử dụng giao thức OSPF Hello để kết nối láng giềng. Dựa vào các thông tin trao đổi, hãy trả lời các câu hỏi sau.
parts:
  - id: 1
    prompt: "Router láng giềng của router 192.168.1.1 có địa chỉ là gì?"
    input: text
    answer:
      - "192.168.1.2"
  - id: 2
    prompt: "Router láng giềng của router 192.168.1.1 có Router-ID là gì?"
    input: text
    answer:
      - "2.2.2.2"
  - id: 3
    prompt: "Các router láng giềng trao đổi với nhau bằng phương pháp multicast theo địa chỉ nào?"
    input: text
    answer:
      - "224.0.0.5"
  - id: 4
    prompt: "Để giám sát trạng thái kết nối giữa 2 router này, hệ thống sẽ có những LSA nào?"
    input: multiple_select
    options:
      - "1 router LSA"
      - "2 router LSA"
      - "1 network LSA"
      - "2 network LSA"
    answer:
      - "2 router LSA"
      - "1 network LSA"
explanation: null
---
id: p140-1
label: null
source_pages: [140]
topic: "OSPF"
type: compound
points: 3
answer_status: confirmed
images:
  - "images/page-140-p140-1-1.png"
prompt: |
  OSPF database của một router có nội dung như trong hình. Hãy phán đoán sơ đồ kiến trúc kết nối mạng của hệ thống.
parts:
  - id: 1
    prompt: "Hệ thống có bao nhiêu router?"
    input: text
    answer:
      - "4"
  - id: 2
    prompt: "Hệ thống có bao nhiêu mạng nghiệp vụ (business network)? Coi mạng nghiệp vụ là mạng chỉ kết nối vào 1 router làm gateway phục vụ các máy trạm làm việc trong mạng nghiệp vụ này."
    input: text
    answer:
      - "4"
  - id: 3
    prompt: "Các router kết nối với nhau như thế nào?"
    input: select
    options:
      - "kết nối vòng"
      - "kết nối đôi một (point-to-point)"
      - "tất cả router cùng kết nối vào một đường trục"
      - "không đủ thông tin để xác định sơ đồ kết nối"
    answer:
      - "tất cả router cùng kết nối vào một đường trục"
explanation: null
---
id: p142-cau-45
label: "Câu 45"
source_pages: [142]
topic: "OSPF multi-area"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong các LSA sau đây, LSA nào chứa thông tin cho phép xây dựng đồ thị mô phỏng kết nối liên mạng, không quan tâm đến cost các cạnh?
options:
  - id: A
    text: "router-LSA."
  - id: B
    text: "network-LSA"
  - id: C
    text: "summary-LSA"
  - id: D
    text: "external-LSA"
answer:
  - B
explanation: null
---
id: p142-cau-46
label: "Câu 46"
source_pages: [142]
topic: "OSPF multi-area"
type: compound
points: 2
answer_status: confirmed
images:
  - "images/page-142-cau-46-1.png"
prompt: |
  Sử dụng môi trường thực hành, xây dựng hệ thống OSPF multi area gồm 2 area 0 và 1, kết nối với nhau thông qua ABR là R2. Area 0 có 1 mạng nội vùng 192.168.1.0; Area 1 có 2 mạng nội vùng 192.168.2.0 và 192.168.3.0. Hãy cho biết số lượng các LSA được quảng bá trong từng area là bao nhiêu?
parts:
  - id: 1
    prompt: "Summary-LSA trong Area 0"
    input: text
    answer:
      - "2"
  - id: 2
    prompt: "Summary-LSA trong Area 1"
    input: text
    answer:
      - "2"
explanation: null
---
id: p142-cau-47
label: "Câu 47"
source_pages: [142, 143]
topic: "OSPF multi-area"
type: free_response
points: 1
answer_status: confirmed
images:
  - "images/page-143-cau-47-1.png"
prompt: |
  Hệ thống OSPF multi area gồm router R thuộc Area 0 kết nối prefix N thuộc Area 1 qua ABR1 hoặc ABR2. Hiện tại cost từ R đến prefix N là 150 qua ABR1 và 160 qua ABR2. Area 1 thay đổi trạng thái, ABR1 gửi summary-LSA mới với cost đến N là 55, ABR2 gửi cost đến N là 65. Biết cost từ R đến ABR1 là 100 và đến ABR2 là 80. Hãy cập nhật cost mới từ router R đến prefix N.
answer:
  - "145"
explanation: null
---
id: p143-cau-48
label: "Câu 48"
source_pages: [143]
topic: "OSPF multi-area"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-143-cau-48-1.png"
prompt: |
  Hệ thống OSPF multi area. Kết nối OSPF theo 2 vùng: [Area 1: R1, R2, R3] - [Area 2: R2, R4, R5]. Lựa chọn các nhận định đúng sau đây.
options:
  - id: A
    text: "R4 nhận được router-LSA từ R1"
  - id: B
    text: "ABR là R2"
  - id: C
    text: "Bảng routing của R4 không xuất hiện các đường đi đến prefix thuộc Area 1"
  - id: D
    text: "R5 nhận được summary-LSA từ R2"
  - id: E
    text: "R1 và R4 nhận được cùng một summary-LSA gửi từ R2"
answer:
  - B
  - D
explanation: null
---
id: p143-cau-49
label: "Câu 49"
source_pages: [143]
topic: "OSPF multi-area"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong mô hình OSPF multi area, LSA nào được lan truyền để cập nhật giá (cost) của đường đi từ một đỉnh đến nút lá của đồ thị?
options:
  - id: A
    text: "router-LSA"
  - id: B
    text: "network-LSA"
  - id: C
    text: "summary-LSA"
  - id: D
    text: "external-LSA"
answer:
  - C
explanation: null
---
id: p143-cau-50
label: "Câu 50"
source_pages: [143, 144]
topic: "OSPF"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong giao thức OSPF, LSA nào có thể chứa thông tin trạng thái kết nối mạng?
options:
  - id: A
    text: "router-LSA"
  - id: B
    text: "network-LSA"
  - id: C
    text: "summary-LSA"
  - id: D
    text: "external-LSA"
answer:
  - A
  - C
  - D
explanation: null
---
id: p144-cau-51
label: "Câu 51"
source_pages: [144]
topic: "OSPF multi-area"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Khi một router nhận được một Summary-LSA và cập nhật vào LS Database, nó có thực hiện chạy thuật toán tìm đường đi ngắn nhất (SPF) cho các mạng "ở xa" nằm trong các area khác hay không?
options:
  - id: A
    text: "Có thực hiện"
  - id: B
    text: "Không thực hiện"
answer:
  - B
explanation: null
---
id: p144-cau-52
label: "Câu 52"
source_pages: [144]
topic: "OSPF multi-area"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Nhận định sau đúng hay sai? Trong hệ thống OSPF multi area, các router luôn cập nhật đầy đủ hình trạng mạng và trạng thái các kết nối mạng vào LS Database để mỗi router có thể xây dựng bản đồ đầy đủ của hệ thống.
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - B
explanation: null
---
id: p144-cau-53
label: "Câu 53"
source_pages: [144]
topic: "OSPF multi-area"
type: free_response
points: 1
answer_status: confirmed
images:
  - "images/page-144-cau-53-1.png"
prompt: |
  Sử dụng môi trường thực hành, xây dựng hệ thống kết nối liên mạng. Hệ thống OSPF multi area có router R thuộc Area #0 kết nối prefix N thuộc Area #2 qua các router trung gian và ABR. ABR kết nối liên vùng 0-2.

  Cho biết trong data plane của router R đang lưu trữ cost ngắn nhất đến prefix N là 125. Area #2 xuất hiện thay đổi trạng thái mạng, router-LSA được lan truyền trong Area #2 và kích hoạt summary-LSA tại ABR để lan truyền đến router R với thông số (prefix_N, sum_N = 35). Biết rằng cost hiện tại trong data plane từ R đến ABR là 100. R sẽ cập nhật cost mới đến prefix N với giá trị bao nhiêu?
answer:
  - "135"
explanation: null
---
id: p144-cau-54
label: "Câu 54"
source_pages: [144, 145]
topic: "OSPF multi-area"
type: compound
points: 4
answer_status: confirmed
images:
  - "images/page-145-cau-54-1.png"
prompt: |
  Sử dụng môi trường thực hành, xây dựng hệ thống kết nối mạng sử dụng OSPF multi area. Hệ thống gồm 2 area 0 và 1, kết nối với nhau thông qua ABR là R2. Trong area 0 có 1 router nội vùng là R1. Trong area 1 có 1 router nội vùng là R3, cùng với 3 mạng nội vùng kết nối với các router thuộc area 1. Từng router khai báo kích hoạt OSPF trên tất cả các kết nối mạng của nó.

  Hãy cho biết số lượng các summary-LSA được ABR quảng bá vào area 0 để cung cấp các thông tin network trong area 1.
parts:
  - id: 1
    prompt: "Khi khởi tạo hệ thống"
    input: text
    answer:
      - "3"
  - id: 2
    prompt: "Khi xuất hiện thay đổi trạng thái của net3"
    input: text
    answer:
      - "1"
  - id: 3
    prompt: "Khi tốc độ kết nối của net2 tăng dần đều"
    input: text
    answer:
      - "2"
  - id: 4
    prompt: "Khi tốc độ kết nối net2 giảm dần đều"
    input: text
    answer:
      - "1"
explanation: null
---
id: p147-cau-a
label: "Câu a"
source_pages: [147]
topic: "OSPF external routes"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-147-cau-a-1.png"
prompt: |
  Sử dụng môi trường thực hành, xây dựng hệ thống kết nối liên mạng có sơ đồ kết nối như hình. Cả 3 router R1, R2, R3 được khai báo sử dụng IGP OSPF và cùng thuộc area 0. Kết quả OSPF tạo nên bảng routing của R1 như trong hình.

  R1 kết nối với Internet qua NAT Gateway và khai báo redistribute connected. Nhận định sau đây đúng hay sai?
options:
  - id: A
    text: "Khai báo redistribute connected làm thay đổi bảng routing của R1"
  - id: B
    text: "Khai báo redistribute connected không làm thay đổi bảng routing của R1"
answer:
  - B
explanation: null
---
id: p147-cau-b
label: "Câu b"
source_pages: [147]
topic: "OSPF external routes"
type: free_response
points: 1
answer_status: confirmed
images:
  - "images/page-147-cau-b-1.png"
prompt: |
  Khai báo redistribute connected trên R1 cập nhật bảng routing trên R2 như trong hình. Dòng "Destination" nào được cập nhật thêm vào bảng routing của R2 so với khi không khai báo redistribute connected trên R1? Chỉ nhập vào địa chỉ IP cột "Destination".
answer:
  - "10.0"
explanation: null
---
id: p147-cau-c
label: "Câu c"
source_pages: [147]
topic: "OSPF external routes"
type: free_response
points: 1
answer_status: confirmed
images: []
prompt: |
  Khai báo redistribute connected trên R1 tạo ra bao nhiêu external-LSA lan tỏa vào hệ thống?
answer:
  - "1"
explanation: null
---
id: p147-cau-d
label: "Câu d"
source_pages: [147, 148]
topic: "OSPF external routes"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Khai báo redistribute connected trên R1 có tác dụng gì? Chọn các phương án đúng.
options:
  - id: A
    text: "lan truyền External LSA 10.0.2.0 vào hệ thống OSPF"
  - id: B
    text: "lan truyền các LSA lên kết nối mạng 10.0.2.0 của R1"
  - id: C
    text: "thiết lập đường đi đến prefix 10.0.2.0 trong bảng routing của R2 và R3: next hop là R1"
  - id: D
    text: "thiết lập default gateway của R2 và R3 là R1"
answer:
  - A
  - C
explanation: null
---
id: p148-cau-e
label: "Câu e"
source_pages: [148]
topic: "OSPF external routes"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Với khai báo redistribute connected trên R1 cùng với kết quả các bảng routing được tạo ra trên R1 và R2 như các câu trên. Nhận định sau đây đúng hay sai?
options:
  - id: A
    text: "R1 kết nối thành công ra Internet (check bằng lệnh ping 8.8.8.8) thì R2 cũng kết nối thành công ra Internet"
  - id: B
    text: "R1 kết nối thành công ra Internet (check bằng lệnh ping 8.8.8.8) nhưng R2 không kết nối thành công ra Internet"
answer:
  - B
explanation: null
---
id: p148-1
label: null
source_pages: [148]
topic: "OSPF external routes"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-148-p148-1-1.png"
prompt: |
  Khi kết nối OSPF với một hệ thống bên ngoài, router R đóng vai trò là ASBR kết nối trực tiếp với router bên ngoài là Rx. Rx quảng bá 2 prefix Net1 và Net2 đến ASBR và ASBR kích hoạt external-LSA để lan truyền thông tin các prefix này vào trong hệ thống OSPF. Xem bảng routing của các router R1, R2, R3 bên trong hệ thống OSPF, đối với prefix Net1 và Net2, next hop luôn luôn là router ASBR. Nhận định này đúng hay sai?
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - B
explanation: null
---
id: p148-2
label: null
source_pages: [148, 149]
topic: "OSPF external routes"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-148-p148-2-1.png"
prompt: |
  Sử dụng môi trường thực hành, xây dựng hệ thống mạng được kết nối với nhau như hình. Router R kết nối 2 hệ thống mạng sử dụng 2 IGP khác nhau là RIP và OSPF. Trong hệ thống OSPF có 2 prefix được quảng bá là 172.1.x.x/16. Trong hệ thống RIP có 3 prefix được quảng bá là 192.168.x.x/24.

  Khai báo redistribute rip trong cấu hình OSPF của router R sẽ có những tác dụng gì?
options:
  - id: A
    text: "khai báo hệ thống OSPF được kết nối với một hệ thống ngoài (external) mà hệ thống ngoài này đang sử dụng RIP"
  - id: B
    text: "khai báo hệ thống RIP được kết nối với một hệ thống ngoài (external) mà hệ thống ngoài này đang sử dụng OSPF"
  - id: C
    text: "lan truyền 1 external-LSA 172.x.0.0/16"
  - id: D
    text: "lan truyền 2 external-LSA 172.x.0.0/16"
  - id: E
    text: "lan truyền 1 external-LSA 192.168.x.0/24"
  - id: F
    text: "lan truyền 2 external-LSA 192.168.x.0/24"
  - id: G
    text: "lan truyền 3 external-LSA 192.168.x.0/24"
answer:
  - A
  - G
explanation: null
---
id: p149-1
label: null
source_pages: [149]
topic: "OSPF external routes"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-149-p149-1-1.png"
prompt: |
  R1 kết nối trực tiếp đến 2 router láng giềng R2 và R3 qua các link (1) và (2). Các router kích hoạt OSPF trên các link (1) và (2). R1 kết nối với GW có địa chỉ 192.168.56.1 để thông sang network 172.21.0.0/16. R1 khai báo static trong bảng routing là đi đến 172.21.0.0/16 thì next hop là 192.168.56.1.

  Để R2, R3 có thể kết nối với mạng 172.21.0.0/16, R1 khai báo OSPF redistribute static. Như vậy, R1 đang nối hệ thống OSPF với một hệ thống ngoài (external) thông qua gateway 192.168.56.1.

  Khai báo redistribute static trên R1 có tác dụng gì? Chọn các phương án đúng.
options:
  - id: A
    text: "lan truyền External LSA 192.168.56.0 vào hệ thống OSPF"
  - id: B
    text: "lan truyền External LSA 172.21.0.0 vào hệ thống OSPF"
  - id: C
    text: "lan truyền summary-LSA vào mạng 172.21.0.0"
  - id: D
    text: "thiết lập đường đi đến prefix 192.168.56.0 trong bảng routing của R2: next hop là R1"
  - id: E
    text: "thiết lập đường đi đến prefix 172.21.0.0/16 trong bảng routing của R2: next hop là R1"
answer:
  - B
  - E
explanation: null
---
---
---
id: p151-1
label: null
source_pages: [151]
topic: "OSPF Stub Area"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Từ khóa nào dùng để khai báo một vùng (area) là totally stub?
options:
  - id: A
    text: "totally stub"
  - id: B
    text: "stub totally"
  - id: C
    text: "no-summary"
  - id: D
    text: "summarize"
answer:
  - C
explanation: null
---
id: p151-2
label: null
source_pages: [151]
topic: "OSPF Stub Area"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  LSA nào được lan truyền trong OSPF Stub Area? Chọn 3 tùy chọn.
options:
  - id: A
    text: "Type 1"
  - id: B
    text: "Type 2"
  - id: C
    text: "Type 3"
  - id: D
    text: "Type 4"
  - id: E
    text: "Type 7"
answer:
  - A
  - B
  - C
explanation: null
---
id: p151-3
label: null
source_pages: [151]
topic: "OSPF Stub Area"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Cú pháp để khai báo area 3 là dạng totally stub trong môi trường Quagga/FRR là gì?
options:
  - id: A
    text: "area 3 no-summary"
  - id: B
    text: "area 3 stub no-summary"
  - id: C
    text: "area 3 stub"
  - id: D
    text: "area 3 stub summary"
answer:
  - B
explanation: null
---
id: p151-4
label: null
source_pages: [151]
topic: "OSPF Stub Area"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Cú pháp cấu hình area 10 là loại Stub trong môi trường Quagga/FRR là gì?
options:
  - id: A
    text: "area 10 stub"
  - id: B
    text: "router ospf 1"
  - id: C
    text: "router ospf id 1"
  - id: D
    text: "area 10 stub enable"
answer:
  - A
explanation: null
---
id: p151-5
label: null
source_pages: [151]
topic: "OSPF Stub Area"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Các area stub được sử dụng trong OSPF với mục đích:
options:
  - id: A
    text: "giảm thời gian LSA flooding"
  - id: B
    text: "giảm LS database size"
  - id: C
    text: "giảm routing table size"
  - id: D
    text: "tất cả các ý trên"
answer:
  - D
explanation: null
---
id: p153-cau-55
label: "Câu 55"
source_pages: [153]
topic: "BGP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Quá trình phát hiện và kết nối láng giềng của các router BGP được thực hiện như thế nào?
options:
  - id: A
    text: "Admin phải khai báo địa chỉ IP của từng router láng giềng"
  - id: B
    text: "Bằng giao thức ICMP"
  - id: C
    text: "Bằng giao thức BGP"
  - id: D
    text: "Không có phương án nào kể trên là đúng"
answer:
  - A
explanation: null
---
id: p153-cau-56
label: "Câu 56"
source_pages: [153]
topic: "BGP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Dựa trên dữ liệu control plane được cung cấp, next hop cho prefix 172.16.0.0/16 trong routing table là:
  
  BGP table version is 20, local router ID is 192.168.156.11, vrf id 0
  Default local pref 100, local AS 65100
  
  Network         Next Hop       Weight   Path
  *> 10.0.0.0/8   0.0.0.0        32768    i
  *> 11.0.0.0/8   192.168.1.2    10       65200 65300 65400 ?
  *. 172.16.0.0/16 192.168.4.2   0        65500 i
  *>               192.168.1.2   10       65200 65300 65400 i
options:
  - id: A
    text: "192.168.1.2"
  - id: B
    text: "10.0.0.0"
  - id: C
    text: "192.168.4.2"
  - id: D
    text: "11.0.0.0"
  - id: E
    text: "Không xác định được"
answer:
  - A
explanation: null
---
id: p154-cau-57
label: "Câu 57"
source_pages: [154]
topic: "BGP"
type: compound
points: 2
answer_status: confirmed
images: []
prompt: |
  Một hệ thống có Internet backbone kết nối BGP với tổng prefix là 77.000. Router R kết nối với 2 ISP (ISP #1 và ISP #2), peering với một network khác có 8.000 prefix và mạng OSPF nội bộ có 3.000 prefix.
  
  Tính số đường đi trong control plane và data plane của router R.
parts:
  - id: 1
    prompt: "Tính số đường đi (route) được xây dựng trong control plane của router R:"
    input: text
    answer:
      - "77*2+8+3"
  - id: 2
    prompt: "Tính số đường đi trong data plane (routing table) của R:"
    input: text
    answer:
      - "77+8+3"
explanation: null
---
id: p154-cau-58
label: "Câu 58"
source_pages: [154, 155]
topic: "BGP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Dựa trên bảng routing và khai báo BGP (export 172.16.0.0/24, redistribute OSPF), các router BGP sẽ loan báo thông tin 2 prefix nào?
  
  Dữ liệu control plane của một router BGP:
  Kernel IP routing table
  B>* 10.0.0.0/8 [20/0] via 192.168.3.1, enp0s9
  S>* 11.0.0.0/8 [1/0] via 192.168.41.2, enp0s10
  C>* 192.168.3.0/24 is directly connected, enp0s9
  C>* 192.168.41.0/24 is directly connected, enp0s10
  O>* 192.168.42.0/24 [110/200] via 192.168.41.2, enp0s10
  
  Khai báo BGP:
  export 172.16.0.0/24
  redistribute OSPF
options:
  - id: A
    text: "10.0.0.0/8"
  - id: B
    text: "11.0.0.0/8"
  - id: C
    text: "172.16.0.0/24"
  - id: D
    text: "192.168.3.0/24"
  - id: E
    text: "192.168.41.0/24"
  - id: F
    text: "192.168.42.0/24"
answer:
  - C
  - F
explanation: null
---
id: p155-cau-59
label: "Câu 59"
source_pages: [155]
topic: "BGP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Thông tin nào để một router BGP quyết định loan báo thông điệp BGP đến router BGP láng giềng bằng iBGP hay eBGP?
options:
  - id: A
    text: "Dựa vào địa chỉ IP láng giềng"
  - id: B
    text: "Dựa vào số hiệu cổng kết nối"
  - id: C
    text: "Dựa vào AS number khi khai báo router BGP láng giềng"
  - id: D
    text: "Dựa vào kết nối IGP giữa các router"
answer:
  - C
explanation: null
---
id: p155-cau-60
label: "Câu 60"
source_pages: [155]
topic: "BGP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Bảng routing của một router BGP có thể được tính toán lại và cập nhật trong 2 trường hợp nào?
options:
  - id: A
    text: "Router nhận được bản ghi iBGP"
  - id: B
    text: "Router nhận được bản ghi eBGP"
  - id: C
    text: "Router nhận được bản ghi IGP"
answer:
  - B
  - C
explanation: null
---
id: p155-cau-61
label: "Câu 61"
source_pages: [155]
topic: "BGP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Với khai báo BGP:
  
  Dữ liệu control plane của một router BGP:
  Kernel IP routing table
  B>* 10.0.0.0/8 [20/0] via 192.168.3.1, enp0s9
  S>* 11.0.0.0/8 [1/0] via 192.168.41.2, enp0s10
  C>* 192.168.3.0/24 is directly connected, enp0s9
  C>* 192.168.41.0/24 is directly connected, enp0s10
  O>* 192.168.42.0/24 [110/200] via 192.168.41.2, enp0s10
  
  Khai báo BGP:
  export 172.16.0.0/24
  redistribute connected
  
  Các router BGP sẽ loan báo thông tin prefix nào?
options:
  - id: A
    text: "10.0.0.0/8"
  - id: B
    text: "11.0.0.0/8"
  - id: C
    text: "172.16.0.0/24"
  - id: D
    text: "192.168.3.0/24"
  - id: E
    text: "192.168.41.0/24"
  - id: F
    text: "192.168.42.0/24"
answer:
  - C
  - D
  - E
explanation: null
---
id: p156-cau-62
label: "Câu 62"
source_pages: [156]
topic: "BGP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Có thể khẳng định đường routing từ một router đến một prefix chính là bằng đường đi qua các router BGP ngược theo thứ tự thông điệp BGP đã đi qua?
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - B
explanation: null
---
id: p156-cau-63
label: "Câu 63"
source_pages: [156]
topic: "BGP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Khi lựa chọn đường đi theo quy tắc policy, ưu tiên nào được các router BGP áp dụng theo mặc định?
options:
  - id: A
    text: "Local preference, AS path, multi-exit discriminator"
  - id: B
    text: "AS path, local preference, multi-exit discriminator"
  - id: C
    text: "AS path, multi-exit discriminator, local preference"
  - id: D
    text: "Multi-exit discriminator, AS path, local preference"
answer:
  - A
explanation: null
---
id: p156-cau-64
label: "Câu 64"
source_pages: [156]
topic: "BGP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Khi nhận được bản ghi eBGP, router sẽ thực hiện 3 công việc nào sau đây?
options:
  - id: A
    text: "Cập nhật AS Path"
  - id: B
    text: "Chuyển tiếp thông tin cho router BGP láng giềng"
  - id: C
    text: "Lan truyền thông tin prefix từ BGP vào nội bộ AS với giao thức IGP"
  - id: D
    text: "Tính toán đường đi tối ưu theo thuật toán distance vector hoặc Dijkstra"
answer:
  - A
  - B
  - C
explanation: null
---
id: p156-cau-65
label: "Câu 65"
source_pages: [156]
topic: "BGP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  APNIC cung cấp block 221.30.48.0 - 221.30.63.255 cho ISP. ISP cung cấp block 221.30.48.0 - 221.30.50.255 cho My backbone. Những prefix nào được quảng bá lên hệ thống BGP?
options:
  - id: A
    text: "3 block /24"
  - id: B
    text: "Một block /23 và một block /24"
  - id: C
    text: "Một block /22"
  - id: D
    text: "Một block /20"
  - id: E
    text: "một block /19"
  - id: F
    text: "không có câu trả lời bên trên nào đúng"
answer:
  - B
  - D
explanation: null
---
id: p156-cau-66
label: "Câu 66"
source_pages: [156, 157]
topic: "BGP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Nhận định sau đúng hay sai? Trong kiến trúc kết nối BGP, các router láng giềng eBGP kết nối trực tiếp, còn các router iBGP có thể kết nối không trực tiếp.
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - A
explanation: null
---
id: p157-cau-67
label: "Câu 67"
source_pages: [157]
topic: "BGP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Dữ liệu control plane của một router BGP:
  Kernel IP routing table
  B>* 10.0.0.0/8 [20/0] via 192.168.3.1, enp0s9
  S>* 11.0.0.0/8 [1/0] via 192.168.41.2, enp0s10
  C>* 192.168.3.0/24 is directly connected, enp0s9
  C>* 192.168.41.0/24 is directly connected, enp0s10
  O>* 192.168.42.0/24 [110/200] via 192.168.41.2, enp0s10
  
  Khai báo BGP:
  export 172.16.0.0/24
  redistribute static
  
  Các router BGP sẽ loan báo thông tin prefix nào?
options:
  - id: A
    text: "10.0.0.0/8"
  - id: B
    text: "11.0.0.0/8"
  - id: C
    text: "172.16.0.0/24"
  - id: D
    text: "192.168.3.0/24"
  - id: E
    text: "192.168.41.0/24"
  - id: F
    text: "192.168.42.0/24"
answer:
  - B
  - C
explanation: null
---
id: p157-cau-68
label: "Câu 68"
source_pages: [157, 158]
topic: "BGP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Dữ liệu control plane của một router BGP như sau. Next hop của prefix 172.16.0.0/16 trong routing table là:
  
  BGP table version is 20, local router ID is 192.168.156.11, vrf id 0
  Default local pref 100, local AS 65100
  
  Network           Next Hop       Weight  Path
  *> 10.0.0.0/8     0.0.0.0        32768   i
  *> 11.0.0.0/8     192.168.1.2    10      65200 65300 65400 ?
  *. 172.16.0.0/16  192.168.4.2    10      65500 i
  *>                 192.168.1.2   10      65200 65300 65400 i
options:
  - id: A
    text: "10.0.0.0"
  - id: B
    text: "192.168.1.2"
  - id: C
    text: "192.168.4.2"
  - id: D
    text: "11.0.0.0"
  - id: E
    text: "không xác định được"
answer:
  - C
explanation: null
---
id: p158-cau-69
label: "Câu 69"
source_pages: [158]
topic: "BGP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Khi nhận được một thông điệp iBGP chứa thông tin một prefix, router BGP thực hiện hoạt động nào sau đây?
options:
  - id: A
    text: "Ghi nhận nội dung và quảng bá prefix này đến router láng giềng tiếp theo"
  - id: B
    text: "Cập nhật AS path cho prefix vừa nhận"
  - id: C
    text: "Kích hoạt thông tin prefix vừa nhận vào hệ thống các router IGP của AS"
  - id: D
    text: "Không làm gì"
answer:
  - A
explanation: null
---
id: p160-cau-70
label: "Câu 70"
source_pages: [160]
topic: "VPN & Internal Network"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Nhân viên của công ty X đi công tác, ngồi tại sân bay và kết nối wifi sân bay để truy nhập Internet. Máy tính cô ấy được tự động cấu hình địa chỉ IP 10.1.2.123 và Gateway 10.0.0.1. Cô ấy kết nối VPN về công ty X theo mô hình host-to-net và nhận được địa chỉ IP 192.168.1.20 với gateway 192.168.1.1. Đồng nghiệp của cô ấy cũng đang đi công tác và kết nối VPN về công ty, và đang trao đổi (chat) với nhân viên này. Chương trình chat cho phép hiện địa chỉ IP của người đang "nói chuyện" với mình. Hãy chọn các nhận định đúng sau đây:
options:
  - id: A
    text: "Địa chỉ IP của người đang nói chuyện bị che bởi gateway 10.0.0.1"
  - id: B
    text: "Địa chỉ IP của người đang nói chuyện bị che bởi gateway 192.168.1.1"
  - id: C
    text: "Địa chỉ IP của người đang nói chuyện nằm cùng mạng với IP của mình"
  - id: D
    text: "Địa chỉ IP của người đang nói chuyện là địa chỉ IP của \"đường hầm\" giữa hai trạm làm việc"
answer:
  - C
explanation: null
---
id: p160-cau-71
label: "Câu 71"
source_pages: [160, 161]
topic: "IP Routing & ICMP Redirect"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-160-cau-71-1.png"
prompt: |
  Cho sơ đồ kết nối mạng và hoạt động ICMP Redirect trong hình. Hãy chọn các nhận định đúng.
options:
  - id: A
    text: "Quá trình routing vòng vẫn tiếp diễn nhưng gói tin vẫn gửi đến đích"
  - id: B
    text: "Gói tin trả lời từ Network X về máy Host, đi qua G2 và vòng qua G1 rồi mới đến máy Host"
  - id: C
    text: "Máy Host gửi gói tin đến Network X phải chuyển tiếp qua G1 vì tại máy Host khai báo G1 là default gateway"
  - id: D
    text: "G1 xác định next hop cho gói tin gửi đến Network X là G2 vì nó được khai báo trong bảng routing của G1"
answer:
  - A
  - C
  - D
explanation: null
---
id: p161-cau-72
label: "Câu 72"
source_pages: [161]
topic: "VPN"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong mô hình VPN sử dụng giải pháp IP-in-IP, điều gì xảy ra khi một gói tin được truyền qua tunnel IP-in-IP?
options:
  - id: A
    text: "Gói tin được mã hóa bằng SSL/TLS để đảm bảo an toàn."
  - id: B
    text: "Một header IP mới được thêm vào gói tin gốc, tạo ra một tunnel và chuyển gói tin qua mạng Internet."
  - id: C
    text: "Một giao thức định tuyến đặc biệt được sử dụng để định tuyến gói tin đến đích."
  - id: D
    text: "Gói tin được chuyển trực tiếp từ nguồn đến đích với giải thuật mã hóa do tầng ứng dụng quy định."
answer:
  - B
explanation: null
---
id: p161-cau-73
label: "Câu 73"
source_pages: [161]
topic: "VPN"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong mô hình VPN sử dụng giải pháp đường hầm IP-in-IP, các biện pháp bảo mật thông tin nào được triển khai để đảm bảo an toàn cho dữ liệu khi đi qua kết nối đường hầm trên mạng Internet?
options:
  - id: A
    text: "VPN IP-in-IP có thể sử dụng mô hình chứng thực hai yếu tố để tăng cường lớp bảo mật."
  - id: B
    text: "IP-in-IP trong VPN thường kết hợp mã hóa SSL/TLS và giao thức HMAC để đảm bảo tính toàn vẹn và xác thực của dữ liệu."
  - id: C
    text: "Việc sử dụng IP-in-IP trong VPN tự nó đã đảm bảo an toàn cho dữ liệu mà không cần các biện pháp bổ sung."
  - id: D
    text: "Phương pháp chính để bảo vệ an toàn dữ liệu là sử dụng mã hóa end-to-end, với các thuật toán phức tạp như AES trong quá trình truyền dữ liệu qua tunnel."
answer:
  - B
explanation: null
---
id: p161-cau-74
label: "Câu 74"
source_pages: [161]
topic: "DHCP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Lựa chọn đúng hay sai: gói tin DHCPOFFER được máy chủ DHCP gửi cho client để đề xuất địa chỉ IP và các thông số liên quan như gateway, DNS server.
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - A
explanation: null
---
id: p161-cau-75
label: "Câu 75"
source_pages: [161]
topic: "VPN"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  So sánh mô hình Customer Provision VPN và Provider Provision VPN, hãy chọn các phương án đúng:
options:
  - id: A
    text: "Customer Provision VPN và Provider Provision VPN đều tập trung vào việc cung cấp dịch vụ VPN cho người dùng."
  - id: B
    text: "Một mô hình đặc trưng bởi việc khách hàng tự quản lý và duy trì kết nối VPN của mình, trong khi mô hình kia là do nhà cung cấp dịch vụ quản lý."
  - id: C
    text: "Customer Provision VPN thường sử dụng giao thức routing riêng, trong khi Provider Provision VPN thường sử dụng giao thức routing chuẩn."
  - id: D
    text: "Provider Provision VPN được xem xét là giải pháp linh hoạt hơn, trong khi Customer Provision VPN thường được chọn để tối ưu hóa hiệu suất."
answer:
  - A
  - B
explanation: null
---
id: p162-cau-76
label: "Câu 76"
source_pages: [162]
topic: "Private Network"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Chọn các nhận định đúng dưới đây về mạng nội bộ (private network):
options:
  - id: A
    text: "Là một mạng LAN"
  - id: B
    text: "Là một Autonomous System (AS)"
  - id: C
    text: "Sử dụng địa chỉ IP private khi kết nối Internet"
  - id: D
    text: "Tách rời khỏi Internet để đảm bảo an toàn"
  - id: E
    text: "Phục vụ các hoạt động nghiệp vụ trên mạng của một tổ chức"
answer:
  - C
  - E
explanation: null
---
id: p162-cau-77
label: "Câu 77"
source_pages: [162]
topic: "DHCP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Cơ chế nào sau đây có thể hỗ trợ trạm làm việc tìm được đúng DHCP server khi tham gia kết nối vào mạng nội bộ để tránh nhận được các thông tin cấu hình sai (chọn các câu trả lời đúng):
options:
  - id: A
    text: "DHCP kết hợp với hệ thống khóa công khai của người sử dụng (PKI)"
  - id: B
    text: "IP security"
  - id: C
    text: "DHCP server cấu hình sẵn trong trạm làm việc"
  - id: D
    text: "Danh sách máy chủ DHCP giả mạo (blacklist DHCP)"
  - id: E
    text: "Không có cơ chế nào. DHCP được thiết kế không tính đến việc tránh giả mạo máy chủ"
answer:
  - E
explanation: null
---
id: p162-cau-78
label: "Câu 78"
source_pages: [162]
topic: "DNS & Connectivity"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Một người sử dụng máy tính xách tay kết nối WIFI tại một cửa hàng cafe internet. Sau khi kết nối WIFI, người sử dụng mở trình duyệt Web nhưng không truy nhập được đến trang web www.hust.edu.vn. Người sử dụng mở terminal và kiểm tra kết nối đến máy chủ Web bằng cách chạy lệnh ping www.hust.edu.vn thì có kết quả:
  
  ping www.hust.edu.vn
  Pinging hust.edu.vn [202.191.57.199] with 32 bytes of data:
  Reply from 202.191.57.199: bytes=32 time=2ms TTL=60
  Reply from 202.191.57.199: bytes=32 time=3ms TTL=60
  Reply from 202.191.57.199: bytes=32 time=4ms TTL=60
  
  Tình huống như trên có thể đưa ra các nhận định nào sau đây?
options:
  - id: A
    text: "Kết nối WIFI không thành công"
  - id: B
    text: "ping vào www.hust.edu.vn thấy thành công, có nghĩa là đường truyền từ máy client đến máy chủ web thông suốt"
  - id: C
    text: "Có thể dịch vụ DNS đang không hoạt động"
  - id: D
    text: "Đường truyền thông mà truy nhập trang web www.hust.edu.vn không được thì có thể dịch vụ trang web đang không hoạt động"
answer:
  - B
  - D
explanation: null
---
id: p162-cau-79
label: "Câu 79"
source_pages: [162]
topic: "Internet Gateway"
type: free_response
points: 1
answer_status: confirmed
images: []
prompt: |
  Để kết nối Internet, mạng nội bộ sử dụng một thiết bị có tên là (hãy nhập text tiếng Anh, chữ thường):
answer:
  - "ルータ"
accepted_answers: []
explanation: null
---
id: p163-cau-80
label: "Câu 80"
source_pages: [163]
topic: "Internet Gateway"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Mạng nội bộ của một tổ chức ở Việt Nam kết nối Internet thông qua một ISP bằng những phương án khả thi nào sau đây?
options:
  - id: A
    text: "Như một AS nối vào Internet backbone tier 1"
  - id: B
    text: "Như một prefix của ISP, được ISP export đến các AS backbone Internet"
  - id: C
    text: "Như một AS kết nối BGP với ISP"
  - id: D
    text: "Như một mạng LAN độc lập (tự chủ admin) và kết nối với backbone của ISP bằng một router"
answer:
  - B
  - C
  - D
explanation: null
---
id: p163-cau-81
label: "Câu 81"
source_pages: [163]
topic: "DHCP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Khi một trạm kết nối vào mạng nội bộ, nó gửi yêu cầu đến DHCP server xin cấp địa chỉ IP. Máy chủ DHCP được xác định thế nào để nhận yêu cầu DHCP từ máy trạm?
options:
  - id: A
    text: "Địa chỉ DHCP server được cấu hình trước trong máy trạm"
  - id: B
    text: "Gói tin DHCP được IP broadcast đến toàn bộ hệ thống mạng nội bộ"
  - id: C
    text: "Gói tin DHCP được broadcast ở tầng data link đến toàn bộ broadcast zone tầng 2"
  - id: D
    text: "Gói tin DHCP được multicast đến các DHCP server theo dải địa chỉ IP multicast"
answer:
  - C
  - D
explanation: null
---
id: p163-cau-82
label: "Câu 82"
source_pages: [163]
topic: "VPN"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Nhân viên của công ty X đi công tác, ngồi tại sân bay và kết nối wifi sân bay để truy nhập Internet. Máy tính cô ấy được tự động cấu hình địa chỉ IP 10.1.2.123 và Gateway 10.0.0.1. Cô ấy kết nối VPN về công ty X theo mô hình host-to-net và nhận được địa chỉ IP 192.168.1.20. Đồng nghiệp của cô ấy cũng đang đi công tác và kết nối VPN về công ty, trao đổi (chat) với nhân viên này. Trong chương trình "chat", đồng nghiệp "nhìn thấy" nhân viên đang kết nối tại địa chỉ 10.1.2.123. Nhận định trên đúng hay sai?
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - B
explanation: null
---
id: p163-cau-83
label: "Câu 83"
source_pages: [163]
topic: "Internet Gateway"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Cấu hình các Internet gateway và default gateway của một mạng nội bộ được triển khai thế nào? (chọn các câu trả lời đúng):
options:
  - id: A
    text: "Được quy hoạch dựa theo sơ đồ kết nối mạng nội bộ và phù hợp với kết nối ra Internet"
  - id: B
    text: "Là một router BGP để nối mạng nội bộ với các mạng bên ngoài"
  - id: C
    text: "Được thiết lập cấu hình trên từng trạm làm việc"
  - id: D
    text: "Có thể được thiết lập chung cho toàn bộ trạm thông qua dịch vụ DHCP"
  - id: E
    text: "Luôn đóng vai trò là bước nhảy đầu tiên (First-Hop Router) khi một trạm gửi gói tin IP ra Internet"
answer:
  - A
  - C
  - D
explanation: null
---
id: p163-cau-84
label: "Câu 84"
source_pages: [163]
topic: "DHCP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  DHCP có thể cung cấp cấu hình cố định địa chỉ IP cho máy trạm dựa trên địa chỉ MAC được không?
options:
  - id: A
    text: "Có thể"
  - id: B
    text: "Không thể"
answer:
  - A
explanation: null
---
id: p165-cau-hoi-a-1
label: "Câu hỏi (a)"
source_pages: [165]
topic: "NAT"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-165-cau-hoi-a-1.png"
prompt: |
  Trong bài thực hành, hệ thống mạng riêng gồm 2 máy trạm A, B và router R1 được giả lập bằng VirtualBox trên máy host và kết nối Internet thông qua máy host bằng NAT. Máy host cũng được kết nối Internet bằng NAT. Các trạm A và B thực hiện 2 phiên truyền thông ping 8.8.8.8 đồng thời đến Google.
  
  Sơ đồ:
  192.168.1.25
  B ---------\ 10.0.0.15           203.162.15.38             8.8.8.8
              R1 -------- Host -------- gateway -------- (Internet) -------- Google
  A ---------/             192.168.1.15
  192.168.1.20
  
  Cùng một thời điểm, các lệnh ping trên máy A và B cùng gửi ICMP Echo request đến máy Google. Máy Google phân biệt 2 gói tin ICMP này từ A và B bằng cách nào?
options:
  - id: A
    text: "dựa vào địa chỉ đích của gói tin IP"
  - id: B
    text: "dựa vào địa chỉ nguồn của gói tin IP"
  - id: C
    text: "dựa vào đường đi qua các máy trung gian"
  - id: D
    text: "không phân biệt được theo các yếu tố trên"
answer:
  - D
explanation: null
---
id: p165-cau-hoi-b-1
label: "Câu hỏi (b)"
source_pages: [165]
topic: "NAT"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-165-cau-hoi-a-1.png"
prompt: |
  Chức năng NAT đang được vận hành trên các máy nào trong hệ thống?
options:
  - id: A
    text: "A và B"
  - id: B
    text: "R1"
  - id: C
    text: "Host"
  - id: D
    text: "gateway Internet"
  - id: E
    text: "Google server"
answer:
  - B
  - C
  - D
explanation: null
---
id: p165-cau-hoi-c-1
label: "Câu hỏi (c)"
source_pages: [165]
topic: "NAT & Broadcast"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-165-cau-hoi-a-1.png"
prompt: |
  Các máy A, B và Host có địa chỉ IP thuộc cùng dải net id là 192.168.1.0/24. Khi máy A gửi gói tin broadcast đến địa chỉ 192.168.1.255 thì các máy nào nhận được?
options:
  - id: A
    text: "B"
  - id: B
    text: "R1"
  - id: C
    text: "Host"
  - id: D
    text: "gateway Internet"
  - id: E
    text: "Google server"
answer:
  - A
  - B
explanation: null
---
id: p165-cau-hoi-d-1
label: "Câu hỏi (d)"
source_pages: [165]
topic: "NAT"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-165-cau-hoi-a-1.png"
prompt: |
  Gói tin ICMP Echo Reply được gửi Google về đến máy R1 trong các lệnh ping trên máy A và B có địa chỉ nguồn và đích là:
options:
  - id: A
    text: "nguồn: 8.8.8.8, đích: 192.168.1.20"
  - id: B
    text: "nguồn: 8.8.8.8, đích: 10.0.0.15"
  - id: C
    text: "nguồn: 8.8.8.8, đích: 192.168.1.25"
  - id: D
    text: "nguồn: 8.8.8.8, đích: 192.168.1.15"
answer:
  - B
explanation: null
---
id: p166-cau-hoi-e-1
label: "Câu hỏi (e)"
source_pages: [165, 166]
topic: "NAT"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-165-cau-hoi-a-1.png"
prompt: |
  Gói tin ICMP Echo Reply được gửi Google về đến máy Host trong các lệnh ping trên máy A và B có địa chỉ nguồn và đích là:
options:
  - id: A
    text: "nguồn: 8.8.8.8, đích: 192.168.1.25"
  - id: B
    text: "nguồn: 8.8.8.8, đích: 192.168.1.15"
  - id: C
    text: "nguồn: 8.8.8.8, đích: 10.0.0.15"
  - id: D
    text: "nguồn: 8.8.8.8, đích: 192.168.1.20"
answer:
  - B
explanation: null
---
id: p166-cau-hoi-a-2
label: "Câu hỏi (a)"
source_pages: [166]
topic: "VPN & NAT"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-166-cau-hoi-a-1.png"
prompt: |
  Một tổ chức có 2 office ở 2 thành phố khác nhau. Các mạng private của 2 office này kết nối Internet bằng 2 NAT gateway R1 và R2. Ngoài ra, 2 office này được cấu hình VPN net-to-net theo kỹ thuật IP tunneling.
  
  Sơ đồ:
  192.168.1.25/24                         10.10.1.25/24
  B --------\                         /---------- C
            R1 (NAT) ---- Internet ---- R2 (NAT)
  A --------/                         \---------- D
  192.168.1.20/24                         10.10.1.20/24
  
  Địa chỉ IP public của R1 và R2 lần lượt là 203.162.0.11 và 210.126.15.34.
  
  Qui hoạch địa chỉ IP nội bộ của các gateway có thể là:
options:
  - id: A
    text: "R1: 10.10.1.1/24, R2: 192.168.1.1/24"
  - id: B
    text: "R2: 10.10.1.1/24, R1: 192.168.1.1/24"
  - id: C
    text: "R2: 10.10.0.1/16, R1: 192.168.0.1/16"
  - id: D
    text: "không cấu hình, để ISP cấp địa chỉ IP động"
answer:
  - B
  - C
explanation: null
---
id: p166-cau-hoi-b-2
label: "Câu hỏi (b)"
source_pages: [166]
topic: "VPN & NAT"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-166-cau-hoi-a-1.png"
prompt: |
  Hãy cho biết địa chỉ IP của gói tin khi trạm A nhận dữ liệu từ trạm C qua VPN.
options:
  - id: A
    text: "nguồn: 192.168.1.20, đích: 10.10.1.25"
  - id: B
    text: "nguồn: 10.10.1.25, đích: 192.168.1.20"
  - id: C
    text: "nguồn: 210.126.15.34, đích: 203.162.0.11"
  - id: D
    text: "nguồn: 203.162.0.11, đích: 210.126.15.34"
answer:
  - B
explanation: null
---
id: p166-cau-hoi-c-2
label: "Câu hỏi (c)"
source_pages: [166]
topic: "VPN & NAT"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-166-cau-hoi-a-1.png"
prompt: |
  Hacker ngồi ngoài office của công ty đang nghe lén dữ liệu A đang gửi cho C. Hãy cho biết địa chỉ IP của gói tin mà hacker nhận được.
options:
  - id: A
    text: "nguồn: 10.10.1.25, đích: 192.168.1.20"
  - id: B
    text: "nguồn: 203.162.0.11, đích: 210.126.15.34"
  - id: C
    text: "nguồn: 210.126.15.34, đích: 203.162.0.11"
  - id: D
    text: "nguồn: 192.168.1.20, đích: 10.10.1.25"
answer:
  - B
explanation: null
---
id: p166-cau-hoi-d-2
label: "Câu hỏi (d)"
source_pages: [166, 167]
topic: "VPN & NAT"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-166-cau-hoi-a-1.png"
prompt: |
  Các office cung cấp VPN host-to-net để nhân viên có thể làm việc từ xa. Các gateway R1 và R2 có thêm vai trò là Access server/VPN server và sử dụng giải pháp IP tunneling. Điều gì xảy ra khi máy X trên Internet truy nhập VPN của office #1 và kết nối đến máy C tại office #2?
options:
  - id: A
    text: "X nhận địa chỉ local 192.168.1.x khi tham gia VPN với office #1"
  - id: B
    text: "X nhận địa chỉ local 10.10.1.x khi kết nối VPN với C tại office #2"
  - id: C
    text: "gói tin gửi từ X đến C được đi vòng qua R1 và R2"
  - id: D
    text: "tồn tại một gói tin IP 3 lớp được truyền trên Internet (IP trong IP và trong một IP khác nữa)"
answer:
  - A
  - C
  - D
explanation: null
---
id: p167-cau-hoi-e-2
label: "Câu hỏi (e)"
source_pages: [167]
topic: "VPN & NAT"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-166-cau-hoi-a-1.png"
prompt: |
  A và B chia sẻ một số thư mục và máy in trong mạng nội bộ của office #1. Máy C và D có thể truy nhập đến các tài nguyên này thông qua VPN đã thiết lập giữa 2 office hay không?
options:
  - id: A
    text: "Có thể"
  - id: B
    text: "Không thể"
answer:
  - B
explanation: null
---
id: p167-cau-hoi-a-3
label: "Câu hỏi (a)"
source_pages: [167]
topic: "NAT"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-167-cau-hoi-a-1.png"
prompt: |
  Trong bài thực hành, một hệ thống mạng riêng gồm máy trạm A và router R1 được giả lập bằng VirtualBox trên máy host kết nối Internet (thông qua máy host) bằng NAT. Máy host cũng được kết nối Internet bằng NAT. Máy A thực hiện một phiên truyền thông ping 8.8.8.8 đến máy chủ Google.
  
  Sơ đồ:
               10.0.0.15          203.162.15.38           8.8.8.8
  A ---------- R1 ---- Host ------- gateway ---- (Internet) ---- Google
  192.168.1.20        192.168.1.15
  
  Địa chỉ máy A (máy ảo) và địa chỉ máy Host (máy thật) cùng dải địa chỉ IP private 192.168.1.0/24. Như vậy là cấu hình sai phải không?
options:
  - id: A
    text: "Đúng. Cấu hình sai, cần đổi máy A sang địa chỉ IP khác cho phù hợp"
  - id: B
    text: "Không phải. Hệ thống vẫn chạy với cấu hình này"
answer:
  - B
explanation: null
---
id: p167-cau-hoi-b-3
label: "Câu hỏi (b)"
source_pages: [167]
topic: "NAT"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-167-cau-hoi-a-1.png"
prompt: |
  Máy trạm A kết nối Internet cần được khai báo gateway. Địa chỉ gateway nào phù hợp?
options:
  - id: A
    text: "10.0.0.15"
  - id: B
    text: "203.162.15.38"
  - id: C
    text: "192.168.1.1"
  - id: D
    text: "192.168.1.15"
answer:
  - C
explanation: null
---
id: p167-cau-hoi-c-3
label: "Câu hỏi (c)"
source_pages: [167]
topic: "NAT"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-167-cau-hoi-a-1.png"
prompt: |
  Gói tin ICMP Echo Request được gửi từ lệnh ping trên máy A đến máy Google có địa chỉ nguồn và đích là:
options:
  - id: A
    text: "nguồn: 192.168.1.20, đích: 10.0.0.15"
  - id: B
    text: "nguồn: 10.0.0.15, đích: 8.8.8.8"
  - id: C
    text: "nguồn: 192.168.1.20, đích: 8.8.8.8"
  - id: D
    text: "nguồn: 192.168.1.20, đích: 192.168.1.15"
answer:
  - C
explanation: null
---
id: p168-cau-hoi-d-3
label: "Câu hỏi (d)"
source_pages: [168]
topic: "NAT"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-167-cau-hoi-a-1.png"
prompt: |
  Gói tin ICMP Echo Request nhận được trên máy Google trong lệnh ping từ máy A có địa chỉ nguồn và đích là:
options:
  - id: A
    text: "nguồn: 203.162.15.38, đích: 8.8.8.8"
  - id: B
    text: "nguồn: 192.168.1.15, đích: 8.8.8.8"
  - id: C
    text: "nguồn: 192.168.1.20, đích: 8.8.8.8"
  - id: D
    text: "nguồn: 10.0.0.15, đích: 8.8.8.8"
answer:
  - A
explanation: null
---
id: p168-cau-hoi-e-3
label: "Câu hỏi (e)"
source_pages: [168]
topic: "NAT"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-167-cau-hoi-a-1.png"
prompt: |
  Gói tin ICMP Echo Request khi đi ra khỏi R1 trong lệnh ping từ máy A có địa chỉ nguồn và đích là:
options:
  - id: A
    text: "nguồn: 192.168.1.20, đích: 8.8.8.8"
  - id: B
    text: "nguồn: 192.168.1.15, đích: 8.8.8.8"
  - id: C
    text: "nguồn: 203.162.15.38, đích: 8.8.8.8"
  - id: D
    text: "nguồn: 10.0.0.15, đích: 8.8.8.8"
answer:
  - D
explanation: null
---
id: p168-cau-hoi-f-3
label: "Câu hỏi (f)"
source_pages: [168]
topic: "NAT"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-167-cau-hoi-a-1.png"
prompt: |
  Gói tin ICMP Echo Reply gửi từ Google trong lệnh ping từ máy A khi đi đến Internet gateway có địa chỉ nguồn và đích là:
options:
  - id: A
    text: "nguồn: 8.8.8.8, đích: 192.168.1.15"
  - id: B
    text: "nguồn: 8.8.8.8, đích: 192.168.1.20"
  - id: C
    text: "nguồn: 8.8.8.8, đích: 10.0.0.15"
  - id: D
    text: "nguồn: 8.8.8.8, đích: 203.162.15.38"
answer:
  - D
explanation: null
---
id: p168-cau-hoi-g-3
label: "Câu hỏi (g)"
source_pages: [168]
topic: "NAT"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-167-cau-hoi-a-1.png"
prompt: |
  Gói tin ICMP Echo Reply gửi từ Google trong lệnh ping từ máy A khi đi đến máy R1 có địa chỉ nguồn và đích là:
options:
  - id: A
    text: "nguồn: 8.8.8.8, đích: 192.168.1.20"
  - id: B
    text: "nguồn: 8.8.8.8, đích: 203.162.15.38"
  - id: C
    text: "nguồn: 8.8.8.8, đích: 10.0.0.15"
  - id: D
    text: "nguồn: 8.8.8.8, đích: 192.168.1.15"
answer:
  - C
explanation: null
---
id: p168-cau-hoi-h-3
label: "Câu hỏi (h)"
source_pages: [168]
topic: "NAT"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-167-cau-hoi-a-1.png"
prompt: |
  Gói tin ICMP Echo Reply gửi từ Google trong lệnh ping từ máy A khi đi đến máy A có địa chỉ nguồn và đích là:
options:
  - id: A
    text: "nguồn: 8.8.8.8, đích: 203.162.15.38"
  - id: B
    text: "nguồn: 8.8.8.8, đích: 192.168.1.20"
  - id: C
    text: "nguồn: 8.8.8.8, đích: 10.0.0.15"
  - id: D
    text: "nguồn: 8.8.8.8, đích: 192.168.1.15"
answer:
  - B
explanation: null
---
id: p169-true-false-1
label: null
source_pages: [169]
topic: "IP Routing & ICMP Redirect"
type: true_false_group
points: 5
answer_status: confirmed
images:
  - "images/page-169-true-false-1.png"
prompt: |
  Cho sơ đồ kết nối mạng và các hoạt động đánh số từ 1 đến 4 trong hình. Các hoạt động này là kết quả của lệnh:
  
  $ ping 203.162.0.11
  PING 203.162.0.11 56(84) bytes of data.
  From 10.0.0.1: icmp_seq=1 Redirect Host(New nexthop: a.b.c.d)
  64 bytes from 203.162.0.11: icmp_seq=1 ttl=62 time=4.24 ms
  From 10.0.0.1: icmp_seq=1 Redirect Host(New nexthop: a.b.c.d)
  64 bytes from 203.162.0.11: icmp_seq=2 ttl=62 time=5.05 ms
  
  Hãy lựa chọn Đúng/Sai cho các nhận định sau đây.
statements:
  - id: a
    text: "Giá trị của a.b.c.d là 10.0.0.1."
    answer: false
  - id: b
    text: "Gói tin số 1 trong hình vẽ là ICMP Echo Request có địa chỉ nguồn là 10.0.0.100 và đích là 203.162.0.11."
    answer: true
  - id: c
    text: "Gói tin số 4 và gói tin số 1 là giống nhau."
    answer: true
  - id: d
    text: "Gói tin ICMP Echo Reply không được thể hiện trên hình vẽ."
    answer: true
  - id: e
    text: "ICMP Redirect thông báo đang có hiện tượng routing đi vòng. Để loại bỏ tình huống này, cần thêm một gateway nữa vào routing table của máy Host."
    answer: true
explanation: null
---
id: p171-cau-85
label: "Câu 85"
source_pages: [171]
topic: "DNS & Firewall"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Để cấm các máy trạm trong private network sử dụng DNS trên public (như là 8.8.8.8) mà phải dùng DNS server nội bộ thì sử dụng phương pháp nào?
options:
  - id: A
    text: "DHCP thiết lập tự động DNS server"
  - id: B
    text: "Firewall cấm cổng outbound 53 cho vùng các máy trạm"
  - id: C
    text: "Firewall cấm cổng inbound 53 tới vùng các máy trạm"
  - id: D
    text: "Xử lý cấu hình liên quan DNS tại các switch vùng máy trạm"
answer:
  - B
  - D
explanation: null
---
id: p171-cau-86
label: "Câu 86"
source_pages: [171]
topic: "DNS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Kiểu bản ghi nào gắn với chức năng Reverse DNS?
options:
  - id: A
    text: "SRV record"
  - id: B
    text: "SPF record"
  - id: C
    text: "AAAA record"
  - id: D
    text: "PTR record"
  - id: E
    text: "TXT record"
answer:
  - D
explanation: null
---
id: p171-cau-87
label: "Câu 87"
source_pages: [171]
topic: "DNS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Đâu là từ khóa để khai báo domain alias trong dịch vụ DNS?
options:
  - id: A
    text: "NS"
  - id: B
    text: "MX"
  - id: C
    text: "PTR"
  - id: D
    text: "CNAME"
answer:
  - D
explanation: null
---
id: p171-cau-88
label: "Câu 88"
source_pages: [171]
topic: "Email Security"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Một email đính kèm tập tin chứa mã độc được gửi đến cho bạn. Nếu bạn đọc email mà chưa mở tập tin đính kèm thì máy tính của bạn còn an toàn không?
options:
  - id: A
    text: "An toàn"
  - id: B
    text: "Không an toàn"
answer:
  - A
explanation: null
---
id: p171-cau-89
label: "Câu 89"
source_pages: [171]
topic: "DNS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Đâu là bản ghi cần được đăng ký tại TLD name server?
options:
  - id: A
    text: "SRV records"
  - id: B
    text: "A records"
  - id: C
    text: "SOA records"
  - id: D
    text: "NS records"
  - id: E
    text: "CNAME records"
answer:
  - D
explanation: null
---
id: p171-cau-90
label: "Câu 90"
source_pages: [171]
topic: "Email & DNS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Có thể dùng Gmail để gửi và nhận các email khác với domain @gmail.com (ví dụ user@soict.hust.edu.vn). Để làm được điều này, Google Gmail được ủy quyền quản trị domain của người dùng. Đúng hay sai?
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - B
explanation: null
---
id: p171-cau-91
label: "Câu 91"
source_pages: [171, 172]
topic: "Email Protocols"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Chọn các nhận định đúng sau đây về các giao thức email:
options:
  - id: A
    text: "SMTP, POP3, IMAP, MIME là các giao thức liên quan đến dịch vụ email"
  - id: B
    text: "POP3 và IMAP là 2 giao thức liên lạc giữa email client và email server"
  - id: C
    text: "POP3 dùng để gửi email, IMAP dùng để nhận email"
  - id: D
    text: "SMTP dùng để vừa nhận mail và gửi mail giữa các server"
answer:
  - B
  - D
explanation: null
---
id: p172-cau-92
label: "Câu 92"
source_pages: [172]
topic: "DNS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Bản ghi nào trong DNS chứa thông tin ánh xạ từ domain sang địa chỉ IP?
options:
  - id: A
    text: "A record"
  - id: B
    text: "HTTP Redirection record"
  - id: C
    text: "SPF record"
  - id: D
    text: "MX record"
  - id: E
    text: "NS record"
answer:
  - A
explanation: null
---
id: p172-cau-93
label: "Câu 93"
source_pages: [172]
topic: "Email"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Chọn các nhận định đúng sau đây về dịch vụ email?
options:
  - id: A
    text: "Giống như dịch vụ bưu chính, dịch vụ Email được thiết kế để server người gửi chuyển tiếp email qua nhiều server trung gian... cho đến khi đến server người nhận"
  - id: B
    text: "Các máy chủ chuyển tiếp email bằng sử dụng giao thức SMTP"
  - id: C
    text: "Một cách mặc định, máy chủ email chỉ nhận chuyển tiếp email từ các người dùng địa phương, không nhận từ người dùng lạ"
  - id: D
    text: "Giống như trong dịch vụ bưu chính, email không được tự động chuyển ngay đến người nhận mà dừng tại máy chủ email địa phương của người nhận (như là bưu cục địa phương). Người nhận phải chủ động kết nối đến máy chủ email địa phương này để lấy email về đọc"
answer:
  - B
  - D
explanation: null
---
id: p172-cau-94
label: "Câu 94"
source_pages: [172]
topic: "FTP & NAT"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Tại sao user không truy nhập được đến dịch vụ FTP trên Internet thông qua NAT Gateway?
options:
  - id: A
    text: "Do FTP hoạt động theo cơ chế không xác định cổng"
  - id: B
    text: "Do FTP sử dụng 2 cổng riêng rẽ: control và data"
  - id: C
    text: "Do chế độ Active, server chủ động thiết lập kết nối data với client mà client lại nằm trong private network"
  - id: D
    text: "Do chế độ Pasive, client nhận được địa chỉ IP của server thông qua gói tin FTP tầng ứng dụng"
answer:
  - C
  - D
explanation: null
---
id: p172-cau-95
label: "Câu 95"
source_pages: [172]
topic: "DNS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Đâu là thông tin được định nghĩa trong SOA (Start of Authority) để báo cho secondary DNS thời điểm cần kết nối và cập nhật dữ liệu từ primary DNS?
options:
  - id: A
    text: "Expiry"
  - id: B
    text: "Refresh"
  - id: C
    text: "Retry"
  - id: D
    text: "Serial"
answer:
  - B
explanation: null
---
id: p172-cau-96
label: "Câu 96"
source_pages: [172, 173]
topic: "FTP"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong dịch vụ FTP, chế độ Active được áp dụng cho trường hợp client nằm trên Internet public, còn chế độ Pasive được áp dụng cho trường hợp client nằm trong private network. Đúng hay sai?
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - A
explanation: null
---
id: p173-cau-97
label: "Câu 97"
source_pages: [173]
topic: "DNS & Email"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Bản ghi nào trong hệ thống DNS xác định máy chủ dịch vụ Mail?
options:
  - id: A
    text: "NS"
  - id: B
    text: "PTR"
  - id: C
    text: "MX"
  - id: D
    text: "CNAME"
answer:
  - C
explanation: null
---
id: p173-cau-98
label: "Câu 98"
source_pages: [173]
topic: "Email & Firewall"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Biết rằng dịch vụ email hoạt động ở cổng 25. Để chặn sử dụng Gmail, firewall cần chặn cổng 25. Đúng hay sai?
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - B
explanation: null
---
id: p175-cau-99
label: "Câu 99"
source_pages: [175]
topic: "Firewall & DMZ"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-175-cau-99-1.png"
prompt: |
  Một mạng private sử dụng firewall tại Gateway để đảm bảo an toàn như trong hình. Người dùng wifi (vùng blue) mặc dù thuộc mạng private nhưng không tin cậy. Vì vậy chỉ được phép truy nhập đến các server dịch vụ (vùng DMZ), mà không được truy nhập đến vùng local user (vùng green) và Internet (vùng red). Các cấu hình nào sau đây cần được áp dụng?
options:
  - id: A
    text: "blue => red: NAT"
  - id: B
    text: "blue => red: Close"
  - id: C
    text: "blue => green: Close"
  - id: D
    text: "blue => orange: Open"
answer:
  - B
  - C
explanation: null
---
id: p176-cau-100
label: "Câu 100"
source_pages: [176]
topic: "Firewall & DMZ"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-176-cau-100-1.png"
prompt: |
  Một mạng private sử dụng firewall tại Gateway để đảm bảo an toàn như trong hình. Firewall được cấu hình luật chuyển tiếp gói tin từ public Internet (vùng red) đến các server dịch vụ (vùng DMZ): red => orange: Closed. Use port forwarding. Các nhận định nào sau đây là đúng?
options:
  - id: A
    text: "Các truy nhập từ public Internet đến Web server tại DMZ luôn bị cấm"
  - id: B
    text: "DNS server đặt tại DMZ có thể tham gia vào hệ thống DNS toàn cầu để cung cấp địa chỉ IP của các máy thuộc mạng private"
  - id: C
    text: "Email server đặt tại DMZ là hợp lý"
  - id: D
    text: "Người dùng wifi và local luôn truy nhập được đến các server tại DMZ"
answer:
  - B
  - C
explanation: null
---
id: p176-cau-101
label: "Câu 101"
source_pages: [176]
topic: "Firewall"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Loại firewall nào cung cấp khả năng an toàn kém hơn cho private network?
options:
  - id: A
    text: "Application/Proxy Firewall"
  - id: B
    text: "Packet Filtering Firewall"
answer:
  - A
explanation: null
---
id: p176-cau-102
label: "Câu 102"
source_pages: [176]
topic: "Firewall"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Một gateway ở tầng ứng dụng (Application-level gateway) được coi là một proxy firewall. Đúng hay sai?
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - A
explanation: null
---
id: p177-cau-103
label: "Câu 103"
source_pages: [177]
topic: "Firewall"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Một firewall hoạt động ở tầng network còn được gọi là?
options:
  - id: A
    text: "Stateful Filters"
  - id: B
    text: "Packet Filters"
  - id: C
    text: "Personal firewall"
  - id: D
    text: "Area Filters"
answer:
  - B
explanation: null
---
id: p177-cau-104
label: "Câu 104"
source_pages: [177]
topic: "Firewall & DMZ"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-177-cau-104-1.png"
prompt: |
  Một mạng private sử dụng firewall tại Gateway để đảm bảo an toàn như trong hình. Firewall cần được cấu hình cho phép local user (vùng green) gửi và nhận gói tin với các server dịch vụ (vùng DMZ) và trạm Internet (vùng red). Các cấu hình nào sau đây cần được áp dụng?
options:
  - id: A
    text: "red => green: Open"
  - id: B
    text: "green => red: NAT"
  - id: C
    text: "green => orange: Open"
  - id: D
    text: "orange => green: Open"
answer:
  - B
  - C
explanation: null
---
id: p177-cau-105
label: "Câu 105"
source_pages: [177]
topic: "Firewall & DMZ"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  ......... là một vùng trung lập trên hệ thống mạng, nằm giữa vùng tin cậy và vùng không tin cậy. Hãy điền từ thích hợp vào chỗ trống.
options:
  - id: A
    text: "Domain"
  - id: B
    text: "Firewall"
  - id: C
    text: "Gateway"
  - id: D
    text: "DMZ"
answer:
  - D
explanation: null
---
id: p179-1
label: "1"
source_pages: [179]
topic: "IP Multicast"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-179-1-1.png"
prompt: |
  Router phục vụ phiên multicast (192.168.1.120, 226.96.1.1). Hãy chọn những nhận định đúng sau đây:
options:
  - id: A
    text: "router thực hiện nhân bản gói tin multicast từ enp0s10 sang enp0s9 và enp0s3"
  - id: B
    text: "router thực hiện nhân bản gói tin multicast từ enp0s10 sang enp0s9, enp0s3 và enp0s8"
  - id: C
    text: "router thực hiện chuyển tiếp gói tin multicast enp0s9 sang enp0s8"
  - id: D
    text: "router bị cấu hình lỗi, không xử lý được gói tin multicast (192.168.1.120, 226.96.1.1)"
answer:
  - A
  - C
explanation: null
---
id: p179-2
label: "2"
source_pages: [179]
topic: "IP Multicast"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Các router hỗ trợ xử lý gói tin IP multicast như thế nào?
options:
  - id: A
    text: "dựa trên routing table"
  - id: B
    text: "dựa trên multicast routing table"
  - id: C
    text: "địa chỉ nguồn được sử dụng để xác định đường chuyển tiếp gói tin"
  - id: D
    text: "địa chỉ đích được sử dụng để xác định đường chuyển tiếp gói tin"
  - id: E
    text: "địa chỉ nguồn và địa chỉ đích được sử dụng để xác định đường chuyển tiếp gói tin"
answer:
  - B
  - E
explanation: null
---
id: p179-3
label: "3"
source_pages: [179]
topic: "IP Multicast"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Lệnh sau đây trên Windows command lines sẽ cho kết quả gì? “netsh / int ip / show joins”
options:
  - id: A
    text: "hiển thị tất cả các địa chỉ IP multicast của máy tính"
  - id: B
    text: "hiển thị tất cả các địa chỉ IP unicast lớp 224 của máy tính"
  - id: C
    text: "hiển thị tất cả các địa chỉ IP multicast đã liên lạc với máy tính"
  - id: D
    text: "hiển thị thông tin joins trong các địa chỉ IP multicast"
answer:
  - A
explanation: null
---
id: p179-4
label: "4"
source_pages: [179]
topic: "IP Multicast"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trường TTL trong gói tin IP multicast được xử lý thế nào?
options:
  - id: A
    text: "Giống như xử lý TTL trong gói tin IP unicast"
  - id: B
    text: "Mỗi khi gói tin đi qua router, trường TTL được giảm đi 1"
  - id: C
    text: "Khi \"nhân bản\" gói tin IP multicast tại các nhánh cây multicast, router reset TTL về giá trị ban đầu"
  - id: D
    text: "Khi TTL giảm về 0, router gửi ICMP \"TTL time exceeded\" về gốc cây multicast"
answer:
  - A
  - B
  - D
explanation: null
---
id: p179-5
label: "5"
source_pages: [179, 180]
topic: "IP Multicast"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-179-5-1.png"
prompt: |
  Gói tin IP địa chỉ nguồn 192.168.1.120 gửi đến 226.96.1.1 đi vào router tại kết nối mạng enp0s3. Điều gì sẽ xảy ra?
options:
  - id: A
    text: "gói tin multicast được router chuyển tiếp"
  - id: B
    text: "gói tin multicast không được router chuyển tiếp"
answer:
  - B
explanation: null
---
id: p180-6a
label: "Câu a"
source_pages: [180]
topic: "IP Multicast"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-180-6-1.png"
prompt: |
  Sử dụng môi trường thực hành, giả lập cây multicast địa chỉ 226.92.1.1 trong hình. Tại H1 chạy lệnh ping 226.92.1.1. Điều gì xảy ra khi chạy lệnh ping?
options:
  - id: A
    text: "Báo lỗi lệnh ping không nhận địa chỉ multicast"
  - id: B
    text: "Các gói tin ping multicast được gửi đi và nhận về thay cho gói tin ICMP thông thường"
  - id: C
    text: "Gói tin Echo Request được gói trong gói tin IP multicast và chuyển từ H1 đến R1"
  - id: D
    text: "Các gói tin Echo Request được các router nhân bản và chuyển đến H2, H3, H4"
answer:
  - C
  - D
explanation: null
---
id: p180-6b
label: "Câu b"
source_pages: [180]
topic: "IP Multicast"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-180-6-1.png"
prompt: |
  Điều gì xảy ra tại các trạm nhận trong phiên truyền thông khi chạy lệnh ping?
options:
  - id: A
    text: "Nhận được gói tin ping 226.92.1.1 và trả lời bằng một gói tin multicast gửi về trạm truyền"
  - id: B
    text: "Nhận được gói tin ping 226.92.1.1 và trả lời bằng một gói tin multicast gửi về 226.92.1.1"
  - id: C
    text: "Nhận được gói tin ping 226.92.1.1 và trả lời bằng một gói tin IP gửi về H1"
  - id: D
    text: "Các gói tin trả lời được gửi từ H2, H3, H4 về H1 theo kiểu unicast"
answer:
  - C
  - D
explanation: null
---
id: p180-6c
label: "Câu c"
source_pages: [180]
topic: "IP Multicast"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-180-6-1.png"
prompt: |
  Từ trạm H2 chạy lệnh ping đến các trạm khác (H1, H3, H4). Điều gì xảy ra?
options:
  - id: A
    text: "Gói tin ICMP đi theo các nhánh của cây multicast từ H2 để đến các trạm còn lại"
  - id: B
    text: "Chỉ riêng H2 ping về trạm gốc (H1) là hoạt động theo cây multicast. H2 ping đến H2, H4 là nằm ngoài cây multicast"
  - id: C
    text: "Tất cả các gói tin ping gửi đi từ H2 đều nằm ngoài cây multicast"
  - id: D
    text: "Gói tin H2 gửi đến H1 trong lệnh ping và gói tin H2 trả lời H1 trong lệnh ping ở câu (a) luôn được các router chuyển tiếp theo cùng một đường đi"
answer:
  - C
  - D
explanation: null
---
id: p180-7
label: "7"
source_pages: [180, 181]
topic: "IP Multicast"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-180-7-1.png"
prompt: |
  Gói tin IP địa chỉ nguồn 192.168.1.125 gửi đến 226.96.1.1 đi vào router tại kết nối mạng enp0s8. Điều gì sẽ xảy ra?
options:
  - id: A
    text: "gói tin multicast được router chuyển tiếp sang kết nối enp0s3"
  - id: B
    text: "gói tin multicast không được router chuyển tiếp"
answer:
  - B
explanation: null
---
id: p181-8
label: "8"
source_pages: [181]
topic: "IP Multicast"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Phiên đấu giá online được thực hiện bằng giải pháp multicast giữa người điều khiển tại máy A và 3 người tham gia đấu giá tại các máy X,Y,Z. Các gói tin IP nào được gửi và nhận giữa các trạm A, X, Y, Z?
options:
  - id: A
    text: "Gói tin IP có địa chỉ nguồn là A và địa chỉ đích là X,Y,Z"
  - id: B
    text: "Gói tin IP có địa chỉ nguồn là X và địa chỉ đích là A"
  - id: C
    text: "Gói tin IP có địa chỉ nguồn là A và đích là X"
  - id: D
    text: "Gói tin IP có địa chỉ nguồn là A và địa chỉ đích là địa chỉ lớp D"
  - id: E
    text: "Gói tin IP có địa chỉ nguồn là Y và đích là A"
  - id: F
    text: "Gói tin IP có địa chỉ nguồn là Z và đích là X"
answer:
  - B
  - D
  - E
explanation: null
---
id: p181-join-broadcast
label: "9"
source_pages: [181]
topic: "IP Multicast"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Join và Broadcast là hai pha của một phiên truyền thông multicast, hoạt động tương tự hai pha "subscribe" và "publish" trong dịch vụ mailing list. Pha Join cho phép trạm nhận tham gia vào một địa chỉ IP lớp D. Pha Broadcast cho phép trạm truyền phát bản tin IP vào địa chỉ IP lớp D để gửi đến tất cả các trạm nhận. Như vậy, pha Join luôn được thực hiện trước pha Broadcast?
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - B
explanation: null
---
id: p181-9-ospf
label: "9"
source_pages: [181]
topic: "IP Multicast & OSPF"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Một router OSPF kết nối vào mạng backbone của một ISP (nhà cung cấp kết nối Internet). Các địa chỉ multicast nào sau đây được tự động gán cho router này?
options:
  - id: A
    text: "224.0.0.1"
  - id: B
    text: "224.0.0.2"
  - id: C
    text: "224.0.0.3"
  - id: D
    text: "224.0.0.5"
  - id: E
    text: "224.0.0.12"
  - id: F
    text: "224.0.0.13"
  - id: G
    text: "224.0.0.22"
  - id: H
    text: "224.0.0.23"
answer:
  - A
  - B
  - D
  - G
explanation: null
---
id: p181-9-config
label: "9"
source_pages: [181]
topic: "IP Multicast"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Để thực hiện phiên truyền thông multicast, cần cấu hình các địa chỉ IP. Hãy chọn các nhận định đúng sau đây?
options:
  - id: A
    text: "Cần cấu hình địa chỉ IP Multicast thay cho địa chỉ IP unicast thông thường"
  - id: B
    text: "Sử dụng DHCP để nhận các địa chỉ IP ở máy trạm"
  - id: C
    text: "Cấu hình tĩnh các địa chỉ IP vì multicast không làm việc được với địa chỉ IP động"
  - id: D
    text: "Join các kết nối mạng của máy trạm vào địa chỉ nhóm"
answer:
  - B
  - D
explanation: null
---
id: p181-10
label: "10"
source_pages: [181]
topic: "IP Multicast"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Để gán địa chỉ IP multicast cho một trạm, sử dụng các phương pháp gán IP thông thường như là ifconfig, ip addr, dịch vụ DHCP, v.v.. Đúng hay sai?
options:
  - id: A
    text: "Đúng"
  - id: B
    text: "Sai"
answer:
  - B
explanation: null
---
id: p182-11
label: "11"
source_pages: [182]
topic: "IP Multicast"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Gói tin multicast được mô tả như sau. Hãy chọn các câu mô tả đúng.
options:
  - id: A
    text: "Là một gói tin của giao thức IP"
  - id: B
    text: "Là một gói tin của giao thức Multicats"
  - id: C
    text: "Có trường multicast=1 trong gói tin"
  - id: D
    text: "Có địa chỉ nguồn là trạm gửi"
  - id: E
    text: "Có địa chỉ đích là các trạm nhận"
  - id: F
    text: "Có địa chỉ đích là nhóm các trạm nhận"
  - id: G
    text: "Có trường TTL (time to live) để tránh lỗi routing"
  - id: H
    text: "Được xử lý tại các router, dựa trên bảng multicast routing"
answer:
  - A
  - D
  - F
  - G
  - H
explanation: null
---
id: p182-12
label: "12"
source_pages: [182]
topic: "IP Multicast"
type: free_response
points: 1
answer_status: confirmed
images:
  - "images/page-182-12-1.png"
prompt: |
  Trong bảng multicast routing của một router có một lượt chuyển tiếp gói tin như trong hình. Chữ S trong cột Proto thể hiện luật được thiết lập theo cơ chế gì?
  
  (điền tên đáp án vào ô điền)
answer:
  - "STATIC"
accepted_answers:
  - "static"
explanation: |
  P: PRIM; I: IGMP
---
id: p184-1
label: "1"
source_pages: [184]
topic: "IGMP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Hai chế độ nào được IGMP sử dụng để quản lý thành viên của nhóm máy multicast?
options:
  - id: A
    text: "preclude"
  - id: B
    text: "join"
  - id: C
    text: "include"
  - id: D
    text: "rendezvous"
  - id: E
    text: "exclude"
  - id: F
    text: "leave"
answer:
  - C
  - E
explanation: null
---
id: p184-2a
label: "2"
source_pages: [184]
topic: "IGMP"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-184-2-1.png"
prompt: |
  Một hệ thống multicast đang hoạt động theo sơ đồ:
  S ---> ... ---> R1(10.10.1.1) ---> (10.10.1.2)R2 ---> ...
  
  Dòng multicast (S,G) từ nguồn phát S vào group G được gửi đến router R1 là thượng lưu (upstream) trực tiếp đến R2 là hạ lưu (downstream). Kết nối R1 - R2 triển khai bằng đường serial địa chỉ 10.10.1.0/24, với R1 là 10.10.1.1 và R2 là 10.10.1.2. Dùng tcpdump để log các thông điệp IGMP giữa R1 và R2.
  
  Chọn các nhận định đúng sau đây về cây multicast (S, G):
options:
  - id: A
    text: "(S,G) = (192.168.1.120, 226.96.1.1)"
  - id: B
    text: "(S,G) = (192.168.1.121, 226.96.1.1)"
  - id: C
    text: "(S,G) = (192.168.1.120, 224.0.0.22)"
  - id: D
    text: "(S,G) = (192.168.1.121, 224.0.0.22)"
answer:
  - A
  - B
explanation: null
---
id: p184-2b
label: "2"
source_pages: [184]
topic: "IGMP"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-184-2-1.png"
prompt: |
  Chọn các nhận định đúng về cây multicast tại R1 và R2, tại thời điểm sau dòng log #4:
options:
  - id: A
    text: "R1 và R2: đang tham gia vào cây"
  - id: B
    text: "R1 đang tham gia vào cây, R2 không tham gia"
  - id: C
    text: "R2 đang tham gia vào cây, R1 không tham gia"
  - id: D
    text: "R1 và R2 đều không tham gia vào cây"
answer:
  - B
explanation: null
---
id: p184-2c
label: "2"
source_pages: [184, 185]
topic: "IGMP"
type: multiple_choice
points: 1
answer_status: confirmed
images:
  - "images/page-184-2-1.png"
prompt: |
  Tập trung khoảng thời gian từ #11 đến #14, các nhận định nào sau đây đúng về các hoạt động của R2 đã thực hiện:
options:
  - id: A
    text: "R2 muốn tham gia vào cây không xác định nguồn phát"
  - id: B
    text: "R2 kết thúc tham gia vào cây không xác định nguồn phát"
  - id: C
    text: "R2 muốn tham gia vào cây xác định nguồn phát"
  - id: D
    text: "R2 kết thúc tham gia vào cây xác định nguồn phát"
answer:
  - A
  - B
  - C
  - D
explanation: null
---
id: p185-2d
label: "2"
source_pages: [185]
topic: "IGMP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Chọn các nhận định đúng về chế độ làm việc của R1 và R2 sau thời điểm log cuối cùng:
options:
  - id: A
    text: "R1: INCLUDE {1 nguồn phát}"
  - id: B
    text: "R1: INCLUDE {2 nguồn phát}"
  - id: C
    text: "R2: INCLUDE {1 nguồn phát}"
  - id: D
    text: "R2: INCLUDE {2 nguồn phát}"
answer:
  - B
explanation: null
---
id: p185-2e
label: "2"
source_pages: [185]
topic: "IGMP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Hãy chú ý vào các thông điệp IGMP Query, chọn các nhận định đúng về mục đích của các thông điệp này:
options:
  - id: A
    text: "R1 muốn biết R2 có đang tham gia cây multicast hay không?"
  - id: B
    text: "R1 muốn biết những router downstream nào đang tham gia cây multicast"
  - id: C
    text: "R2 muốn đăng ký tham gia cây multicats với upstream là R1"
  - id: D
    text: "R2 muốn thông báo về tình trạng của mình trong cây multicast"
answer:
  - B
explanation: null
---
id: p185-q-1
label: "q"
source_pages: [185]
topic: "IGMP"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-185-q1-1.png"
prompt: |
  Một hệ thống multicast đang hoạt động theo sơ đồ trong hình. Nguồn phát S đang gửi multicast theo địa chỉ nhóm G đến các trạm nhận, trong đó H1 và H2 là 2 trạm nhận có kết nối trực tiếp với router R.
  
  Đâu là hành động đúng để H1 dừng nhận tin multicast đang phát trong nhóm (S,G)?
options:
  - id: A
    text: "H1 --> R: igmp v3 report, 1 group record(s) [gaddr G to_in { }]"
  - id: B
    text: "H1 --> 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr G to_ex {(S,G)}]"
  - id: C
    text: "H1 --> 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr G to_ex { }]"
  - id: D
    text: "H1 --> 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr G to_in {(S,G)}]"
answer:
  - B
explanation: null
---
id: p186-q-2
label: "q"
source_pages: [186]
topic: "IGMP"
type: single_choice
points: 1
answer_status: confirmed
images:
  - "images/page-186-q2-1.png"
prompt: |
  Một hệ thống multicast đang hoạt động theo sơ đồ trong hình. Nguồn phát S đang gửi multicast theo địa chỉ nhóm G đến các trạm nhận, trong đó có H1. Trạm H2 muốn tham gia nhận tin trong phiên multicast này.
  
  Đâu là hành động đúng của H2?
options:
  - id: A
    text: "H2 --> 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr G to_ex {(S,G)}]"
  - id: B
    text: "H2 --> 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr G allow { S }]"
  - id: C
    text: "H2 --> 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr G block { S }]"
  - id: D
    text: "H2 --> R: igmp v3 report, 1 group record(s) [gaddr G allow { S }]"
answer:
  - B
explanation: null
---
id: p186-q-3
label: "q"
source_pages: [186]
topic: "IGMP"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Phát biểu nào sau đây về IGMPv3 là đúng?
options:
  - id: A
    text: "Nó gửi IGMP query có giá trị TTL là 1 đến nhóm các máy trạm hỗ trợ multicast (224.0.0.1)."
  - id: B
    text: "Nó chấp nhận IGMP query theo kiểu nhóm xác định (specific) mà được gửi từ trạm muốn tham gia nhóm multicast lên router thượng lưu."
  - id: C
    text: "Nó cho phép một trạm gửi đến gateway (có vai trò là \"first hop router\") một IGMP report yêu cầu nhận luồng gói tin multicast"
  - id: D
    text: "Nó được sử dụng tại cả trạm làm việc và router, để gửi các yêu cầu tham gia hoặc rời khỏi một nhóm multicast."
answer:
  - C
  - D
explanation: null
---
id: p188-cau-124
label: "Câu 124"
source_pages: [188]
topic: "PIM"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong PIM SSM (Source Specific), các router sử dụng cơ chế Reverse Path để tự động xác định các router upstream và gửi PIM Join (yêu cầu gắn cành) để xây dựng cây multicast. Giả sử hệ thống đang sử dụng một giao thức routing protocol IGP. Việc tối ưu cây multicast như vậy được diễn ra như thế nào?
options:
  - id: A
    text: "Mở rộng OSPF để tối ưu theo trạng thái đường truyền."
  - id: B
    text: "Mở rộng RIP để tối ưu theo đường đi ngắn nhất từ router đến gốc cây multicast."
  - id: C
    text: "Tối ưu đường Reverse Path được thiết lập sẵn trong bảng unicast routing."
  - id: D
    text: "PIM là giao thức không phụ thuộc (IGP Protocol Independent) nên không xử lý tối ưu multicast gì với IGP như RIP hay OSPF."
answer:
  - C
  - D
explanation: null
---
id: p188-cau-125
label: "Câu 125"
source_pages: [188]
topic: "PIM"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Đâu là một đặc điểm của giao thức PIM sparse mode?
options:
  - id: A
    text: "Nó sử dụng một cơ chế \"cắt cành\" (prune) khi tối ưu cây multicast để hủy bỏ các luồng gói tin multicast đến các giao diện kết nối mạng mà không có các trạm nghe vùng hạ lưu."
  - id: B
    text: "Nó cần xác lập trước một điểm Rendez-Vous Point (RP) để đóng vai trò là gốc cây multicast khi nguồn phát chưa xác định."
  - id: C
    text: "Nó xây dựng cây multicast bằng cách phát tràn (flooding) các dòng multicast lên tất cả các giao diện kết nối mạng."
  - id: D
    text: "Nó được sử dụng trong môi trường mạng diện rộng, có mật độ trạm nhận thưa thớt."
  - id: E
    text: "Nó được thiết kế để áp dụng cho các môi trường mạng mà trạm thu xuất hiện trên mạng con trong hệ thống."
answer:
  - B
  - D
explanation: null
---
id: p188-cau-126
label: "Câu 126"
source_pages: [188]
topic: "PIM"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Câu nào dưới đây mô tả đúng một đặc điểm của quá trình định tuyến multicast trên IP?
options:
  - id: A
    text: "PIM hello message dùng để thiết lập quan hệ láng giềng (neighbor) giữa các router PIM."
  - id: B
    text: "Phương pháp tràn (flood) và tỉa cành (prune) của PIM dense mode lặp lại ba phút một lần."
  - id: C
    text: "PIM sparse mode xây dựng cây multicast bằng việc gửi tràn (flooding) các lưu lượng multicast trên mọi giao diện kết nối mạng."
  - id: D
    text: "PIM sparse mode và dense mode đều yêu cầu có Rendez-Vous Point (RP)."
answer:
  - A
  - B
explanation: null
---
id: p188-cau-127
label: "Câu 127"
source_pages: [188]
topic: "PIM"
type: free_response
points: 1
answer_status: confirmed
images: []
prompt: |
  PIM-SM hoạt động dựa trên Rendez-Vous Point (RP). RP có thể được cấu hình tĩnh trên từng router, hoặc được tự động cấu hình với phương pháp Auto-RP của Cisco. Phương pháp này sử dụng một wellknow multicast IP để các router liên lạc với nhau và chia sẻ thông tin RP. Địa chỉ well-know multicast IP đó là gì?
answer:
  - "224.0.1.40"
accepted_answers: []
explanation: null
---
id: p188-cau-128
label: "Câu 128"
source_pages: [188, 189]
topic: "PIM"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Trong khâu đầu tiên khi xây dựng cây multicast, RP đóng vai trò thay cho nguồn phát chưa được xác định. Cú pháp nào được sử dụng để mô tả cây multicast?
options:
  - id: A
    text: "(G,S)"
  - id: B
    text: "(S,G)"
  - id: C
    text: "(*,S)"
  - id: D
    text: "(*,G)"
answer:
  - D
explanation: null
---
id: p189-cau-129
label: "Câu 129"
source_pages: [189]
topic: "PIM"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Đâu là cơ chế chuẩn, không phụ thuộc vào nhà cung cấp thiết bị, để các router trao đổi thông tin về Rendez-Vous Point (RP)?
options:
  - id: A
    text: "RPF"
  - id: B
    text: "Auto-RP"
  - id: C
    text: "BSR"
  - id: D
    text: "Static RP"
answer:
  - C
explanation: null
---
id: p189-cau-130
label: "Câu 130"
source_pages: [189]
topic: "PIM"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Đại học BKHN thực hiện truyền hình trực tuyến các buổi seminar từ hội trường C2 đến toàn bộ các trạm làm việc trong khuôn viên nhà trường. Phương án nào nên được sử dụng?
options:
  - id: A
    text: "Multicast flooding với cây khung."
  - id: B
    text: "PIM dense mode."
  - id: C
    text: "PIM sparse mode."
  - id: D
    text: "PIM nguồn phát xác định (SSM)."
answer:
  - A
  - B
explanation: null
---
id: p189-cau-131
label: "Câu 131"
source_pages: [189]
topic: "PIM"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Để cấu hình PIM-SSM (Source-Specific Multicast) và cho phép người dùng từ các miền khác nhau có thể truy cập vào một phiên truyền thông multicast trực tiếp, người quản trị cần thực hiện những hành động nào sau đây?
options:
  - id: A
    text: "Kích hoạt IGMP trên các kết nối của router."
  - id: B
    text: "Kích hoạt PIM dense mode trên các router."
  - id: C
    text: "Kích hoạt PIM sparse mode trên các router."
  - id: D
    text: "Cấu hình prefix-list cho phép SSM chứa địa chỉ multicast."
  - id: E
    text: "Cấu hình Rendez-Vous Point (RP) cho các router."
answer:
  - A
  - C
  - D
explanation: null
---
id: p191-cau-106
label: "Câu 106"
source_pages: [191]
topic: "QoS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Đâu không phải là một QoS PHB?
options:
  - id: A
    text: "Default Forwarding (DF)"
  - id: B
    text: "Best Effort (BE)"
  - id: C
    text: "Assured Forwarding (AF)"
  - id: D
    text: "Expedited Forwarding (EF)"
  - id: E
    text: "Class Selector (CS)"
answer:
  - B
explanation: null
---
id: p191-cau-107
label: "Câu 107"
source_pages: [191]
topic: "QoS"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Một hộ gia đình sử dụng gói thuê bao đường truyền Internet có tốc độ 10Mbps nhưng bị nghẽn kết nối mạng vào giờ xem phim buổi tối. Nhân viên công ty cung cấp đường truyền Internet tư vấn nâng cấp gói thuê bao lên 20Mpbs (giá cước thuê bao cũng tăng gấp đôi). Những câu nói nào sau đây của người nhân viên kia là đúng?
options:
  - id: A
    text: "Nâng cấp gói thuê bao đảm bảo đường truyền sẽ không bao giờ bị nghẽn mạng nữa."
  - id: B
    text: "Anh chị sử dụng tool đo tốc độ speedtest.vn sẽ thấy tốc độ tăng lên gấp đôi."
  - id: C
    text: "Anh chị xem phim trong mạng Việt Nam đảm bảo lúc nào cũng tốt."
  - id: D
    text: "Anh chị xem phim trên server nằm ngoài mạng Việt Nam thì tốc độ chúng tôi không đảm bảo."
answer:
  - B
  - D
explanation: null
---
id: p191-cau-108
label: "Câu 108"
source_pages: [191]
topic: "QoS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Những bộ chỉ số nào sau đây được áp dụng cho QoS?
options:
  - id: A
    text: "Jitter, Delay, Packet-loss."
  - id: B
    text: "SNR, Delay, WRED."
  - id: C
    text: "Latency, WRED, Attenuation."
  - id: D
    text: "AIS, Latency, NEXT."
answer:
  - A
explanation: null
---
id: p191-cau-109
label: "Câu 109"
source_pages: [191]
topic: "QoS"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  DiffServ triển khai QoS theo các tư tưởng nào (hãy chọn các nhận định đúng)?
options:
  - id: A
    text: "Xử lý độc lập trên từng router (gọi là PHB - Per Hop Behavior)."
  - id: B
    text: "Dựa trên IntServ nhưng bỏ đi per-flow vì nó đòi hỏi xử lý quá nặng đối với các router"
  - id: C
    text: "Sử dụng giao thức RSVP."
  - id: D
    text: "Sử dụng trường ToS để phân loại các gói tin IP."
  - id: E
    text: "Có thể hỗ trợ QoS cho từng ứng dụng trên tầng Application."
  - id: F
    text: "Giữ lại 2 module là Classifier và Scheduler trong IntServ."
answer:
  - A
  - B
  - D
  - F
explanation: null
---
id: p191-cau-110
label: "Câu 110"
source_pages: [191]
topic: "QoS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Đâu là mô hình QoS đang được cài đặt và sử dụng phổ biến nhất?
options:
  - id: A
    text: "IntServ"
  - id: B
    text: "Best effort"
  - id: C
    text: "DiffServ"
  - id: D
    text: "RSVP"
answer:
  - C
explanation: null
---
id: p191-cau-111
label: "Câu 111"
source_pages: [191, 192]
topic: "QoS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Chức năng nào sau đây của module QoS được thực hiện đầu tiên, mỗi khi router nhận được một gói tin từ một kết nối mạng?
options:
  - id: A
    text: "Packet Classification"
  - id: B
    text: "Packet Scheduling"
  - id: C
    text: "Buffer Management"
  - id: D
    text: "Congestion Management"
answer:
  - A
explanation: null
---
id: p192-cau-112
label: "Câu 112"
source_pages: [192]
topic: "QoS"
type: compound
points: 4
answer_status: confirmed
images: []
prompt: |
  Mô hình IntServ yêu cầu mỗi router cần được thiết kế và vận hành dựa trên 4 module. Hãy kể tên các module đó theo mô tả:
parts:
  - id: 1
    prompt: "Module 1: Cho phép router giao tiếp để thiết lập thông số QoS cho từng luồng truyền tin:"
    input: text
    answer:
      - "RSVP"
  - id: 2
    prompt: "Module 2: Cho phép xử lý các gói tin theo các hàng đợi khác nhau:"
    input: text
    answer:
      - "Scheduler"
  - id: 3
    prompt: "Module 3: Cho phép router xác định các gói tin IP để đưa vào các hàng đợi phù hợp:"
    input: text
    answer:
      - "Classifier"
  - id: 4
    prompt: "Module 4: Cho phép quản trị router:"
    input: text
    answer:
      - "admin"
explanation: null
---
id: p192-cau-113
label: "Câu 113"
source_pages: [192]
topic: "QoS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Những yếu tố thông tin nào sau đây KHÔNG được sử dụng cho QoS?
options:
  - id: A
    text: "MPLS EXP bits."
  - id: B
    text: "DSCP bits."
  - id: C
    text: "802.1X"
  - id: D
    text: "802.1P"
answer:
  - C
explanation: null
---
id: p192-cau-114
label: "Câu 114"
source_pages: [192]
topic: "QoS"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Mô hình IntServ hỗ trợ QoS theo từng dòng truyền (per-flow). Các thông số nào trong gói tin IP cho phép xác định dòng truyền này?
options:
  - id: A
    text: "Trường ToS"
  - id: B
    text: "Địa chỉ IP nguồn và IP đích"
  - id: C
    text: "Số hiệu cổng (port) TCP/UDP"
  - id: D
    text: "Trường Protocol"
answer:
  - B
explanation: null
---
id: p192-cau-115
label: "Câu 115"
source_pages: [192]
topic: "QoS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Giao thức nào ở tầng Transport phù hợp với dịch vụ voice?
options:
  - id: A
    text: "UDP"
  - id: B
    text: "XNS"
  - id: C
    text: "HTTP"
  - id: D
    text: "TCP"
answer:
  - A
explanation: null
---
id: p192-cau-116
label: "Câu 116"
source_pages: [192]
topic: "QoS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Mô hình QoS nào sau đây tập trung xử lý vấn đề tài nguyên mạng để cung cấp mức độ đảm bảo QoS cao nhất?
options:
  - id: A
    text: "best-effort"
  - id: B
    text: "IntServ"
  - id: C
    text: "soft QoS"
  - id: D
    text: "DiffServ"
answer:
  - B
explanation: null
---
id: p192-cau-117
label: "Câu 117"
source_pages: [192, 193]
topic: "QoS"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  QoS có thể xử lý vấn đề nào?
options:
  - id: A
    text: "Kết nối không ổn định"
  - id: B
    text: "Thiếu băng thông"
  - id: C
    text: "Cuộc gọi thoại trên mạng IP (VoIP) bị rớt (dropped) khi mạng có nhiều người truy nhập."
  - id: D
    text: "Vùng nhớ đệm (buffer) lưu trữ gói tin được gửi đến tại một kết nối mạng bị tràn."
answer:
  - C
explanation: null
---
id: p193-cau-118
label: "Câu 118"
source_pages: [193]
topic: "QoS"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Các tính chất nào sau đây của một dòng streaming được gọi là QoS?
options:
  - id: A
    text: "Tốc độ trung bình 9.6Mbps"
  - id: B
    text: "Sử dụng UDP thay cho TCP để tăng tốc độ truyền dữ liệu."
  - id: C
    text: "Tỷ lệ mất mát gói tin (drop) là 5%."
  - id: D
    text: "Có thể thay UDP bằng TCP để giảm tỷ lệ mất mát gói tin."
  - id: E
    text: "Độ lệch xử lý giữa các gói tin (jitter) là 2.5ms."
  - id: F
    text: "Số lượng gói tin được truyền là 150 gói tin."
answer:
  - A
  - C
  - E
explanation: null
---
id: p193-cau-119
label: "Câu 119"
source_pages: [193]
topic: "QoS"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Những thông tin nào được sử dụng cho module Classifier trong router?
options:
  - id: A
    text: "Source and Destination Address"
  - id: B
    text: "Source or Destination Port"
  - id: C
    text: "Advertising Router"
  - id: D
    text: "IP TTL"
answer:
  - A
  - B
explanation: null
---
id: p193-cau-120
label: "Câu 120"
source_pages: [193]
topic: "QoS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Khẳng định nào sau đây hàm ý mạng hỗ trợ QoS?
options:
  - id: A
    text: "Hệ thống mạng cần có khả năng mở rộng để đáp ứng nhu cầu của người dùng."
  - id: B
    text: "Dữ liệu gửi qua mạng không bị thay đổi trong quá trình truyền."
  - id: C
    text: "Hệ thống mạng cung cấp được dịch vụ theo các mức độ ổn định cho từng loại lưu lượng khác nhau."
  - id: D
    text: "Dữ liệu truyền qua mạng không bị giám sát bởi một bên thứ ba."
answer:
  - C
explanation: null
---
id: p193-cau-121
label: "Câu 121"
source_pages: [193]
topic: "QoS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Mô hình QoS nào sau đây sử dụng DSCP bits để phân loại các gói tin IP thành 64 nhóm dịch vụ khả thi?
options:
  - id: A
    text: "DiffServ"
  - id: B
    text: "FIFO"
  - id: C
    text: "best-effort"
  - id: D
    text: "IntServ"
answer:
  - A
explanation: null
---
id: p193-cau-122
label: "Câu 122"
source_pages: [193]
topic: "QoS"
type: multiple_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Những yếu tố nào sau đây là các nguyên nhân chính tạo ra các vấn đề QoS?
options:
  - id: A
    text: "Bad hardware"
  - id: B
    text: "Lack of bandwidth"
  - id: C
    text: "Latency and jitter"
  - id: D
    text: "Copper cables"
  - id: E
    text: "Packet loss"
answer:
  - B
  - C
  - E
explanation: null
---
id: p193-cau-123
label: "Câu 123"
source_pages: [193, 194]
topic: "QoS"
type: single_choice
points: 1
answer_status: confirmed
images: []
prompt: |
  Mô hình toán học nào được sử dụng để cài đặt giải pháp điều khiển lưu lượng mạng? (Gợi ý: cũng được cài đặt như một phần của qdisc trong nhân Linux).
options:
  - id: A
    text: "FIFO metering"
  - id: B
    text: "Token bucket"
  - id: C
    text: "Predictor or stacker"
  - id: D
    text: "RED"
answer:
  - B
explanation: null
---
