window.QUIZ_DATA = [
  {
    "id": "p4-1",
    "sourceLabel": null,
    "page": 4,
    "source_pages": [
      4
    ],
    "topic": "Internet backbone & IP",
    "prompt": "Internet được tổ chức và vận hành theo mô hình phân cấp. Nó được thể hiện ở\nquan điểm nào sau đây?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Downlink và Uplink là 2 loại kết nối giữa các công ty hạ tầng đường truyền, được triển khai theo cùng một công nghệ kết nối nhưng cách tính giá thành khác nhau.",
        "correct": false
      },
      {
        "text": "Internet là mạng của các mạng.",
        "correct": false
      },
      {
        "text": "Các công ty hạ tầng kết nối mua lưu lượng kết nối (traffic) từ hạ tầng cấp dưới và bán cho hạ tầng cấp trên.",
        "correct": true
      },
      {
        "text": "Các công ty đường truyền liên kết với nhau theo chiều ngang (peering) để tạo nên một hạ tầng mạng rất lớn, phủ sóng toàn cầu.",
        "correct": false
      }
    ]
  },
  {
    "id": "p4-2",
    "sourceLabel": null,
    "page": 4,
    "source_pages": [
      4
    ],
    "topic": "Internet backbone & IP",
    "prompt": "ISP là nhà cung cấp hạ tầng kết nối backbone cho người sử dụng trong một\nquốc gia. Ở Việt Nam có một số ISP như Viettel, VNPT, FPT, v.v... Các ISP luôn\nhoạt động ở mức 3 trong mô hình phân tầng kết nối hạ tầng Internet. Đúng\nhay sai?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": false
      },
      {
        "text": "Sai",
        "correct": true
      }
    ]
  },
  {
    "id": "p6-c1",
    "sourceLabel": "C1",
    "page": 6,
    "source_pages": [
      6
    ],
    "topic": "Internet backbone & IP",
    "prompt": "Truyền dữ liệu trên tầng IP được thực thi bằng cách chuyển tiếp gói tin IP\ngiữa các router. Mỗi bước chuyển tiếp đó gọi là một bước nhảy. Bước nhảy\nđầu tiên (FHR) và bước nhảy cuối cùng (LHR) của gói tin IP gắn với thiết bị\nInternet Box tại các mạng gia đình. Trong ngôn ngữ chuyên môn mạng máy\ntính (tiếng Anh), bước nhảy này được gọi là gì?",
    "type": "free_response",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "answer": [
      "hop"
    ],
    "accepted_answers": [
      "hop"
    ]
  },
  {
    "id": "p6-c2",
    "sourceLabel": "C2",
    "page": 6,
    "source_pages": [
      6
    ],
    "topic": "Internet backbone & IP",
    "prompt": "Trong mỗi bước nhảy của gói tin IP, 2 router gửi và nhận gói tin IP cho\nnhau thông qua kết nối ở tầng 2 (Data Link). Như vậy, 2 router này luôn phải\nđược kết nối với nhau trực tiếp thông qua một kênh truyền vật lý. Nhận định\nnày đúng hay sai?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": true
      },
      {
        "text": "Sai",
        "correct": false
      }
    ]
  },
  {
    "id": "p6-c3",
    "sourceLabel": "C3",
    "page": 6,
    "source_pages": [
      6,
      7
    ],
    "topic": "Internet backbone & IP",
    "prompt": "Trong quá trình chuyển tiếp gói tin IP tại mỗi router, cần một cơ chế để xác định\nđường đi tiếp theo cho gói tin IP. Hãy lựa chọn các nhận định đúng về cơ chế tìm\nđường này:",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": "Tính chất phân cấp trong cơ cấu các mạng hạ tầng của Internet cho phép tối ưu\nbảng định tuyến. Giống như nhiều xe oto đi từ một tỉnh phía nam đến nhiều địa chỉ\nở các quận/huyện khác nhau trong Hà Nội, thì chỉ cần sử dụng chung một chỉ dẫn\nđường đi đến cửa ngõ phía nam của Hà Nội (sau đó khi vào trong Hà Nội thì sẽ\nđược chỉ dẫn tiếp đến từng quận/huyện).\n",
    "options": [
      {
        "text": "Router chạy một số thuật toán (như là Dijkstra) để xác định bước chuyển tiếp theo mỗi khi nhận được một gói tin IP.",
        "correct": false
      },
      {
        "text": "Bảng định tuyến được sử dụng để tra cứu bước chuyển tiếp theo cho gói tin IP. Như vậy TẤT CẢ các đường đi có thể của gói tin IP trên mạng Internet đều phải được có mặt trong bảng định tuyến của router.",
        "correct": true
      },
      {
        "text": "Việc liệt kế tất cả đường đi có thể trên mạng Internet (đến từng địa chỉ đích) cho từng router khiến router trở nên quá tải trong xử lý, và đây là điểm nghẽn của phương pháp chuyển tiếp gói tin IP hiện tại.",
        "correct": true
      }
    ]
  },
  {
    "id": "p9-c1",
    "sourceLabel": "c1",
    "page": 9,
    "source_pages": [
      9
    ],
    "topic": "Internet backbone & IP",
    "prompt": "Các thông số (tối thiểu) để giả lập một router theo hướng dẫn là gì?",
    "type": "compound",
    "points": 4,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Số core CPU:",
        "input": "text",
        "answer": [
          "1"
        ]
      },
      {
        "prompt": "Số memory (tính theo GB):",
        "input": "text",
        "answer": [
          "1"
        ]
      },
      {
        "prompt": "Kích thước lữu trữ (tính theo GB)",
        "input": "text",
        "answer": [
          "8"
        ]
      },
      {
        "prompt": "Phiên bản hệ điều hành Linux 32 hay 64 bit (chỉ nhập vào con số)?",
        "input": "text",
        "answer": [
          "64"
        ]
      }
    ]
  },
  {
    "id": "p9-c2",
    "sourceLabel": "c2",
    "page": 9,
    "source_pages": [
      9
    ],
    "topic": "Internet backbone & IP",
    "prompt": "Hệ điều hành cài đặt cho router theo hướng dẫn là gì?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Linux 64 bit",
        "correct": false
      },
      {
        "text": "Ubuntu Server 20",
        "correct": true
      },
      {
        "text": "Ubuntu Server 24",
        "correct": false
      },
      {
        "text": "Ubuntu Client",
        "correct": false
      }
    ]
  },
  {
    "id": "p9-c3",
    "sourceLabel": "c3",
    "page": 9,
    "source_pages": [
      9
    ],
    "topic": "Internet backbone & IP",
    "prompt": "Những tool nào cần được cài đặt bổ sung vào hệ điều hành Ubuntu để hỗ trợ máy\nảo làm router?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "SSH Server, dùng để biến router thành một SSH server, cho phép ssh từ máy thật vào máy ảo trong quá trình làm việc.",
        "correct": true
      },
      {
        "text": "ifconfig, dùng để cấu hình mạng",
        "correct": true
      },
      {
        "text": "nano, dùng để soạn thảo các file config (file text)",
        "correct": true
      },
      {
        "text": "frr, là thành phần bổ sung vào hệ điều hành Linux, cung cấp khả năng routing protocol",
        "correct": true
      }
    ]
  },
  {
    "id": "p10-c4",
    "sourceLabel": "c4",
    "page": 10,
    "source_pages": [
      10
    ],
    "topic": "Internet backbone & IP",
    "prompt": "Phương pháp nào dùng để xác định kết nối mạng (Network Interface) trong máy ảo\ntương ứng với kết nối mạng trong router khi dùng lệnh ifconfig?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Dựa vào địa chỉ IP",
        "correct": false
      },
      {
        "text": "Dựa vào thứ tự các kết nối nạng",
        "correct": false
      },
      {
        "text": "Dựa vào tên kết nối mạng",
        "correct": false
      },
      {
        "text": "Dựa vào địa chỉ MAC",
        "correct": true
      }
    ]
  },
  {
    "id": "p10-c5",
    "sourceLabel": "c5",
    "page": 10,
    "source_pages": [
      10,
      11
    ],
    "topic": "Internet backbone & IP",
    "prompt": "Khi lựa chọn kiểu kết nối mạng cho các NIC của máy ảo trong VirtualBox,\nkiểu kết nối nào phù hợp cho mục đích của router sử dụng máy ảo này?",
    "type": "compound",
    "points": 3,
    "image": "data/images/page-10-c5-virtualbox.png",
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Router cần truy nhập ra Internet thông qua kết nối Internet của máy host?",
        "input": "select",
        "answer": [
          "NAT"
        ],
        "options": [
          "NAT",
          "Bridged Adapter",
          "Internal Network",
          "Host-only Adapter",
          "Generic Driver",
          "NAT Network",
          "Cloud Network"
        ],
        "correct": 0
      },
      {
        "prompt": "Router kết nối với một router khác trong môi trường mạng ảo của VirtualBox?",
        "input": "select",
        "answer": [
          "Internal Network"
        ],
        "options": [
          "NAT",
          "Bridged Adapter",
          "Internal Network",
          "Host-only Adapter",
          "Generic Driver",
          "NAT Network",
          "Cloud Network"
        ],
        "correct": 2
      },
      {
        "prompt": "Router kết nối với máy host để có thể chạy ssh từ máy host vào router, phục vụ thiết lập cấu hình cho router?",
        "input": "select",
        "answer": [
          "Host-only Adapter"
        ],
        "options": [
          "NAT",
          "Bridged Adapter",
          "Internal Network",
          "Host-only Adapter",
          "Generic Driver",
          "NAT Network",
          "Cloud Network"
        ],
        "correct": 3
      }
    ]
  },
  {
    "id": "p15-1",
    "sourceLabel": null,
    "page": 15,
    "source_pages": [
      15
    ],
    "topic": "RIP & dynamic routing",
    "prompt": "So sánh giữa giao thức IP với các routing protocol, hãy chọn các nhận định\nđúng sau đây:",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "IP là một routing protocol.",
        "correct": false
      },
      {
        "text": "IP được sử dụng bằng cách tra cứu đường đi trong bảng routing. Routing protocol được sử dụng để tạo nên bảng routing.",
        "correct": true
      },
      {
        "text": "IP được sử dụng khi đường đi đã được xây dựng bằng routing protocol, nên IP còn được gọi là \"routed protocol\"",
        "correct": true
      },
      {
        "text": "Mọi router phải hiểu và trao đổi dữ liệu được với nhau bằng giao thức IP.",
        "correct": true
      },
      {
        "text": "Phần lớn router hiện nay đều có khả năng xử lý một số routing protocol để tự động xây dựng bảng routing.",
        "correct": true
      }
    ]
  },
  {
    "id": "p15-2",
    "sourceLabel": null,
    "page": 15,
    "source_pages": [
      15
    ],
    "topic": "RIP & dynamic routing",
    "prompt": "Router trong trường hợp routing động cần bổ sung thêm gì khi so sánh với\nrouter trong cơ chế routing tĩnh?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Cần thêm tầng mới để xử lý gói tin IP",
        "correct": false
      },
      {
        "text": "Cần thêm tầng mới để xử lý các goi tin routing protocol",
        "correct": true
      },
      {
        "text": "Cần thêm tầng mới để xử lý gói tin TCP",
        "correct": false
      },
      {
        "text": "Không cần bổ sung gì",
        "correct": false
      }
    ]
  },
  {
    "id": "p17-1",
    "sourceLabel": null,
    "page": 17,
    "source_pages": [
      17
    ],
    "topic": "RIP & dynamic routing",
    "prompt": "Hãy lựa chọn các nhận định đúng về giao thức RIP.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Là giao thức cho phép các router tự tìm đường (routing) đi đến các mạng đích mà không cần người quản trị thiết lập bảng routing",
        "correct": true
      },
      {
        "text": "Là một trong các giao thức thuộc loại IGP",
        "correct": true
      },
      {
        "text": "Đường đi được \"tìm\" theo tiêu chí cần ít nhất số lần nhảy qua các router trung gian",
        "correct": true
      },
      {
        "text": "Được các router sử dụng mỗi khi nhận được một gói tin IP để tìm đường cho gói tin IP này",
        "correct": false
      }
    ]
  },
  {
    "id": "p17-2",
    "sourceLabel": null,
    "page": 17,
    "source_pages": [
      17
    ],
    "topic": "RIP & dynamic routing",
    "prompt": "Hoàn thành nhận định về tầng và cổng hoạt động của RIP.",
    "type": "compound",
    "points": 2,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "RIP hoạt động trên tầng",
        "input": "select",
        "answer": [
          "Transport"
        ],
        "options": [
          "Application",
          "Transport",
          "IP"
        ],
        "correct": 1
      },
      {
        "prompt": "tại cổng",
        "input": "select",
        "answer": [
          "520"
        ],
        "options": [
          "500",
          "510",
          "520",
          "530"
        ],
        "correct": 2
      }
    ]
  },
  {
    "id": "p17-3",
    "sourceLabel": null,
    "page": 17,
    "source_pages": [
      17
    ],
    "topic": "RIP & dynamic routing",
    "prompt": "Chọn các ý đúng dưới đây khi tóm lược các hoạt động dựa trên láng giềng\ncủa RIP.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "RIP không hoạt động dựa trên liên lạc giữa các router láng giềng",
        "correct": false
      },
      {
        "text": "RIP hiện nay sử dụng ICMP để phát hiện láng giềng",
        "correct": false
      },
      {
        "text": "224.0.0.9 là địa chỉ (IP multicast) để các router RIP trao đổi thông tin giữa các láng giềng",
        "correct": true
      },
      {
        "text": "RIP không cần quá trình xác định router láng giềng mà đã tham gia vào địa chỉ multicast 224.0.0.9",
        "correct": true
      }
    ]
  },
  {
    "id": "p18-1",
    "sourceLabel": null,
    "page": 18,
    "source_pages": [
      18
    ],
    "topic": "RIP & dynamic routing",
    "prompt": "Hoạt động cơ bản của RIP được tóm tắt qua các nhận định bên dưới. Hãy\nchọn những nhận định đúng.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Dựa trên kết nối láng giềng (là kết nối trực tiếp giữa 2 router) để lan tỏa các dòng trong bảng routing (gọi là RTE - Route Table Entry), dần dần từ một router đến tất cả các router trong hệ thống",
        "correct": true
      },
      {
        "text": "Tư tưởng cơ bản là khi Router nhận RTE chứa một network prefix (địa chỉ mạng) từ một router láng giềng, nó hiểu là router láng giềng này biết đường đi đến network prefix đó nên sẽ đưa vào bảng routing của mình (khi hoạt động, gặp một gói tin IP cần gửi đến network prefix chỉ cần forward gói tin IP về router láng giềng).",
        "correct": true
      },
      {
        "text": "RTE chứa giá trị metric là khoảng cách từ router đến network prefix, nên khi cập nhật sang router láng giềng, metric được tăng lên 1.",
        "correct": true
      },
      {
        "text": "Quá trình loan báo giữa các router với RIP sẽ dừng lại ở một điểm \"hội tụ\", khi mọi RTE đã được loan báo đến tất cả các router trong AS và các router tự xây dựng được cho mình bảng routing phù hợp",
        "correct": true
      }
    ]
  },
  {
    "id": "p20-1",
    "sourceLabel": null,
    "page": 20,
    "source_pages": [
      20
    ],
    "topic": "RIP & dynamic routing",
    "prompt": "Khi R2 loan báo các RTE của mình đến cho láng giềng R4, biết rằng R4 chưa\ncó thông tin gì về các network prefix network #1 và network #2. Hãy lựa\nchọn các giá trị mà R4 sẽ cập nhật vào bảng routing của mình.\n\nRouting table của R2:\n- RTE1: network #1, next hop = R1, metric = 1\n- RTE2: network #2, next hop = direct, metric = 0\n\nRouting table của R4:",
    "type": "compound",
    "points": 4,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "RTE1: network #1, next hop =",
        "input": "select",
        "answer": [
          "R2"
        ],
        "options": [
          "R1",
          "R2",
          "R4"
        ],
        "correct": 1
      },
      {
        "prompt": "RTE1: network #1, metric =",
        "input": "select",
        "answer": [
          "2"
        ],
        "options": [
          "1",
          "2",
          "3"
        ],
        "correct": 1
      },
      {
        "prompt": "RTE2: network #2, next hop =",
        "input": "select",
        "answer": [
          "R2"
        ],
        "options": [
          "R1",
          "R2",
          "R4"
        ],
        "correct": 1
      },
      {
        "prompt": "RTE2: network #2, metric =",
        "input": "select",
        "answer": [
          "1"
        ],
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": "p20-2",
    "sourceLabel": null,
    "page": 20,
    "source_pages": [
      20,
      21
    ],
    "topic": "RIP & dynamic routing",
    "prompt": "Khi R5 loan báo các RTE của mình đến cho láng giềng R6, biết rằng R6 đã\nnhận được các thông tin về network prefix network #1 và network #2 từ R4.\nHãy lựa chọn các giá trị mà R6 sẽ cập nhật vào bảng routing của mình.\n\nRouting table của R5:\n- RTE1: network #1, next hop = R3, metric = 3\n- RTE2: network #2, next hop = R3, metric = 2\n\nRouting table của R6:\n- RTE1: network #1, next hop = R4, metric = 3\n- RTE2: network #2, next hop = R4, metric = 2",
    "type": "compound",
    "points": 4,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "RTE3: network #1, next hop =",
        "input": "select",
        "answer": [
          "R5"
        ],
        "options": [
          "R3",
          "R4",
          "R5",
          "chưa gửi"
        ],
        "correct": 2
      },
      {
        "prompt": "RTE3: network #1, metric =",
        "input": "select",
        "answer": [
          "4"
        ],
        "options": [
          "2",
          "3",
          "4",
          "5",
          "chưa gửi"
        ],
        "correct": 2
      },
      {
        "prompt": "RTE4: network #2, next hop =",
        "input": "select",
        "answer": [
          "R5"
        ],
        "options": [
          "R3",
          "R4",
          "R5",
          "chưa gửi"
        ],
        "correct": 2
      },
      {
        "prompt": "RTE4: network #2, metric =",
        "input": "select",
        "answer": [
          "3"
        ],
        "options": [
          "2",
          "3",
          "4",
          "5",
          "chưa gửi"
        ],
        "correct": 1
      }
    ]
  },
  {
    "id": "p22-1",
    "sourceLabel": null,
    "page": 22,
    "source_pages": [
      22
    ],
    "topic": "RIP & dynamic routing",
    "prompt": "Router Rn nhận được các RTE liên quan đến network perfix network #1 và\nnetwork #1 từ láng giềng và đưa vào bảng routing của mình:\n\nRouting table của Rn:\n- RTE1: network #1, next hop = R6, metric = 4\n- RTE2: network #2, next hop = R6, metric = 3\n\nKhi bảng routing của Rn lần đầu tiên được loan báo đến láng giềng của Rn là\nR6. Điều gì xảy ra?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "R6 nhận được RTE1 và RTE2 từ Rn, cộng 1 vào metric và đưa vào bảng routing của mình",
        "correct": false
      },
      {
        "text": "R6 thấy RTE liên quan đến network #1 và network #2 có metric lớn hơn metric đã có trong bảng routing của mình nên bỏ qua",
        "correct": false
      },
      {
        "text": "R6 nhận RTE từ Rn và tìm đường ngắn nhất đến network #1 và network #2 để cập nhật vào bảng routing",
        "correct": false
      },
      {
        "text": "R6 không nhận được các RTE1 và RTE2 này được gửi từ Rn",
        "correct": true
      }
    ]
  },
  {
    "id": "p22-2",
    "sourceLabel": null,
    "page": 22,
    "source_pages": [
      22,
      23
    ],
    "topic": "RIP & dynamic routing",
    "prompt": "Router Rn nhận được các RTE liên quan đến network perfix network #1 và\nnetwork #1 từ láng giềng và đưa vào bảng routing của mình:\n\nRouting table của Rn:\n- RTE1: network #1, next hop = R7, metric = 7\n- RTE2: network #2, next hop = R7, metric = 8\n\nKhi bảng routing của Rn lần đầu tiên được loan báo đến láng giềng của Rn là\nR6. Điều gì xảy ra?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "R6 nhận RTE từ Rn và tìm đường ngắn nhất đến network #1 và network #2 để cập nhật vào bảng routing",
        "correct": false
      },
      {
        "text": "R6 thấy RTE liên quan đến network #1 và network #2 có metric lớn hơn metric đã có trong bảng routing của mình nên bỏ qua",
        "correct": false
      },
      {
        "text": "R6 không nhận được các RTE1 và RTE2 này được gửi từ Rn",
        "correct": false
      },
      {
        "text": "R6 nhận được RTE1 và RTE2 từ Rn, cộng 1 vào metric và đưa vào bảng routing của mình",
        "correct": true
      }
    ]
  },
  {
    "id": "p23-1",
    "sourceLabel": null,
    "page": 23,
    "source_pages": [
      23
    ],
    "topic": "RIP & dynamic routing",
    "prompt": "Khi kết nối R4-R6 xảy ra sự cố, những cặp router nào xử lý trao đổi thông tin\nroute poisoning?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "R2-R4",
        "correct": true
      },
      {
        "text": "R4-R6",
        "correct": false
      },
      {
        "text": "R6-Rn",
        "correct": true
      },
      {
        "text": "R6-R5",
        "correct": true
      }
    ]
  },
  {
    "id": "p23-2",
    "sourceLabel": null,
    "page": 23,
    "source_pages": [
      23
    ],
    "topic": "RIP & dynamic routing",
    "prompt": "Khi kết nối R3-R5 xảy ra sự cố, R5 xử lý route poisoning và gửi RIP message\nđến R6. RTE nào được R5 gửi đến R6 mà liên quan đến route poisoning?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "network #1, next hop = R3, metric = vô cùng",
        "correct": false
      },
      {
        "text": "network #1, next hop = R4, metric = vô cùng",
        "correct": false
      },
      {
        "text": "network #1, next hop = R5, metric = vô cùng",
        "correct": true
      },
      {
        "text": "network #1, next hop = R6, metric = vô cùng",
        "correct": false
      }
    ]
  },
  {
    "id": "p25-1",
    "sourceLabel": null,
    "page": 25,
    "source_pages": [
      25
    ],
    "topic": "RIP & dynamic routing",
    "prompt": "Các router và trạm làm việc trong video hướng dẫn thực hành sử dụng loại\nmạng gì để giả lập hệ thống mạng trong môi trường ảo?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Internal Network",
        "correct": true
      },
      {
        "text": "Host-only Adapter",
        "correct": false
      },
      {
        "text": "Generic Driver",
        "correct": false
      },
      {
        "text": "NAT",
        "correct": false
      }
    ]
  },
  {
    "id": "p25-2",
    "sourceLabel": null,
    "page": 25,
    "source_pages": [
      25
    ],
    "topic": "RIP & dynamic routing",
    "prompt": "Sau khi cấu hình địa chỉ IP cho các trạm làm việc và các router, nếu ping từ\ntrạm làm việc A đến trạm làm việc X thì nhận được kết quả gì?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": "Router chưa được cấu hình bảng routing nên khi nhận được gói tin ICMP (bọc\ntrong gói tin IP) gửi từ A đến X, nó sẽ không tìm được đường đi đến X. Router\nkhi không tìm được đường đi sẽ hủy gói tin IP hiện tại và gửi về cho máy A một\nthông điệp ICMP có kiểu là \"destination unreachable\".\n",
    "options": [
      {
        "text": "ping hiển thị kết quả destination unreachable",
        "correct": true
      },
      {
        "text": "ping hiển thị kết quả host not found",
        "correct": false
      },
      {
        "text": "ping thành công",
        "correct": false
      },
      {
        "text": "ping bị treo, không nhận được kết quả gì",
        "correct": false
      }
    ]
  },
  {
    "id": "p25-3",
    "sourceLabel": null,
    "page": 25,
    "source_pages": [
      25,
      26
    ],
    "topic": "RIP & dynamic routing",
    "prompt": "Dưới đây là bảng routing được hiển thị trong data-plane (FIB) và\ncontrol-plane (RIB) của một router RIP. Những RTE trong bảng routing mà\nđược router tự động xây dựng và cập nhật theo giao thức RIP có gì khác so\nvới các RTE được cấu hình thủ công?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-26-p25-3-1.png",
    "explanation": null,
    "options": [
      {
        "text": "Bảng routing ở data-plane không có gì phân biệt giữa 2 loại RTE",
        "correct": true
      },
      {
        "text": "Bảng routing ở data-plane phân biệt giữa 2 loại RTE bằng giá trị cột metric",
        "correct": false
      },
      {
        "text": "Bảng routing ở control-plane phân biệt giữa 2 loại RTE bằng ký tự đầu tiên của RTE: R - RIP, S - static",
        "correct": true
      },
      {
        "text": "Bảng routing ở control-plane phân biệt giữa 2 loại RTE bằng cột next hop",
        "correct": false
      }
    ]
  },
  {
    "id": "p26-1",
    "sourceLabel": null,
    "page": 26,
    "source_pages": [
      26,
      27
    ],
    "topic": "RIP & dynamic routing",
    "prompt": "Khả năng tự động đáp ứng với sự thay đổi về hình trạng mạng của giao thức\nRIP là kết quả của chức năng RIP nào sau đây?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Router RIP nhận được RTE có metric nhỏ hơn sẽ lựa chọn \"tuyến đường\" này để đưa vào bảng routing.",
        "correct": true
      },
      {
        "text": "Router RIP lan tỏa định kỳ các gói tin RIP đến láng giềng",
        "correct": false
      },
      {
        "text": "Router RIP lan tỏa các RTE và +1 vào metric.",
        "correct": false
      },
      {
        "text": "Không đáp ứng hoàn toàn tự động, admin phải khởi động lại router để cập nhật hình trạng mới của hệ thống mạng",
        "correct": false
      }
    ]
  },
  {
    "id": "p31-1",
    "sourceLabel": null,
    "page": 31,
    "source_pages": [
      31
    ],
    "topic": "OSPF",
    "prompt": "Hãy lựa chọn các nhận định đúng về OSPF.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "OSPF hoạt động dựa trên một đồ thị được mô hình hóa từ hệ thống mạng, trong đó các nút đồ thị là các router, các cạnh đồ thị thể hiện kết nối giữa các router và giá (cost) của cạnh cho biết trạng thái đường truyền giữa các router.",
        "correct": true
      },
      {
        "text": "Đồ thị mô hình hóa được các router OSPF tự động xây dựng và lưu trữ trên tất cả các router OSPF trong hệ thống.",
        "correct": true
      },
      {
        "text": "Việc tìm đường từ một router đến một network trở thành tìm đường đi tối ưu (có tổng cost nhỏ nhất) từ nút đại diện cho router trong đồ thị đến một nút lá đại diện cho network trong đồ thị.",
        "correct": true
      },
      {
        "text": "Thuật toán Dijistra được chạy trên từng router, cho từng network prefix để xây dựng bảng routing.",
        "correct": true
      }
    ]
  },
  {
    "id": "p33-1",
    "sourceLabel": null,
    "page": 33,
    "source_pages": [
      33
    ],
    "topic": "OSPF",
    "prompt": "Hãy lựa chọn khái niệm thích hợp để điền vào chỗ trống dựa theo mô tả.",
    "type": "compound",
    "points": 3,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "... là trạng thái kết nối mạng của một router OSPF. Trạng thái này nói lên tình trạng (tốc độ) kết nối của router vào kênh truyền vật lý và thay đổi theo thời gian. Tình trạng kết nối này cũng thay đổi theo lượng dữ liệu đang được truyền trên kênh truyền (gây ùn tắc hay không).",
        "input": "select",
        "answer": [
          "Link state"
        ],
        "options": [
          "Link state",
          "Link state database",
          "Link state advertisement",
          "chưa gửi"
        ],
        "correct": 0
      },
      {
        "prompt": "... là dữ liệu trạng thái kết nối của tất cả các router OSPF trong hệ thống. Dữ liệu này được lưu trữ (nhân bản) trên tất cả các router OSPF, đảm bảo mỗi router đều lưu trữ phiên bản cập nhất mới nhất của đồ thị mô hình hóa hệ thống mạng.",
        "input": "select",
        "answer": [
          "Link state database"
        ],
        "options": [
          "Link state",
          "Link state database",
          "Link state advertisement",
          "chưa gửi"
        ],
        "correct": 1
      },
      {
        "prompt": "... là thông tin trạng thái kết nối mạng của một router OSPF đang được lan truyền trên hệ thống. Thông tin này khi lan truyền đến từng router sẽ được lưu trữ lại để phục vụ quá trình tính toán đường đi tối ưu.",
        "input": "select",
        "answer": [
          "Link state advertisement"
        ],
        "options": [
          "Link state",
          "Link state database",
          "Link state advertisement",
          "chưa gửi"
        ],
        "correct": 2
      }
    ]
  },
  {
    "id": "p33-2",
    "sourceLabel": null,
    "page": 33,
    "source_pages": [
      33,
      34
    ],
    "topic": "OSPF",
    "prompt": "Khi một router OSPF nhận được một bản ghi LSA, nó sẽ làm gì?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Kiểm tra phiên bản (version) của LSA này có mới hơn phiên bản LSA đang lưu trữ trong Link state database của mình hay không. Nếu lớn hơn thì mới lưu lại và chuyển tiếp đến router láng giềng.",
        "correct": true
      },
      {
        "text": "Không làm gì, chuyển tiếp bản ghi LSA này đến router láng giềng.",
        "correct": false
      },
      {
        "text": "Chạy thuật toán Dijistra để tính toán đường đi tối ưu mới.",
        "correct": false
      },
      {
        "text": "Lưu trữ ngay vào Link state database của mình.",
        "correct": false
      }
    ]
  },
  {
    "id": "p36-cau-4",
    "sourceLabel": "Câu 4",
    "page": 36,
    "source_pages": [
      36
    ],
    "topic": "OSPF",
    "prompt": "Hãy lựa chọn các trường thích hợp của gói tin OSPF LSA để điền vào chỗ trống dựa theo thông tin mô tả.",
    "type": "compound",
    "points": 3,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "... xác định tuổi của LSA (tính bằng giây), được thiết lập bằng 0 mỗi khi sinh ra và được tăng lên theo thời gian. Mỗi router cần duy trì một bộ đếm thời gian để tự động tăng giá trị tuổi của các LSA đang lưu trữ trong LS Database lên 1 sau mỗi giây. Khi đạt giá trị tối đa (MaxAge - có giá trị bằng 3600), LSA sẽ bị xóa khỏi LS Database tại các router OSPF.",
        "input": "select",
        "answer": [
          "LS age"
        ],
        "options": [
          "LS age",
          "LS Sequence number",
          "Adv router"
        ],
        "correct": 0
      },
      {
        "prompt": "... xác định phiên bản của LSA. Khi LSA mới sinh ra, trường này có giá trị khởi điểm (InitialSequenceNumber) là 0x80000001. Mỗi lần router xác định trạng thái của link state thay đổi, nó cập nhật trạng thái mới cho LSA và tăng trường này thêm 1 rồi lan tỏa LSA. Các router dựa vào trường này để biết giá trị trạng thái LSA có mới hơn so với LSA đang được lưu trữ trong LS Database của mình hay không.",
        "input": "select",
        "answer": [
          "LS Sequence number"
        ],
        "options": [
          "LS age",
          "LS Sequence number",
          "Adv router"
        ],
        "correct": 1
      },
      {
        "prompt": "... xác định router đang chịu trách nhiệm giám sát LSA này. Cùng với LS Type và Link State ID, bộ ba (LS Type, Link State ID, Advertising Router) xác định duy nhất một LSA trong hệ thống. Các router sử dụng bộ 3 này để quản lý các LSA trong LS Database của mình.",
        "input": "select",
        "answer": [
          "Adv router"
        ],
        "options": [
          "LS age",
          "LS Sequence number",
          "Adv router"
        ],
        "correct": 2
      }
    ]
  },
  {
    "id": "p37-1",
    "sourceLabel": null,
    "page": 37,
    "source_pages": [
      37
    ],
    "topic": "OSPF",
    "prompt": "Có 2 router R1 và R2 kết nối trực tiếp với nhau để cung cấp đường truyền kết nối 2 mạng LAN #1 và LAN #2 như trong hình vẽ sau:\n\n    LAN #1               LAN #2\n       |                    |\n       R1-------------------R2\n\nHệ thống có bao nhiêu link state và được lan tỏa bằng bao nhiêu Router LSA?",
    "type": "single",
    "points": 1,
    "image": "data/images/page-37-network-diagram.png",
    "explanation": null,
    "options": [
      {
        "text": "Có 2 link state và lan tỏa bằng 2 Router LSA.",
        "correct": false
      },
      {
        "text": "Có 2 link state và lan tỏa bằng 4 Router LSA.",
        "correct": false
      },
      {
        "text": "Có 4 link state và lan tỏa bằng 2 Router LSA.",
        "correct": true
      },
      {
        "text": "Có 4 link state và lan tỏa bằng 4 Router LSA.",
        "correct": false
      }
    ]
  },
  {
    "id": "p37-cau-6",
    "sourceLabel": "Câu 6",
    "page": 37,
    "source_pages": [
      37
    ],
    "topic": "OSPF",
    "prompt": "Có 2 router R1 và R2 kết nối trực tiếp với nhau để cung cấp đường truyền kết nối 2 mạng LAN #1 và LAN #2 như trong hình vẽ sau:\n\n    LAN #1               LAN #2\n       |                    |\n       R1-------------------R2\n\nCó bao nhiêu LSA được lan tỏa trong hệ thống?",
    "type": "single",
    "points": 1,
    "image": "data/images/page-37-network-diagram.png",
    "explanation": null,
    "options": [
      {
        "text": "Có 2 router LSA và không có network LSA nào (vì network LSA chỉ dùng cho mạng transit khi có nhiều router cùng kết nối).",
        "correct": false
      },
      {
        "text": "Có 2 router LSA và 1 network LSA (network nối 2 router được coi là 1 mạng transit đặc biệt).",
        "correct": true
      },
      {
        "text": "Có 2 router LSA và 2 network LSA (mỗi router cùng lan tỏa network LSA để cung cấp thông tin trạng thái kết nối giữa 2 router).",
        "correct": false
      },
      {
        "text": "Có 2 router LSA và 4 network LSA (router có 2 kết nối mạng nên mối router lan tỏa 2 network LSA).",
        "correct": false
      }
    ]
  },
  {
    "id": "p40-1",
    "sourceLabel": null,
    "page": 40,
    "source_pages": [
      40
    ],
    "topic": "OSPF",
    "prompt": "Khi bật IGP duy nhất là OSPF cho router, chạy lệnh kiểm tra trạng thái `sudo service frr status` sẽ thấy các tiến trình (service) nào đang chạy để hỗ trợ OSPF?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "watchfrr",
        "correct": true
      },
      {
        "text": "rip",
        "correct": false
      },
      {
        "text": "zebra",
        "correct": true
      },
      {
        "text": "ospf",
        "correct": false
      },
      {
        "text": "ospfd",
        "correct": true
      },
      {
        "text": "staticd",
        "correct": true
      }
    ]
  },
  {
    "id": "p40-2",
    "sourceLabel": null,
    "page": 40,
    "source_pages": [
      40,
      41
    ],
    "topic": "OSPF",
    "prompt": "Điền các giá trị còn thiếu trong bản ghi gói tin OSPF Hello sau.\n\n03:45:15.419629 IP (tos 0xc0, ttl 1, id 27223, offset 0, flags [none], proto OSPF (89), length 68)\n    192.168.1.2 > [1] : OSPFv2, Hello, length 48\n        Router-ID 2.2.2.2, Area 0.0.0.1, Authentication Type: none (0)\n        Options [External]\n          Hello Timer 10s, Dead Timer 40s, Mask 255.255.255.0, Priority 1\n          Designated Router 192.168.1.1, Backup Designated Router 192.168.1.2\n          Neighbor List: [2]\n\n03:45:18.057860 IP (tos 0xc0, ttl 1, id 27834, offset 0, flags [none], proto OSPF (89), length 68)\n    [3] > [4] : OSPFv2, Hello, length 48\n        Router-ID 1.1.1.1, Area 0.0.0.1, Authentication Type: none (0)\n        Options [External]\n          Hello Timer 10s, Dead Timer 40s, Mask 255.255.255.0, Priority 1\n          Designated Router 192.168.1.1, Backup Designated Router 192.168.1.2\n          Neighbor List: [5]",
    "type": "compound",
    "points": 5,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Địa chỉ đích của gói OSPF Hello thứ nhất.",
        "input": "select",
        "answer": [
          "224.0.0.5"
        ],
        "options": [
          "192.168.1.2",
          "224.0.0.5",
          "192.168.1.0",
          "192.168.1.255"
        ],
        "correct": 1
      },
      {
        "prompt": "Neighbor List của gói OSPF Hello thứ nhất.",
        "input": "select",
        "answer": [
          "1.1.1.1"
        ],
        "options": [
          "192.168.1.1",
          "192.168.1.2",
          "1.1.1.1",
          "2.2.2.2"
        ],
        "correct": 2
      },
      {
        "prompt": "Địa chỉ nguồn của gói OSPF Hello thứ hai.",
        "input": "select",
        "answer": [
          "192.168.1.1"
        ],
        "options": [
          "192.168.1.0",
          "192.168.1.1",
          "192.168.1.2",
          "192.168.1.3"
        ],
        "correct": 1
      },
      {
        "prompt": "Địa chỉ đích của gói OSPF Hello thứ hai.",
        "input": "select",
        "answer": [
          "224.0.0.5"
        ],
        "options": [
          "255.255.255.255",
          "224.0.0.5",
          "192.168.1.0",
          "192.168.1.1"
        ],
        "correct": 1
      },
      {
        "prompt": "Neighbor List của gói OSPF Hello thứ hai.",
        "input": "select",
        "answer": [
          "2.2.2.2"
        ],
        "options": [
          "192.168.1.1",
          "192.168.1.2",
          "1.1.1.1",
          "2.2.2.2"
        ],
        "correct": 3
      }
    ]
  },
  {
    "id": "p41-1",
    "sourceLabel": null,
    "page": 41,
    "source_pages": [
      41
    ],
    "topic": "OSPF",
    "prompt": "Để lan tỏa một mạng nghiệp vụ (business network) vào trong hệ thống OSPF (giúp cho các router OSPF biết được sự tồn tại của mạng nghiệp vụ này và xây dựng đường đi đến nó), thì cú pháp cấu hình OSPF là gì? Giả sử mạng nghiệp vụ có địa chỉ IP là 192.168.1.0/24.",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "network 192.168.1.0/24",
        "correct": false
      },
      {
        "text": "export 192.168.1.0/24",
        "correct": false
      },
      {
        "text": "network 192.168.1.0/24 area 0",
        "correct": true
      },
      {
        "text": "distribute 192.168.1.0/24",
        "correct": false
      }
    ]
  },
  {
    "id": "p42-1",
    "sourceLabel": null,
    "page": 42,
    "source_pages": [
      42
    ],
    "topic": "OSPF",
    "prompt": "Cấu hình sau đây cho phép thiết lập thông tin gì?\n\n```\ninterface enp0s3\n  bandwidth 100\nexit\n```",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Thiết lập băng thông kết nối mạng enp0s3 của router OSPF.",
        "correct": true
      },
      {
        "text": "Thiết lập băng thông tất cả các kết nối mạng của router.",
        "correct": false
      },
      {
        "text": "Thiết lập metric dựa trên băng thông của router.",
        "correct": false
      },
      {
        "text": "Thiết lập băng thông kết nối mạng enp0s3 của router RIP.",
        "correct": false
      }
    ]
  },
  {
    "id": "p46-1",
    "sourceLabel": null,
    "page": 46,
    "source_pages": [
      46
    ],
    "topic": "OSPF",
    "prompt": "Cơ chế đa vùng (multi area) trong hệ thống OSPF có thể được tóm lược qua các nhận định nào dưới đây?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Khi trạng thái một kết nối mạng bị thay đổi, LSA được lan tỏa và cập nhật đến LS Database của tất cả các router. Cần chạy thuật toán Dijistra trên mỗi router cho tất cả các mạng đích trong hệ thống để cập nhật đường định tuyến mới. Cơ chế này của OSPF khiến các router quá tải và không khả thi với mạng lớn, có số router nhiều.",
        "correct": true
      },
      {
        "text": "Nếu chia hệ thống mạng thành các vùng, những vùng xa nhau có thể không cần \"vẽ lại đồ thị\" và cập nhật đường đi khi có thay đổi về trạng thái mạng, bởi vì đường đi giữa các vùng này có thể luôn cố định.",
        "correct": true
      },
      {
        "text": "Router đặc biệt nằm ở rìa của một vùng (gọi là ABR) có vai trò tương tự như Gateway khi nối một mạng riêng với mạng Internet. ABR chịu trách nhiệm chuyển tiếp tất cả các gói tin IP qua lại giữa nội vùng và ngoại vùng. Điều này cho phép ngoại vùng không cần phải biết nội vùng có cấu trúc mạng hoặc trạng thái các đường truyền thay thế nào.",
        "correct": true
      },
      {
        "text": "Cần qui định phương pháp chia vùng để router tự động xác định ai là ABR cũng như hạn chế lan truyền các LSA giữa các vùng một cách không cần thiết. Giải pháp OSPF multi area yêu cầu chia vùng theo một backbone (vùng trung tâm) và các vùng nghiệp vụ phải kết nối vào vùng backbone này.",
        "correct": true
      }
    ]
  },
  {
    "id": "p46-2",
    "sourceLabel": null,
    "page": 46,
    "source_pages": [
      46,
      47
    ],
    "topic": "OSPF",
    "prompt": "Điền các giá trị còn thiếu trong bản ghi gói tin OSPF Hello sau.\n\n03:45:15.419629 IP (tos 0xc0, ttl 1, id 27223, offset 0, flags [none], proto OSPF (89), length 68)\n    192.168.1.2 > [1] : OSPFv2, Hello, length 48\n        Router-ID 2.2.2.2, Area 0.0.0.1, Authentication Type: none (0)\n        Options [External]\n          Hello Timer 10s, Dead Timer 40s, Mask 255.255.255.0, Priority 1\n          Designated Router 192.168.1.1, Backup Designated Router 192.168.1.2\n          Neighbor List: [2]\n\n03:45:18.057860 IP (tos 0xc0, ttl 1, id 27834, offset 0, flags [none], proto OSPF (89), length 68)\n    [3] > [4] : OSPFv2, Hello, length 48\n        Router-ID 1.1.1.1, Area 0.0.0.1, Authentication Type: none (0)\n        Options [External]\n          Hello Timer 10s, Dead Timer 40s, Mask 255.255.255.0, Priority 1\n          Designated Router 192.168.1.1, Backup Designated Router 192.168.1.2\n          Neighbor List: [5]",
    "type": "compound",
    "points": 5,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Địa chỉ đích của gói OSPF Hello thứ nhất.",
        "input": "select",
        "answer": [
          "224.0.0.5"
        ],
        "options": [
          "192.168.1.2",
          "224.0.0.5",
          "192.168.1.0",
          "192.168.1.255"
        ],
        "correct": 1
      },
      {
        "prompt": "Neighbor List của gói OSPF Hello thứ nhất.",
        "input": "select",
        "answer": [
          "1.1.1.1"
        ],
        "options": [
          "192.168.1.1",
          "192.168.1.2",
          "1.1.1.1",
          "2.2.2.2"
        ],
        "correct": 2
      },
      {
        "prompt": "Địa chỉ nguồn của gói OSPF Hello thứ hai.",
        "input": "select",
        "answer": [
          "192.168.1.1"
        ],
        "options": [
          "192.168.1.0",
          "192.168.1.1",
          "192.168.1.2",
          "192.168.1.3"
        ],
        "correct": 1
      },
      {
        "prompt": "Địa chỉ đích của gói OSPF Hello thứ hai.",
        "input": "select",
        "answer": [
          "224.0.0.5"
        ],
        "options": [
          "255.255.255.255",
          "224.0.0.5",
          "192.168.1.0",
          "192.168.1.1"
        ],
        "correct": 1
      },
      {
        "prompt": "Neighbor List của gói OSPF Hello thứ hai.",
        "input": "select",
        "answer": [
          "2.2.2.2"
        ],
        "options": [
          "192.168.1.1",
          "192.168.1.2",
          "1.1.1.1",
          "2.2.2.2"
        ],
        "correct": 3
      }
    ]
  },
  {
    "id": "p47-1",
    "sourceLabel": null,
    "page": 47,
    "source_pages": [
      47,
      48
    ],
    "topic": "OSPF",
    "prompt": "Lựa chọn các nhận định đúng về Summary LSA.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Do các ABR tạo ra và lan truyền vào vùng ngoài, khi ABR nhận được Router LSA hoặc Network LSA ở vùng trong.",
        "correct": true
      },
      {
        "text": "Số lượng Summary LSA được ABR tạo ra bằng với số network prefix ở vùng trong. Một cách cụ thể hơn, khi ABR nhận được một Router LSA hoặc Network LSA ở vùng trong, nó phải chạy thuật toán SPF (Dijistra) để tính toán cost đến tất cả các network prefix trong vùng trong, và nếu có thay đổi về cost đến một network prefix nào đó, ABR lan tỏa ra vùng ngoài thông tin network prefix này bằng một Summary LSA cùng với giá trị cost mới (được đưa vào trường metric). Nếu Router LSA hoặc Network LSA làm thay đổi cost đi từ ABR đến tất cả các network trong nội vùng, thì ABR lan tỏa Summary LSA cho tất cả các network prefix của nội vùng.",
        "correct": true
      },
      {
        "text": "Các router ở vùng ngoài nhận được Summary LSA sẽ không cần \"vẽ lại\" đồ thị mạng cũng như chạy lại thuật toán SPF.",
        "correct": true
      },
      {
        "text": "Đường đi từ một router vùng ngoài đến các network prefix ở vùng trong vẫn phải đi qua ABR, nhưng được cập nhật với giá trị cost mới (lấy từ metric trong Summary LSA).",
        "correct": true
      }
    ]
  },
  {
    "id": "p48-1",
    "sourceLabel": null,
    "page": 48,
    "source_pages": [
      48,
      49
    ],
    "topic": "OSPF",
    "prompt": "Trong video bài giảng, giả sử Router R thuộc Area 0 đang duy trì bảng routing chứa đường đi đến network N đâu đó trong Area 1.\n\nHiện tại hệ thống các router OSPF đang vận hành với đường đi tối ưu từ R đến N là qua ABR R1 với tổng cost 150.\n\nArea 1 có thay đổi trạng thái mạng ở network #1 làm kích hoạt summary-LSA từ 2 ABR lan truyền sang Area 0. R nhận được các summary-LSA này với thông số lần lượt là R1:(prefix_N, sum_N = 55) và R2:(prefix_N, sum_N = 65). Biết rằng Area 0 không có thay đổi trạng thái, và cost đường đi từ R đến các ABR R1 và R2 vẫn duy trì lần lượt là 100 và 80. Hãy xác định đường đi tối ưu từ R đến N theo trạng thái mới của hệ thống mạng và tính toán giá trị cost của đường đi này.",
    "type": "free_response",
    "points": 1,
    "image": null,
    "explanation": "Khi có Summary-LSA lan tỏa từ các ABR đến R, R tính lại các đường đi đến N:\n- Nếu đi qua R1: Cost (R-N) = Cost (R-R1) + Cost (R1-N) = 100 + 55 = 155\n- Nếu đi qua R2: Cost (R-N) = Cost (R-R2) + Cost (R2-N) = 80 + 65 = 145\n- Không còn đường đi nào khác ngoài 2 đường đi này.\n\nNhư vậy, đường đi tối ưu mới là min(Cost(R-N)). Là đường đi qua R2 và có cost 145.\n",
    "options": [

    ],
    "answer": [
      "145"
    ],
    "accepted_answers": [
      "qua R2, cost 145",
      "R2, 145"
    ]
  },
  {
    "id": "p51-1",
    "sourceLabel": null,
    "page": 51,
    "source_pages": [
      51
    ],
    "topic": "OSPF",
    "prompt": "Hãy lựa chọn các nhận định đúng của tính năng kết nối với hệ thống ngoài thông qua External-LSA.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "External-LSA được các router liên vùng ABR kích hoạt và lan tỏa vào trong vùng.",
        "correct": false
      },
      {
        "text": "Mỗi network prefix ở hệ thống ngoài được loan báo bằng một External-LSA vào trong hệ thống OSPF.",
        "correct": true
      },
      {
        "text": "Khi nhận được External-LSA chứa một network prefix ở hệ thống ngoài, các router OSPF đưa network prefix vào bảng routing với next hop là router khởi phát LSA (Advertising router).",
        "correct": false
      },
      {
        "text": "Cú pháp redistribute dùng để khai báo tự động cập nhật thông tin định tuyến của một hệ thống ngoài vào OSPF.",
        "correct": true
      }
    ]
  },
  {
    "id": "p51-2",
    "sourceLabel": null,
    "page": 51,
    "source_pages": [
      51,
      52
    ],
    "topic": "OSPF",
    "prompt": "Dựa trên sơ đồ và giải thích sau, hãy lựa chọn và điền các thông tin thích hợp vào các chỗ trống.\n\n          10.1.0.2/24       10.2.0.2/24\nR1 ---------------- R2 -------------- R3 ------- [External AS: 192.168.56.0/24]\n  10.1.0.1/24        10.2.0.1/24       10.3.0.1/24\n\nGiải thích:\n- Router R1 và R2 kết nối với nhau lần lượt có địa chỉ IP 10.1.0.1/24 và 10.1.0.2/24.\n- Router R2 và R3 kết nối với nhau lần lượt có địa chỉ IP 10.2.0.1/24 và 10.2.0.2/24.\n- Router R3 kết nối với hệ thống ngoài theo địa chỉ IP 10.3.0.1/24.\n- Hệ thống ngoài có một mạng địa chỉ 192.168.56.0/24.",
    "type": "compound",
    "points": 4,
    "image": "data/images/page-51-external-lsa-diagram.png",
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Router R3 kích hoạt External-LSA với network prefix nào?",
        "input": "select",
        "answer": [
          "192.168.56.0/24"
        ],
        "options": [
          "0.0.0.0/0",
          "10.3.0.1/24",
          "10.3.0.0/24",
          "192.168.56.0/24"
        ],
        "correct": 3
      },
      {
        "prompt": "Router R3 kích hoạt External-LSA với địa chỉ Advertising Router nào?",
        "input": "select",
        "answer": [
          "10.2.0.2/24"
        ],
        "options": [
          "10.2.0.2/24",
          "10.3.0.1/24",
          "10.3.0.0/24",
          "192.168.56.0/24"
        ],
        "correct": 0
      },
      {
        "prompt": "Router R1 nhận được External-LSA lan truyền qua R2 với Advertising Router nào?",
        "input": "select",
        "answer": [
          "10.2.0.2/24"
        ],
        "options": [
          "10.1.0.2/24",
          "10.2.0.1/24",
          "10.2.0.2/24",
          "10.3.0.1/24"
        ],
        "correct": 2
      },
      {
        "prompt": "Router R1 cập nhật thông tin định tuyến đến network prefix từ External-LSA và next hop là gì?",
        "input": "select",
        "answer": [
          "10.1.0.2/24"
        ],
        "options": [
          "10.1.0.1/24",
          "10.1.0.2/24",
          "10.2.0.1/24",
          "10.2.0.2/24"
        ],
        "correct": 1
      }
    ]
  },
  {
    "id": "p54-1",
    "sourceLabel": null,
    "page": 54,
    "source_pages": [
      54
    ],
    "topic": "OSPF",
    "prompt": "Tối ưu routing OSPF theo stub area được thể hiện qua các nhận định nào đúng sau đây?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Số lượng network ở hệ thống ngoài có thể là rất nhiều, không thể lan tỏa bằng External-LSA cho mỗi mạng ngoài được.",
        "correct": true
      },
      {
        "text": "External-LSA cho network prefix 0.0.0.0/0 được lan truyền để đại diện cho tất cả các network ở ngoài hệ thống.",
        "correct": true
      },
      {
        "text": "Áp dụng cơ chế default gateway để gộp tất cả các mạng ngoài, thay vì phải tạo từng dòng trong bảng routing.",
        "correct": true
      },
      {
        "text": "Cơ chế default gateway đòi hỏi chỉ có 1 router làm cửa ngõ (gateway đi ra bên ngoài), nên stub area chỉ được phép có 1 router liên vùng (ABR).",
        "correct": false
      }
    ]
  },
  {
    "id": "p56-1",
    "sourceLabel": null,
    "page": 56,
    "source_pages": [
      56,
      57
    ],
    "topic": "OSPF",
    "prompt": "Hệ thống OSPF được chia vùng như hình bên dưới. Hãy phán đoán và điền vào phần trống trong cấu hình các router.",
    "type": "compound",
    "points": 8,
    "image": "data/images/page-56-p56-1.png",
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "R1: từ khóa cấu hình trước network 192.168.0.0/24.",
        "input": "select",
        "answer": [
          "network"
        ],
        "options": [
          "export",
          "router LSA",
          "network",
          "connect"
        ],
        "correct": 2
      },
      {
        "prompt": "R1: area của network 192.168.0.0/24.",
        "input": "select",
        "answer": [
          "area 1"
        ],
        "options": [
          "area 0",
          "area 1",
          "area 2"
        ],
        "correct": 1
      },
      {
        "prompt": "R1: từ khóa cấu hình trước network 192.168.1.0/24.",
        "input": "select",
        "answer": [
          "network"
        ],
        "options": [
          "export",
          "router LSA",
          "network",
          "connect"
        ],
        "correct": 2
      },
      {
        "prompt": "R1: area của network 192.168.1.0/24.",
        "input": "select",
        "answer": [
          "area 0"
        ],
        "options": [
          "area 0",
          "area 1",
          "area 2"
        ],
        "correct": 0
      },
      {
        "prompt": "R2: từ khóa cấu hình trước network 192.168.1.0/24.",
        "input": "select",
        "answer": [
          "network"
        ],
        "options": [
          "export",
          "router LSA",
          "network",
          "connect"
        ],
        "correct": 2
      },
      {
        "prompt": "R2: area của network 192.168.1.0/24.",
        "input": "select",
        "answer": [
          "area 0"
        ],
        "options": [
          "area 0",
          "area 1",
          "area 2"
        ],
        "correct": 0
      },
      {
        "prompt": "R2: từ khóa cấu hình trước network 192.168.2.0/24.",
        "input": "select",
        "answer": [
          "network"
        ],
        "options": [
          "export",
          "router LSA",
          "network",
          "connect"
        ],
        "correct": 2
      },
      {
        "prompt": "R2: area của network 192.168.2.0/24.",
        "input": "select",
        "answer": [
          "area 0"
        ],
        "options": [
          "area 0",
          "area 1",
          "area 2"
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": "p58-cau-9",
    "sourceLabel": "Câu 9",
    "page": 58,
    "source_pages": [
      58,
      59
    ],
    "topic": "OSPF",
    "prompt": "Tiếp tục với cấu hình phân vùng OSPF. Hãy cho biết số lượng các LSA trong mỗi Area là bao nhiêu (chỉ nhập con số, không nhập ký tự khác hoặc dấu cách)?",
    "type": "compound",
    "points": 9,
    "image": "data/images/page-58-cau-9-1.png",
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Area 0 - Router LSA",
        "input": "text",
        "answer": [
          "4"
        ]
      },
      {
        "prompt": "Area 0 - Network LSA",
        "input": "text",
        "answer": [
          "2"
        ]
      },
      {
        "prompt": "Area 0 - Summary LSA",
        "input": "text",
        "answer": [
          "3"
        ]
      },
      {
        "prompt": "Area 1 - Router LSA",
        "input": "text",
        "answer": [
          "1"
        ]
      },
      {
        "prompt": "Area 1 - Network LSA",
        "input": "text",
        "answer": [
          "0"
        ]
      },
      {
        "prompt": "Area 1 - Summary LSA",
        "input": "text",
        "answer": [
          "2"
        ]
      },
      {
        "prompt": "Area 2 - Router LSA",
        "input": "text",
        "answer": [
          "2"
        ]
      },
      {
        "prompt": "Area 2 - Network LSA",
        "input": "text",
        "answer": [
          "1"
        ]
      },
      {
        "prompt": "Area 2 - Summary LSA",
        "input": "text",
        "answer": [
          "6"
        ]
      }
    ]
  },
  {
    "id": "p59-1",
    "sourceLabel": null,
    "page": 59,
    "source_pages": [
      59,
      60
    ],
    "topic": "OSPF",
    "prompt": "Một AS sử dụng OSPF gồm nhiều vùng, trong đó có router R1 đóng vai trò ASBR để kết nối với bên ngoài AS.\n\nHãy hoàn thành cấu hình R1 để toàn bộ nội vùng AS kết nối được với máy chủ Gooogle tại địa chỉ 8.8.8.8.\n\n```\nR1:~$ sudo vtysh\nR1# show running-config\nrouter-id 1.1.1.1\n!\nip [1] [2] 192.168.56.1\n!\nrouter ospf\n  redistribute [3]\n!\n```",
    "type": "compound",
    "points": 3,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Từ khóa sau `ip`.",
        "input": "select",
        "answer": [
          "route"
        ],
        "options": [
          "export",
          "static",
          "route",
          "network"
        ],
        "correct": 2
      },
      {
        "prompt": "Địa chỉ đích trong lệnh static route.",
        "input": "select",
        "answer": [
          "8.8.8.8/32"
        ],
        "options": [
          "192.168.56.0",
          "0.0.0.0",
          "8.8.8.8",
          "8.8.8.8/32"
        ],
        "correct": 3
      },
      {
        "prompt": "Loại route cần redistribute trong OSPF.",
        "input": "select",
        "answer": [
          "static"
        ],
        "options": [
          "kernel",
          "connected",
          "static",
          "bgp"
        ],
        "correct": 2
      }
    ]
  },
  {
    "id": "p64-1",
    "sourceLabel": null,
    "page": 64,
    "source_pages": [
      64
    ],
    "topic": "BGP",
    "prompt": "Cấu trúc backbone của Internet được hình thành bằng việc liên kết các backbone của nhiều Autonomous System (AS).\nXét về cơ chế định tuyến và trao đổi thông tin giữa các AS, phát biểu nào sau đây là chính xác?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Trong nội bộ một AS, các router sử dụng Interior Gateway Protocol (IGP) như OSPF hoặc RIP để tìm đường đi tối ưu dựa trên metric nội bộ.",
        "correct": true
      },
      {
        "text": "Giữa các AS, Exterior Gateway Protocol (EGP) — cụ thể là BGP — được dùng để trao đổi thông tin định tuyến, đồng thời hỗ trợ áp dụng chính sách định tuyến theo quan hệ peering hoặc uplink/downlink.",
        "correct": true
      },
      {
        "text": "Các router biên của AS (border routers) có thể sử dụng đồng thời cả IGP và EGP, trong đó IGP đóng vai trò chính trong việc trao đổi thông tin định tuyến giữa các AS.",
        "correct": false
      },
      {
        "text": "Trong kiến trúc backbone, BGP đóng vai trò thiết yếu giúp các AS quảng bá prefix mạng của mình ra Internet, từ đó hình thành một bảng định tuyến toàn cầu.",
        "correct": true
      }
    ]
  },
  {
    "id": "p66-1",
    "sourceLabel": null,
    "page": 66,
    "source_pages": [
      66
    ],
    "topic": "BGP",
    "prompt": "Kết nối các AS dựa trên một backbone kết nối các BGP.\nHãy chọn các phát biểu đúng sau đây:",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Các router BGP thuộc các AS được admin khai báo cấu hình kết nối đôi một láng giềng với nhau, theo cơ chế TCP Socket cổng 179. Mạng lưới kết nối các BGP này tạo nên một backbone kết nối các AS.",
        "correct": true
      },
      {
        "text": "Các network prefix trong một AS được loan báo bằng các thông điệp BGP đến các AS khác thông qua mạng lưới BGP. Cơ chế loan báo dựa trên quá trình trao đổi thông điệp BGP giữa các router láng giềng.",
        "correct": true
      },
      {
        "text": "Thông điệp eBGP được sử dụng để trao đổi thông tin định tuyến giữa các BGP thuộc AS khác nhau, trong khi iBGP hoạt động giữa các BGP thuộc cùng một AS.",
        "correct": true
      },
      {
        "text": "Khi chuyển thông điệp iBGP, các router BGP luôn được kết nối trực tiếp bằng liên kết vật lý để trao đổi thông tin định tuyến một cách đáng tin cậy.",
        "correct": false
      }
    ]
  },
  {
    "id": "p66-2",
    "sourceLabel": null,
    "page": 66,
    "source_pages": [
      66,
      67
    ],
    "topic": "BGP",
    "prompt": "Hệ thống kết nối BGP gồm nhiều router thuộc cùng một AS hoặc kết nối giữa các AS khác nhau.\nPhát biểu nào sau đây về iBGP và eBGP là không đúng?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Các router BGP chuyển tiếp gói tin BGP trên tầng TCP Socket, độc lập với tầng IP bên dưới. Cho nên eBGP với iBGP đều được chuyển tiếp giống nhau giữa các router BGP.",
        "correct": true
      },
      {
        "text": "Để ngăn chặn việc lan tỏa các thông điệp BGP theo một vòng (loop) giữa các router BGP, eBGP dựa vào AS_PATH trong khi iBGP dựa vào cơ chế nội bộ của AS (ví dụ split-horizon của RIP, hay thuật toán đường đi ngắn nhất SPF của OSPF).",
        "correct": true
      },
      {
        "text": "Khi loan báo iBGP, mọi router IGP trong AS phải mở phiên socket BGP trực tiếp với nhau để luân chuyển gói tin BGP.",
        "correct": false
      },
      {
        "text": "Các router loan báo gói tin eBGP thường sử dụng TTL=1 vì kết nối trực tiếp, còn khi loan báo iBGP thường sử dụng TTL cao để đảm bảo vượt qua nhiều nhiều bước nhảy (hop) nội bộ trong AS.",
        "correct": true
      }
    ]
  },
  {
    "id": "p69-1",
    "sourceLabel": null,
    "page": 69,
    "source_pages": [
      69
    ],
    "topic": "BGP",
    "prompt": "Trong cơ chế policy-based routing của BGP, router lựa chọn đường đi dựa trên các chính sách định tuyến (routing policies) thay vì chỉ dựa vào khoảng cách hoặc metric.\nPhát biểu nào sau đây là đúng về cách BGP thực hiện định tuyến theo chính sách?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "BGP cho phép quản trị viên ưu tiên đường đi ra khỏi AS bằng cách tăng giá trị LOCAL_PREF, giúp kiểm soát lưu lượng đi ra (outbound traffic).",
        "correct": true
      },
      {
        "text": "Thuộc tính MED (Multi-Exit Discriminator) được dùng để gợi ý cho AS lân cận chọn đường vào AS của mình (inbound traffic) qua cổng mong muốn.",
        "correct": true
      },
      {
        "text": "Khi lựa chọn đường đi, BGP luôn ưu tiên tuyến có độ dài AS_PATH dài hơn, nhằm đảm bảo tính ổn định và tránh lệ thuộc vào ít nhà cung cấp hơn.",
        "correct": false
      },
      {
        "text": "Các chính sách BGP có thể được triển khai thông qua route-maps hoặc policy filters, cho phép chấp nhận, loại bỏ hoặc sửa đổi các thuộc tính route theo ý muốn của quản trị viên mạng.",
        "correct": true
      }
    ]
  },
  {
    "id": "p71-1",
    "sourceLabel": null,
    "page": 71,
    "source_pages": [
      71
    ],
    "topic": "BGP",
    "prompt": "Khi một router BGP nhận được thông điệp eBGP từ một router BGP láng giềng, nó sẽ xử lý và quyết định một đường định tuyến (mới hoặc update trong bảng routing) đến network prefix nằm ngoài AS thông qua các hoạt động nào sau đây?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Router BGP khi nhận loan báo từ láng giềng, trước tiên là nó xác minh thông điệp eBGP, kiểm tra tính hợp lệ của các thuộc tính như AS_PATH, hay ebgp-requires-policy trước khi chấp nhận.",
        "correct": true
      },
      {
        "text": "Nếu là một thông điệp eBGP hợp lệ, nó sẽ được lưu vào Adj-RIB-In; sau đó router BGP áp dụng chính sách (policy) để chọn đường định tuyến phù hợp đến network prefix (ở bên ngoài AS) có trong eBGP này. Trường hợp được chọn, đường định tuyến có next hop chính là router BGP láng giềng đã gửi thông điệp eBGP.",
        "correct": true
      },
      {
        "text": "Sau khi được thiết lập, đường định tuyền đến network prefix ở bên ngoài AS sẽ chỉ được lưu trong bảng định tuyến của router BGP mà không được BGP lan tỏa đến các router khác trong AS. Có nghĩa là các router khác trong AS không được cập nhật đường đi đến network prefix này.",
        "correct": true
      },
      {
        "text": "BGP tiếp tục quảng bá đường định tuyến tối ưu vừa lựa chọn đến tất cả các router trong AS bằng giao thức BGP để tất cả các router cập nhật đường đi đến network prefix nằm ngoài AS này.",
        "correct": false
      }
    ]
  },
  {
    "id": "p73-1",
    "sourceLabel": null,
    "page": 73,
    "source_pages": [
      73,
      74
    ],
    "topic": "BGP",
    "prompt": "Dựa trên sơ đồ và cấu hình BGP bên dưới, lựa chọn giá trị thích hợp để điền vào các chỗ trống.\n\n[10.1.2.0/24]....... R1 ------- R2 ........[192.168.1.0/24]\n\\-------------- AS123 ----/     \\---- AS456 ------------------/\n\nR1# show running-config\nrouter ______\n no bgp ebgp-requires-______\n no bgp network import-______\n neighbor 192.168.1.2 ______\n address-family ipv4 unicast\n      network 10.1.2.0/24\n exit-address-family\n...\n\nR2# show running-config\nrouter ______\n no bgp ebgp-requires-______\n no bgp network import-______\n neighbor ______ ______\n address-family ipv4 unicast\n      network 192.168.1.0/24\n exit-address-family\n...",
    "type": "compound",
    "points": 9,
    "image": "data/images/page-73-bgp-diagram.png",
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "R1: router ______",
        "input": "select",
        "answer": [
          "bgp 123"
        ],
        "options": [
          "bgp 456",
          "bgp AS456",
          "bgp 123",
          "bgp AS123"
        ],
        "correct": 2
      },
      {
        "prompt": "R1: no bgp ebgp-requires-______",
        "input": "select",
        "answer": [
          "policy"
        ],
        "options": [
          "check",
          "import",
          "network",
          "policy"
        ],
        "correct": 3
      },
      {
        "prompt": "R1: no bgp network import-______",
        "input": "select",
        "answer": [
          "check"
        ],
        "options": [
          "check",
          "import",
          "network",
          "policy"
        ],
        "correct": 0
      },
      {
        "prompt": "R1: neighbor 192.168.1.2 ______",
        "input": "select",
        "answer": [
          "remote-as 456"
        ],
        "options": [
          "remote AS123",
          "remote-as 123",
          "remote AS456",
          "remote-as 456"
        ],
        "correct": 3
      },
      {
        "prompt": "R2: router ______",
        "input": "select",
        "answer": [
          "bgp 456"
        ],
        "options": [
          "bgp 456",
          "bgp AS456",
          "bgp 123",
          "bgp AS123"
        ],
        "correct": 0
      },
      {
        "prompt": "R2: no bgp ebgp-requires-______",
        "input": "select",
        "answer": [
          "policy"
        ],
        "options": [
          "check",
          "import",
          "network",
          "policy"
        ],
        "correct": 3
      },
      {
        "prompt": "R2: no bgp network import-______",
        "input": "select",
        "answer": [
          "check"
        ],
        "options": [
          "check",
          "import",
          "network",
          "policy"
        ],
        "correct": 0
      },
      {
        "prompt": "R2: neighbor ______",
        "input": "select",
        "answer": [
          "192.168.1.20"
        ],
        "options": [
          "192.168.0.1",
          "192.168.1.0",
          "192.168.1.2",
          "192.168.1.20"
        ],
        "correct": 3
      },
      {
        "prompt": "R2: neighbor 192.168.1.20 ______",
        "input": "select",
        "answer": [
          "remote-as 123"
        ],
        "options": [
          "remote AS123",
          "remote-as 123",
          "remote AS456",
          "remote-as 456"
        ],
        "correct": 1
      }
    ]
  },
  {
    "id": "p74-1",
    "sourceLabel": null,
    "page": 74,
    "source_pages": [
      74,
      75
    ],
    "topic": "BGP",
    "prompt": "Sơ đồ mạng như bên dưới. AS123 kết nối với AS456 thông qua 2 BGP R1 và R2. Trong các AS này có các network 10.1.2.0/24 và 192.168.1.0/24 và nhiều network khác. AS123 sử dụng RIP cho IGP. AS456 sử dụng OSPF cho IGP.\n\n[10.1.2.0/24]....... R1 ---- (BGP) ---- R2 ........[192.168.1.0/24]\n\\--------- AS123: RIP ----/             \\---- AS456: OSPF ------------/\n\nĐể các router ở cả 2 AS có thể chuyển tiếp gói tin IP đến tất cả các network nội bộ trong 2 AS.\nNhững thao tác gì dưới đây cần được thực hiện?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-74-bgp-igp-diagram.png",
    "explanation": null,
    "options": [
      {
        "text": "Tại AS123 cần quảng bá toàn bộ local network từ IGP vào BGP, nên sử dụng cú pháp redistribute rip cho cấu hình BGP.",
        "correct": true
      },
      {
        "text": "Tại AS123 cần quảng bá toàn bộ external network từ BGP vào IGP, nên sử dụng cú pháp redistribute bgp cho cấu hình RIP.",
        "correct": true
      },
      {
        "text": "Tại AS456 cần quảng bá toàn bộ local network từ IGP vào BGP, nên sử dụng cú pháp redistribute ospf cho cấu hình BGP.",
        "correct": true
      },
      {
        "text": "Tại AS456 cần quảng bá toàn bộ external network từ BGP vào IGP, nên sử dụng cú pháp redistribute bgp cho cấu hình OSPF.",
        "correct": true
      }
    ]
  },
  {
    "id": "p79-1",
    "sourceLabel": null,
    "page": 79,
    "source_pages": [
      79
    ],
    "topic": "Private Network & VPN",
    "prompt": "Mạng riêng (private network) chỉ có thể sử dụng private IP để cấu hình cho các máy trong mạng.\nĐúng hay sai?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": false
      },
      {
        "text": "Sai",
        "correct": true
      }
    ]
  },
  {
    "id": "p79-2",
    "sourceLabel": null,
    "page": 79,
    "source_pages": [
      79,
      80
    ],
    "topic": "Private Network & VPN",
    "prompt": "Chọn và điền vào chỗ trống các từ thích hợp.",
    "type": "compound",
    "points": 5,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Kết nối giữa mạng private với public luôn bằng một thiết bị router, và nó được gọi là ______.",
        "input": "select",
        "answer": [
          "Gateway"
        ],
        "options": [
          "VPN",
          "NAT",
          "DMZ",
          "Firewall",
          "Gateway"
        ],
        "correct": 4
      },
      {
        "prompt": "Để bảo vệ tài nguyên mạng private khỏi truy nhập từ public Internet, giải pháp thông thường là bổ sung cơ chế đặc biệt tại gateway để lọc (filter) các gói tin đi vào và đi ra mạng private. Cơ chế này gọi là ______.",
        "input": "select",
        "answer": [
          "Firewall"
        ],
        "options": [
          "VPN",
          "NAT",
          "DMZ",
          "Firewall",
          "Gateway"
        ],
        "correct": 3
      },
      {
        "prompt": "Khu vực đặc biệt trong mạng private mà cần phải cho phép truy nhập có kiểm soát từ public Internet gọi là khu vực ______.",
        "input": "select",
        "answer": [
          "DMZ"
        ],
        "options": [
          "VPN",
          "NAT",
          "DMZ",
          "Firewall",
          "Gateway"
        ],
        "correct": 2
      },
      {
        "prompt": "Các trạm trong private network sử dụng địa chỉ IP riêng nên khi kết nối public Internet cần cơ chế hỗ trợ trên Gateway gọi là ______.",
        "input": "select",
        "answer": [
          "NAT"
        ],
        "options": [
          "VPN",
          "NAT",
          "DMZ",
          "Firewall",
          "Gateway"
        ],
        "correct": 1
      },
      {
        "prompt": "Các mạng private xa nhau sử dụng mạng public Internet để chia sẻ tài nguyên với nhau một cách an toàn, tạo nên một mạng private to hơn gọi là ______.",
        "input": "select",
        "answer": [
          "VPN"
        ],
        "options": [
          "VPN",
          "NAT",
          "DMZ",
          "Firewall",
          "Gateway"
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": "p82-1",
    "sourceLabel": null,
    "page": 82,
    "source_pages": [
      82
    ],
    "topic": "Private Network & VPN",
    "prompt": "Trong DHCP, những thông số nào có thể được server cấp phát cho client?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Default Gateway",
        "correct": true
      },
      {
        "text": "DNS Server",
        "correct": true
      },
      {
        "text": "MAC Address mới",
        "correct": false
      },
      {
        "text": "Địa chỉ IP và subnet Mask",
        "correct": true
      }
    ]
  },
  {
    "id": "p82-2",
    "sourceLabel": null,
    "page": 82,
    "source_pages": [
      82
    ],
    "topic": "Private Network & VPN",
    "prompt": "Trong hình thức tấn công giả mạo DHCP server (gọi là Rogue DHCP), kẻ tấn công khai thác điểm yếu nào của DHCP client?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Client luôn chọn DHCP server trả lời đầu tiên",
        "correct": true
      },
      {
        "text": "Client bỏ qua tất cả DHCP Offer trừ server với MAC đã biết",
        "correct": false
      },
      {
        "text": "Client không kiểm tra tính hợp lệ của gateway",
        "correct": true
      },
      {
        "text": "Client từ chối lease có thời hạn > 12h",
        "correct": false
      }
    ]
  },
  {
    "id": "p84-1",
    "sourceLabel": null,
    "page": 84,
    "source_pages": [
      84
    ],
    "topic": "Private Network & VPN",
    "prompt": "Trong mạng có nhiều router đóng vai trò là gateway, ICMP Redirect giúp gì cho host?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Tự động cập nhật bảng định tuyến",
        "correct": true
      },
      {
        "text": "Chuyển từ IPv4 sang IPv6",
        "correct": false
      },
      {
        "text": "Thay đổi qui hoạch và cấu hình gateway của mạng",
        "correct": false
      },
      {
        "text": "Tăng tốc ARP resolution",
        "correct": false
      }
    ]
  },
  {
    "id": "p86-1",
    "sourceLabel": null,
    "page": 86,
    "source_pages": [
      86
    ],
    "topic": "Private Network & VPN",
    "prompt": "Hãy chọn các nhận định đúng về private IP.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Các thiết bị (router, switch, server, v.v..) không phân biệt xử lý public IP với private IP.",
        "correct": true
      },
      {
        "text": "Private IP là một số vùng địa chỉ IP mà được xử lý đặc biệt về mặt cấp phát địa chỉ. Nó hoàn toàn chỉ là vấn đề quản lý không gian địa chỉ, không liên quan đến các vấn đề kỹ thuật mạng.",
        "correct": true
      },
      {
        "text": "Các mạng private khác nhau có thể sử dụng cùng một không gian địa chỉ IP private. Có nghĩa là 2 trạm làm việc ở 2 mạng private đều có cùng địa chỉ 192.168.1.1 mà chúng vẫn có thể kết nối với nhau để trao đổi thông tin.",
        "correct": true
      },
      {
        "text": "Theo quy định của IETF (RFC1918, RFC6598), địa chỉ IP private không được phép xuất hiện hoặc được định tuyến trên Internet backbone.",
        "correct": true
      }
    ]
  },
  {
    "id": "p88-1",
    "sourceLabel": null,
    "page": 88,
    "source_pages": [
      88
    ],
    "topic": "Private Network & VPN",
    "prompt": "Hãy chọn các nhận định đúng về NAT (Network Address Translation).",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Cơ chế NAT dùng để giải quyết bài toán khi một trạm ở mạng private, sử dụng địa chỉ IP private, chủ động kết nối với một trạm ở public Internet.",
        "correct": true
      },
      {
        "text": "Khi gửi gói tin IP từ một trạm ở mạng private đến một trạm ở public Internet, do việc chuyển tiếp gói tin IP chỉ dựa vào địa chỉ IP của trạm nhận, nên gói tin từ trạm private (sử dụng IP private) có thể đi đến trạm nhận ở vùng public Internet.",
        "correct": true
      },
      {
        "text": "Ở chiều quay về, gói tin trả lời từ trạm public Internet không thể đi đến trạm private do địa chỉ IP của trạm nhận lúc này là private IP (các router trên Internet backbone không được cấu hình để chuyển tiếp các gói tin theo địa chỉ IP private).",
        "correct": true
      },
      {
        "text": "NAT xử lý thay đổi địa chỉ IP nguồn của gói tin thi nó được gửi từ private ra public, giúp cho gói tin trả lời sẽ quay về được đến Gateway nằm giữa private và public.",
        "correct": true
      }
    ]
  },
  {
    "id": "p88-2",
    "sourceLabel": null,
    "page": 88,
    "source_pages": [
      88
    ],
    "topic": "Private Network & VPN",
    "prompt": "Trong NAPT, tại sao router (gateway) có thể cho phép nhiều thiết bị nội bộ cùng chia sẻ một địa chỉ IP public?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Vì sử dụng MAC address để phân biệt",
        "correct": false
      },
      {
        "text": "Vì IP công cộng không giới hạn số kết nối",
        "correct": false
      },
      {
        "text": "Vì sử dụng số Port nguồn để ánh xạ từng phiên",
        "correct": true
      },
      {
        "text": "Vì sử dụng TTL khác nhau",
        "correct": false
      }
    ]
  },
  {
    "id": "p88-3",
    "sourceLabel": null,
    "page": 88,
    "source_pages": [
      88,
      89
    ],
    "topic": "Private Network & VPN",
    "prompt": "Với cơ chế thay đổi các thông tin địa chỉ IP và Port trong gói tin IP, cơ chế NAT và NAPT tạo ra một số những vấn đề gì cho các ứng dụng khi kết nối trên mạng Internet?\nHãy chọn các nhận định đúng.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Giới hạn về số lượng Port. NAPT sử dụng port nguồn để phân biệt các kết nối. Gateway chỉ có khoảng 64.000 port có thể sử dụng, dẫn đến số kết nối tối đa từ private ra public bị giới hạn. Đặc biệt ảnh hưởng đối với các mạng private lớn hoặc khi có NAT chồng NAT.",
        "correct": true
      },
      {
        "text": "Vấn đề với các giao thức nhúng thông tin IP/Port. Một số giao thức trao đổi địa chỉ IP trong phần payload của gói tin tầng ứng dụng, ví dụ SIP (Session Initiation Protocol), FTP (Active Mode) hay Một số VPN. Gateway NAT không sửa được địa chỉ trong payload dẫn đến gây lỗi kết nối tầng ứng dụng.",
        "correct": true
      },
      {
        "text": "Vấn đề với IP Reputation / GeoIP. Do toàn bộ mạng private chia sẻ 1 IP public dẫn đến nếu một người vi phạm (spam, quét cổng) thì IP public sẽ bị đưa vào blacklisted, dẫn đến tất cả người dùng trong private network bị ảnh hưởng.",
        "correct": true
      },
      {
        "text": "NAT gây khó khăn cho an ninh mạng. Logs khó phân tích vì nhiều người dùng dùng chung 1 IP. Khó truy tìm nguồn gốc tấn công. Các hệ thống IDS/IPS khó theo dõi vì không thấy IP thật của client.",
        "correct": true
      }
    ]
  },
  {
    "id": "p91-1",
    "sourceLabel": null,
    "page": 91,
    "source_pages": [
      91
    ],
    "topic": "Private Network & VPN",
    "prompt": "Khi VPN Host-to-Net được bật, máy client sẽ được cấp thêm thông tin nào từ VPN server?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Virtual IP thuộc mạng nội bộ",
        "correct": true
      },
      {
        "text": "VLAN ID",
        "correct": false
      },
      {
        "text": "MAC address mới",
        "correct": false
      },
      {
        "text": "Public IP của nhà mạng",
        "correct": false
      }
    ]
  },
  {
    "id": "p91-2",
    "sourceLabel": null,
    "page": 91,
    "source_pages": [
      91
    ],
    "topic": "Private Network & VPN",
    "prompt": "Trong net-to-net VPN, thiết bị chịu trách nhiệm tạo đường hầm IP (tunnel) là gì?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Switch Layer 3 trong các private network",
        "correct": false
      },
      {
        "text": "Load Balancer chung cho 2 private network",
        "correct": false
      },
      {
        "text": "Gateway tại hai đầu site (các private network)",
        "correct": true
      },
      {
        "text": "Laptop người dùng",
        "correct": false
      }
    ]
  },
  {
    "id": "p93-1",
    "sourceLabel": "1",
    "page": 93,
    "source_pages": [
      93
    ],
    "topic": "OSPF",
    "prompt": "Giá trị nào (hoặc những giá trị nào) quyết định đến kết quả quá trình lựa chọn Designated Router trong giao thức OSPF Hello?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "IP Address",
        "correct": false
      },
      {
        "text": "Router ID",
        "correct": true
      },
      {
        "text": "Priority",
        "correct": true
      },
      {
        "text": "Code version",
        "correct": false
      }
    ]
  },
  {
    "id": "p93-2",
    "sourceLabel": "2",
    "page": 93,
    "source_pages": [
      93
    ],
    "topic": "OSPF",
    "prompt": "Hãy chọn nhận định đúng.",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "SPF sử dụng TCP để truyền dữ liệu.",
        "correct": false
      },
      {
        "text": "OSPF sử dụng UDP để truyền dữ liệu.",
        "correct": false
      },
      {
        "text": "OSPF sử dụng mã 98 để vận hành trực tiếp trên tầng IP.",
        "correct": false
      },
      {
        "text": "Không có câu nào đúng trong các câu kể trên.",
        "correct": true
      }
    ]
  },
  {
    "id": "p93-3",
    "sourceLabel": "3",
    "page": 93,
    "source_pages": [
      93
    ],
    "topic": "OSPF",
    "prompt": "Để thiết lập cost của kết nối mạng trong cấu hình OSPF, trong môi trường thực hành, khai báo nào trong cấu hình interface của router cho phép thiết lập cost=1563?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "bandwidth 64",
        "correct": true
      },
      {
        "text": "ospf cost 1563",
        "correct": true
      },
      {
        "text": "bandwidth 56",
        "correct": false
      },
      {
        "text": "bandwidth 64k",
        "correct": false
      },
      {
        "text": "bandwidth 56k",
        "correct": false
      }
    ]
  },
  {
    "id": "p93-4",
    "sourceLabel": "4",
    "page": 93,
    "source_pages": [
      93
    ],
    "topic": "OSPF",
    "prompt": "Từ khóa nào dùng để khai báo một vùng (area) là totally stub?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "totally stub",
        "correct": false
      },
      {
        "text": "stub totally",
        "correct": false
      },
      {
        "text": "no-summary",
        "correct": true
      },
      {
        "text": "summarize",
        "correct": false
      }
    ]
  },
  {
    "id": "p93-5",
    "sourceLabel": "5",
    "page": 93,
    "source_pages": [
      93
    ],
    "topic": "OSPF",
    "prompt": "Cú pháp để khai bào area 3 là dạng totally stub trong môi trường Quagga/FRR là gì?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "area 3 no-summary",
        "correct": false
      },
      {
        "text": "area 3 stub no-summary",
        "correct": true
      },
      {
        "text": "area 3 stub",
        "correct": false
      },
      {
        "text": "area 3 stub summary",
        "correct": false
      }
    ]
  },
  {
    "id": "p93-6",
    "sourceLabel": "6",
    "page": 93,
    "source_pages": [
      93,
      94
    ],
    "topic": "OSPF",
    "prompt": "Cú pháp cấu hình area 10 là loại Stub trong môi trường Quagga/FRR là gì?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "area 10 stub",
        "correct": true
      },
      {
        "text": "router ospf 1",
        "correct": false
      },
      {
        "text": "router ospf id 1",
        "correct": false
      },
      {
        "text": "area 10 stub enable",
        "correct": false
      }
    ]
  },
  {
    "id": "p94-7",
    "sourceLabel": "7",
    "page": 94,
    "source_pages": [
      94
    ],
    "topic": "BGP",
    "prompt": "Bảng routing của một router BGP có thể được tính toán lại và cập nhật trong 2 trường hợp nào?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "router nhận được bản ghi iBGP",
        "correct": false
      },
      {
        "text": "router nhận được bản ghi eBGP",
        "correct": true
      },
      {
        "text": "router nhận được bản ghi IGP",
        "correct": true
      }
    ]
  },
  {
    "id": "p94-8",
    "sourceLabel": "8",
    "page": 94,
    "source_pages": [
      94
    ],
    "topic": "BGP",
    "prompt": "Khi lựa chọn đường đi theo quy tắc policy, ưu tiên nào được các router BGP áp dụng theo mặc định?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Local preference, AS path, multi-exit discriminator",
        "correct": true
      },
      {
        "text": "AS path, local preference, multi-exit discriminator",
        "correct": false
      },
      {
        "text": "AS path, multi-exit discriminator, local preference",
        "correct": false
      },
      {
        "text": "Multi-exit discriminator, AS path, local preference",
        "correct": false
      },
      {
        "text": "Tất cả đều sai",
        "correct": false
      }
    ]
  },
  {
    "id": "p94-9",
    "sourceLabel": "9",
    "page": 94,
    "source_pages": [
      94
    ],
    "topic": "Private Network & VPN",
    "prompt": "Trong mô hình VPN sử dụng giải pháp IP-in-IP, điều gì xảy ra khi một gói tin được truyền qua tunnel IPin-IP?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Gói tin được mã hóa bằng SSL/TLS để đảm bảo an toàn.",
        "correct": false
      },
      {
        "text": "Một header IP mới được thêm vào gói tin gốc, tạo ra một tunnel và chuyển gói tin qua mạng Internet.",
        "correct": true
      },
      {
        "text": "Một giao thức định tuyến đặc biệt được sử dụng để định tuyến gói tin đến đích.",
        "correct": false
      },
      {
        "text": "Gói tin được chuyển trực tiếp từ nguồn đến đích với giải thuật mã hóa do tầng ứng dụng qui định.",
        "correct": false
      }
    ]
  },
  {
    "id": "p94-10",
    "sourceLabel": "10",
    "page": 94,
    "source_pages": [
      94
    ],
    "topic": "Private Network & VPN",
    "prompt": "Trong mô hình VPN sử dụng giải pháp đường hầm IP-in-IP, các biện pháp bảo mật thông tin nào được triển khai để đảm bảo an toàn cho dữ liệu khi đi qua kết nối đường hầm trên mạng Internet?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "VPN IP-in-IP có thể sử dụng mô hình chứng thực hai yếu tố để tăng cường lớp bảo mật, yêu cầu người dùng cung cấp cả mật khẩu và mã xác thực để truy cập vào kết nối VPN.",
        "correct": false
      },
      {
        "text": "IP-in-IP trong VPN thường kết hợp mã hóa SSL/TLS và giao thức HMAC để đảm bảo tính toàn vẹn và xác thực của dữ liệu truyền tải qua kết nối đường hầm Internet.",
        "correct": true
      },
      {
        "text": "Việc sử dụng IP-in-IP trong VPN tự nó đã đảm bảo an toàn cho dữ liệu mà không cần các biện pháp bảo mật bổ sung.",
        "correct": false
      },
      {
        "text": "Phương pháp chính để bảo vệ an toàn dữ liệu là sử dụng mã hóa end-to-end, với các thuật toán phức tạp như AES (Advanced Encryption Standard) trong quá trình truyền dữ liệu qua tunnel IP-in-IP.",
        "correct": false
      }
    ]
  },
  {
    "id": "p94-11",
    "sourceLabel": "11",
    "page": 94,
    "source_pages": [
      94,
      95
    ],
    "topic": "Private Network & VPN",
    "prompt": "So sánh mô hình Customer Provision VPN và Provider Provision VPN, hãy chọn các phương án đúng.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Customer Provision VPN và Provider Provision VPN đều tập trung vào việc cung cấp dịch vụ VPN cho người dùng.",
        "correct": true
      },
      {
        "text": "Một mô hình nào đặc trưng bởi việc khách hàng tự quản lý và duy trì kết nối VPN của mình, trong khi mô hình kia là do nhà cung cấp dịch vụ quản lý.",
        "correct": true
      },
      {
        "text": "Customer Provision VPN thường sử dụng giao thức routing riêng, trong khi Provider Provision VPN thường sử dụng giao thức routing chuẩn.",
        "correct": false
      },
      {
        "text": "Provider Provision VPN được xem xét là giải pháp linh hoạt hơn, trong khi Customer Provision VPN thường được chọn để tối ưu hóa hiệu suất.",
        "correct": false
      }
    ]
  },
  {
    "id": "p95-12",
    "sourceLabel": "12",
    "page": 95,
    "source_pages": [
      95
    ],
    "topic": "Private Network & VPN",
    "prompt": "Chọn các nhận định đúng dưới đây về mạng nội bộ (private network).",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "là một mạng LAN",
        "correct": false
      },
      {
        "text": "là một Autonomous System (AS)",
        "correct": false
      },
      {
        "text": "sử dụng địa chỉ IP private khi kết nối Internet",
        "correct": true
      },
      {
        "text": "tách rời khỏi Internet để đảm bảo an toàn",
        "correct": false
      },
      {
        "text": "phục vụ các hoạt động nghiệp vụ trên mạng của một tổ chức",
        "correct": true
      }
    ]
  },
  {
    "id": "p95-13",
    "sourceLabel": "13",
    "page": 95,
    "source_pages": [
      95
    ],
    "topic": "Private Network & VPN",
    "prompt": "Cơ chế nào sau đây có thể hỗ trợ trạm làm việc tìm được đúng DHCP server khi tham gia kết nối vào mạng nội bộ để tránh nhận được các thông tin cấu hình sai? Chọn các câu trả lời đúng.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "DHCP kết hợp với hệ thống khóa công khai của người sử dụng (PKI) IP security",
        "correct": false
      },
      {
        "text": "DHCP server cấu hình sẵn trong trạm làm việc",
        "correct": false
      },
      {
        "text": "danh sách máy chủ DHCP giả mạo (blacklist DHCP)",
        "correct": false
      },
      {
        "text": "Không có cơ chế nào. DHCP được thiết kế không tính đến việc tránh giả mạo máy chủ",
        "correct": true
      }
    ]
  },
  {
    "id": "p95-14",
    "sourceLabel": "14",
    "page": 95,
    "source_pages": [
      95
    ],
    "topic": "Internet backbone & IP",
    "prompt": "Mạng nội bộ của một tổ chức ở Việt Nam kết nối Internet thông qua một ISP bằng những phương án khả thi nào sau đây?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "như một AS nối vào Internet backbone tier 1",
        "correct": false
      },
      {
        "text": "như một prefix của ISP, được ISP export đến các AS backbone Internet",
        "correct": true
      },
      {
        "text": "như một AS kết nối BGP với ISP",
        "correct": true
      },
      {
        "text": "như một mạng LAN độc lập (tự chủ admin) và kết nối với backbone của ISP bằng một router",
        "correct": true
      }
    ]
  },
  {
    "id": "p95-15",
    "sourceLabel": "15",
    "page": 95,
    "source_pages": [
      95
    ],
    "topic": "Private Network & VPN",
    "prompt": "Khi một trạm kết nối vào mạng nội bộ, nó gửi yêu cầu đến DHCP server xin cấp địa chỉ IP. Máy chủ DHCP được xác định thế nào để nhận yêu cầu DHCP từ máy trạm?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "địa chỉ DHCP server được cấu hình trước trong máy trạm",
        "correct": false
      },
      {
        "text": "gói tin DHCP được IP broadcast đến toàn bộ hệ thống mạng nội bộ",
        "correct": false
      },
      {
        "text": "gói tin HDCP được broadcast ở tầng data link đến toàn bộ broadcast zone tầng 2",
        "correct": true
      },
      {
        "text": "gói tin HDCP được multicast đến các DHCP server theo dải địa chỉ IP multicast",
        "correct": true
      }
    ]
  },
  {
    "id": "p95-16",
    "sourceLabel": "16",
    "page": 95,
    "source_pages": [
      95
    ],
    "topic": "Internet backbone & IP",
    "prompt": "Cấu hình các Internet gateway và default gateway của một mạng nội bộ được triển khai thế nào? Chọn các câu trả lời đúng.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "được qui hoạch dựa theo sơ đồ kết nối mạng nội bộ và phù hợp với kết nối ra Internet",
        "correct": true
      },
      {
        "text": "là một router BGP để nối mạng nội bộ với các mạng bên ngoài",
        "correct": false
      },
      {
        "text": "được thiết lập cấu hình trên từng trạm làm việc",
        "correct": true
      },
      {
        "text": "có thể được thiết lập chung cho toàn bộ trạm làm việc của mạng nội bộ thông qua dịch vụ DHCP",
        "correct": true
      },
      {
        "text": "luôn đóng vai trò là bước nhảy đầu tiên (First-Hop Router) khi một trạm gửi gói tin IP ra Internet",
        "correct": false
      }
    ]
  },
  {
    "id": "p96-17a",
    "sourceLabel": "17",
    "page": 96,
    "source_pages": [
      96
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Trong bài thực hành, hệ thống mạng riêng gồm 2 máy trạm A, B và router R1 được giả lập bằng VirtualBox trên máy host và kết nối Internet thông qua máy host bằng NAT. Máy host cũng được kết nối Internet bằng NAT. Máy host cũng được kết nối Internet bằng NAT. Các trạm A và B thực hiện 2 phiên truyền thông ping 8.8.8.8 đồng thời đến Google.\n\nChức năng NAT đang được vận hành trên các máy nào trong hệ thống?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-96-17-1.png",
    "explanation": null,
    "options": [
      {
        "text": "A và B",
        "correct": false
      },
      {
        "text": "R1",
        "correct": true
      },
      {
        "text": "Host",
        "correct": true
      },
      {
        "text": "gateway Internet",
        "correct": true
      },
      {
        "text": "Google server",
        "correct": false
      }
    ]
  },
  {
    "id": "p96-17b",
    "sourceLabel": "17",
    "page": 96,
    "source_pages": [
      96
    ],
    "topic": "Private Network & VPN",
    "prompt": "Các máy A, B và Host có địa chỉ IP thuộc cùng dải net id là 192.168.1.0/24. Khi máy A gửi gói tin broadcast đến địa chỉ 192.168.1.255 thì các máy nào nhận được?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-96-17-1.png",
    "explanation": null,
    "options": [
      {
        "text": "B",
        "correct": true
      },
      {
        "text": "R1",
        "correct": true
      },
      {
        "text": "Host",
        "correct": false
      },
      {
        "text": "gateway Internet",
        "correct": false
      }
    ]
  },
  {
    "id": "p96-18",
    "sourceLabel": "18",
    "page": 96,
    "source_pages": [
      96
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Địa chỉ máy A (máy ảo) và địa chỉ máy Host (máy thật) cùng dải địa chỉ IP private 192.168.1.0/24. Như vậy là cấu hình sai phải không?",
    "type": "single",
    "points": 1,
    "image": "data/images/page-96-18-1.png",
    "explanation": null,
    "options": [
      {
        "text": "Đúng. Cấu hình sai, cần đổi máy A sang địa chỉ IP khác cho phù hợp",
        "correct": false
      },
      {
        "text": "Không phải. Hệ thống vẫn chạy với cấu hình này",
        "correct": true
      }
    ]
  },
  {
    "id": "p96-19",
    "sourceLabel": "19",
    "page": 96,
    "source_pages": [
      96,
      97
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Để cấm các máy trạm trong private network sử dụng DNS trên public (như là 8.8.8.8) mà phải dùng DNS server nội bộ thì sử dụng phương pháp nào?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "DHCP thiết lập tự động DNS server",
        "correct": false
      },
      {
        "text": "Firewall cấm cổng outbound 53 cho vùng các máy trạm",
        "correct": true
      },
      {
        "text": "Firewall cấm cổng inbound 53 tới vùng các máy trạm",
        "correct": false
      },
      {
        "text": "Xử lý cấu hình liên quan DNS tại các switch vùng máy trạm",
        "correct": true
      }
    ]
  },
  {
    "id": "p97-20",
    "sourceLabel": "20",
    "page": 97,
    "source_pages": [
      97
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Kiển bản ghi nào gắn với chức năng Reverse DNS?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "SRV record",
        "correct": false
      },
      {
        "text": "SPF record",
        "correct": false
      },
      {
        "text": "AAAA record",
        "correct": false
      },
      {
        "text": "PTR record",
        "correct": true
      },
      {
        "text": "TXT record",
        "correct": false
      }
    ]
  },
  {
    "id": "p97-21",
    "sourceLabel": "21",
    "page": 97,
    "source_pages": [
      97
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Đâu là từ khóa để khai báo domain alias trong dịch vụ DNS?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "NS",
        "correct": false
      },
      {
        "text": "MX",
        "correct": false
      },
      {
        "text": "PTR",
        "correct": false
      },
      {
        "text": "CNAME",
        "correct": true
      }
    ]
  },
  {
    "id": "p97-22",
    "sourceLabel": "22",
    "page": 97,
    "source_pages": [
      97
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Đâu là bản ghi cần được đăng ký tại TLD name server?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "SRV records",
        "correct": false
      },
      {
        "text": "A records",
        "correct": false
      },
      {
        "text": "SOA records",
        "correct": false
      },
      {
        "text": "NS records",
        "correct": true
      },
      {
        "text": "CNAME record",
        "correct": false
      }
    ]
  },
  {
    "id": "p97-23",
    "sourceLabel": "23",
    "page": 97,
    "source_pages": [
      97
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Chọn các nhận định đúng sau đây về các giao thức email.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "SMTP, POP3, IMAP, MIME là các giao thức liên quan đến dịch vụ email",
        "correct": false
      },
      {
        "text": "POP3 và IMAP là 2 giao thức liên lạc giữa email client và email server",
        "correct": true
      },
      {
        "text": "POP3 dùng để gửi email, IMAP dùng để nhận email",
        "correct": false
      },
      {
        "text": "SMTP dùng để vừa nhận mail và gửi mail giữa các server",
        "correct": true
      }
    ]
  },
  {
    "id": "p97-24",
    "sourceLabel": "24",
    "page": 97,
    "source_pages": [
      97
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Chọn các nhận định đúng sau đây về dịch vụ email.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Giống như trong dịch vụ bưu chính, dịch vụ Email được thiết kế để server người gửi chuyển tiếp email qua nhiều server trung gian, dựa theo tên miền của email người nhận, cho đến khi email được chuyển đến server người nhận",
        "correct": false
      },
      {
        "text": "Các máy chủ chuyển tiếp email bằng sử dụng giao thức SMTP",
        "correct": true
      },
      {
        "text": "Một cách mặc định, máy chủ email chỉ nhận chuyển tiếp email từ các người dùng địa phương, không nhận chuyển tiếp email từ người dùng lạ",
        "correct": false
      },
      {
        "text": "Giống như trong dịch vụ bưu chính, email không được tự động chuyển ngay đến người nhận mà dừng tại máy chủ email địa phương của người nhận (như là bưu cục địa phương). Người nhận phải chủ động kết nối đến máy chủ email địa phương này để lấy email về đọc",
        "correct": true
      }
    ]
  },
  {
    "id": "p98-25",
    "sourceLabel": "25",
    "page": 98,
    "source_pages": [
      98
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Tại sao user không truy nhập được đến dịch vụ FTP trên Internet thông qua NAT Gateway?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Do FTP hoạt động theo cơ chế không xác định cổng",
        "correct": false
      },
      {
        "text": "Do FTP sử dụng 2 cổng riêng rẽ cho 2 kết nối: control và data",
        "correct": false
      },
      {
        "text": "Do chế độ Active, server chủ động thiết lập kết nối data với client mà client lại nằm trong private network",
        "correct": true
      },
      {
        "text": "Do chế độ Pasive, client nhận được địa chỉ IP của server thông qua gói tin FTP tầng ứng dụng",
        "correct": true
      }
    ]
  },
  {
    "id": "p98-26",
    "sourceLabel": "26",
    "page": 98,
    "source_pages": [
      98
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Đâu là thông tin được định nghĩa trong SOA (Start of Authority) để báo cho secondary DNS thời điểm cần kết nối và cập nhật dữ liệu từ primary DNS?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Expiry",
        "correct": false
      },
      {
        "text": "Refresh",
        "correct": true
      },
      {
        "text": "Retry",
        "correct": false
      },
      {
        "text": "Serial",
        "correct": false
      }
    ]
  },
  {
    "id": "p98-27",
    "sourceLabel": "27",
    "page": 98,
    "source_pages": [
      98
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Một firewall hoạt động ở tầng network còn được gọi là?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Stateful Filters",
        "correct": false
      },
      {
        "text": "Packet Filters",
        "correct": true
      },
      {
        "text": "personal firewall",
        "correct": false
      },
      {
        "text": "Area Filters",
        "correct": false
      }
    ]
  },
  {
    "id": "p98-28",
    "sourceLabel": "28",
    "page": 98,
    "source_pages": [
      98
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Một gateway ở tầng ứng dụng (Application-level gateway) được coi là một proxy firewall. Đúng hay sai?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": true
      },
      {
        "text": "Sai",
        "correct": false
      }
    ]
  },
  {
    "id": "p98-29",
    "sourceLabel": "29",
    "page": 98,
    "source_pages": [
      98,
      99
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Firewall được cấu hình luật chuyển tiếp gói tin từ public Internet (vùng 'red') đến các server dịch vụ (vùng DMZ) như sau:\n\nred => orange: Closed. Use port forwarding\n\nCác nhận định nào sau đây là đúng?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-99-29-1.png",
    "explanation": null,
    "options": [
      {
        "text": "Các truy nhập từ public Internet đến Web server tại DMZ luôn bị cấm",
        "correct": false
      },
      {
        "text": "DNS server đặt tại DMZ có thể tham gia vào hệ thống DNS toàn cầu để cung cấp địa chỉ IP của các máy thuộc mạng private",
        "correct": true
      },
      {
        "text": "Email server đặt tại DMZ là hợp lý",
        "correct": true
      },
      {
        "text": "Người dùng wifi và local luôn truy nhập được đến các server tại DMZ",
        "correct": false
      }
    ]
  },
  {
    "id": "p99-30",
    "sourceLabel": "30",
    "page": 99,
    "source_pages": [
      99
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Loại firewall nào cung cấp khả năng an toàn kém hơn cho private network?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Application/Proxy Firewall",
        "correct": true
      },
      {
        "text": "Packet Filtering Firewall",
        "correct": false
      }
    ]
  },
  {
    "id": "p100-31",
    "sourceLabel": "31",
    "page": 100,
    "source_pages": [
      100
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Người dùng wifi (vùng 'blue') mặc dù thuộc mạng private nhưng không tin cậy. Vì vậy chỉ được phép truy nhập đến các server dịch vụ (vùng DMZ), mà không được truy nhập đến vùng local user (vùng 'green') và Internet (vùng 'red'). Các cấu hình nào sau đây cần được áp dụng?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-100-31-1.png",
    "explanation": null,
    "options": [
      {
        "text": "blue => red: NAT",
        "correct": false
      },
      {
        "text": "blue => red: Close",
        "correct": true
      },
      {
        "text": "blue => green: Close",
        "correct": true
      },
      {
        "text": "blue => orange: Open",
        "correct": true
      }
    ]
  },
  {
    "id": "p100-32",
    "sourceLabel": "32",
    "page": 100,
    "source_pages": [
      100
    ],
    "topic": "Multicast & QoS",
    "prompt": "Các router hỗ trợ xử lý gói tin IP multicast như thế nào?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "dựa trên routing table",
        "correct": false
      },
      {
        "text": "dựa trên multicast routing table",
        "correct": true
      },
      {
        "text": "địa chỉ nguồn được sử dụng để xác định đường chuyển tiếp gói tin",
        "correct": false
      },
      {
        "text": "địa chỉ đích được sử dụng để xác định đường chuyển tiếp gói tin",
        "correct": false
      },
      {
        "text": "địa chỉ nguồn và địa chỉ đích được sử dụng để xác định đường chuyển tiếp gói tin",
        "correct": true
      }
    ]
  },
  {
    "id": "p100-33",
    "sourceLabel": "33",
    "page": 100,
    "source_pages": [
      100
    ],
    "topic": "Multicast & QoS",
    "prompt": "Lệnh sau đây trên Windows command lines sẽ cho kết quả gì?\n\nnetsh / int ip / show joins",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "hiển thị tất cả các địa chỉ IP multicast của máy tính",
        "correct": true
      },
      {
        "text": "hiển thị tất cả các địa chỉ IP unicast lớp 224 của máy tính",
        "correct": false
      },
      {
        "text": "hiển thị tất cả các địa chỉ IP multicast đã liên lạc với máy tính",
        "correct": false
      },
      {
        "text": "hiển thị thông tin joins trong các địa chỉ IP multicast",
        "correct": false
      }
    ]
  },
  {
    "id": "p101-34",
    "sourceLabel": "34",
    "page": 101,
    "source_pages": [
      101
    ],
    "topic": "Multicast & QoS",
    "prompt": "Trường TTL trong gói tin IP multicast được xử lý thế nào?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Giống như xử lý TTL trong gói tin IP unicast",
        "correct": true
      },
      {
        "text": "Mỗi khi gói tin đi qua router, trường TTL được giảm đi 1",
        "correct": true
      },
      {
        "text": "Khi 'nhân bản' gói tin IP multicast tại các nhánh cây multicast, router reset TTL về giá trị ban đầu",
        "correct": false
      },
      {
        "text": "Khi TTL giảm về 0, router gửi ICMP 'TTL time exceeded' về gốc cây multicast",
        "correct": true
      }
    ]
  },
  {
    "id": "p101-35",
    "sourceLabel": "35",
    "page": 101,
    "source_pages": [
      101
    ],
    "topic": "Multicast & QoS",
    "prompt": "Một router OSPF kết nối vào mạng backbone của một ISP (nhà cung cấp kết nối Internet). Các địa chỉ multicast nào sau đây được tự động gán cho router này?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "224.0.0.1",
        "correct": true
      },
      {
        "text": "224.0.0.2",
        "correct": true
      },
      {
        "text": "224.0.0.3",
        "correct": false
      },
      {
        "text": "224.0.0.5",
        "correct": true
      },
      {
        "text": "224.0.0.12",
        "correct": false
      },
      {
        "text": "224.0.0.13",
        "correct": false
      },
      {
        "text": "224.0.0.22",
        "correct": true
      },
      {
        "text": "224.0.0.23",
        "correct": false
      }
    ]
  },
  {
    "id": "p101-36",
    "sourceLabel": "36",
    "page": 101,
    "source_pages": [
      101
    ],
    "topic": "Multicast & QoS",
    "prompt": "Để thực hiện phiên truyền thông multicast, cần cấu hình các địa chỉ IP. Hãy chọn các nhận định đúng sau đây.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Cần cấu hình địa chỉ IP Multicast thay cho địa chỉ IP unicast thông thường",
        "correct": false
      },
      {
        "text": "Sử dụng DHCP để nhận các địa chỉ IP ở máy trạm",
        "correct": true
      },
      {
        "text": "Cấu hình tĩnh các địa chỉ IP vì multicast không làm việc được với địa chỉ IP động",
        "correct": false
      },
      {
        "text": "Join các kết nối mạng của máy trạm vào địa chỉ nhóm",
        "correct": true
      }
    ]
  },
  {
    "id": "p101-37",
    "sourceLabel": "37",
    "page": 101,
    "source_pages": [
      101
    ],
    "topic": "Multicast & QoS",
    "prompt": "Gói tin multicast được mô tả như sau. Hãy chọn các câu mô tả đúng.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Là một gói tin của giao thức IP",
        "correct": true
      },
      {
        "text": "Là một gói tin của giao thức Multicast",
        "correct": false
      },
      {
        "text": "Có trường multicast=1 trong gói tin",
        "correct": false
      },
      {
        "text": "Có địa chỉ nguồn là trạm gửi",
        "correct": true
      },
      {
        "text": "Có địa chỉ đích là các trạm nhận",
        "correct": false
      },
      {
        "text": "Có địa chỉ đích là nhóm các trạm nhận",
        "correct": true
      },
      {
        "text": "Có trường TTL (time to live) để tránh lỗi routing",
        "correct": true
      },
      {
        "text": "Được xử lý tại các router, dựa trên bảng multicast routing",
        "correct": true
      }
    ]
  },
  {
    "id": "p101-38",
    "sourceLabel": "38",
    "page": 101,
    "source_pages": [
      101
    ],
    "topic": "Multicast & QoS",
    "prompt": "Phát biểu nào sau đây về IGMPv3 là đúng?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Nó gửi IGMP query có giá trị TTL là 1 đến nhóm các máy trạm hỗ trợ multicast (224.0.0.1).",
        "correct": false
      },
      {
        "text": "Nó chấp nhận IGMP query theo kiểu nhóm xác định (specific) mà được gửi từ trạm muốn tham gia nhóm multicast lên router thượng lưu.",
        "correct": false
      },
      {
        "text": "Nó cho phép một trạm gửi đến gateway (có vai trò là 'first hop router') một IGMP report yêu cầu nhận luồng gói tin multicast",
        "correct": true
      },
      {
        "text": "Nó được sử dụng tại cả trạm làm việc và router, để gửi các yêu cầu tham gia hoặc rời khỏi một nhóm multicast.",
        "correct": true
      }
    ]
  },
  {
    "id": "p101-39",
    "sourceLabel": "39",
    "page": 101,
    "source_pages": [
      101,
      102
    ],
    "topic": "Multicast & QoS",
    "prompt": "Trong PIM SSM (Source Specific), các router sử dụng cơ chế Reverse Path để tự động xác định các router upstream và gửi PIM Join (yêu cầu gắn cành) để xây dựng cây multicast. Giả sử hệ thống đang sử dụng một giao thức routing protocol IGP. Việc tối ưu cây multicast như vậy được diễn ra như thế nào?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Mở rộng OSPF để tối ưu theo trạng thái đường truyền.",
        "correct": false
      },
      {
        "text": "Mở rộng RIP để tối ưu theo đường đi ngắn nhất từ router đến gốc cây multicast.",
        "correct": false
      },
      {
        "text": "Tối ưu đường Reverse Path được thiết lập sẵn trong bảng unicast routing.",
        "correct": true
      },
      {
        "text": "PIM là giao thức không phụ thuộc (IGP Protocol Independent) nên không xử lý tối ưu multicast gì với IGP như RIP hay OSPF.",
        "correct": true
      }
    ]
  },
  {
    "id": "p102-40",
    "sourceLabel": "40",
    "page": 102,
    "source_pages": [
      102
    ],
    "topic": "Multicast & QoS",
    "prompt": "Đâu là một đặc điểm của giao thức PIM sparse mode?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Nó sử dụng một cơ chế 'cắt cành' (prun) khi tối ưu cây multicast để hủy bỏ các luồng gói tin multicast đến các giao diện kết nối mạng mà không có các trạm nghe vùng hạ lưu.",
        "correct": false
      },
      {
        "text": "Nó cần xác lập trước một điểm Rendez-Vouse Point (RP) để đóng vai trò là gốc cây multicast khi nguồn phát chưa xác định.",
        "correct": true
      },
      {
        "text": "Nó xây dựng cây multicast bằng cách phát tràn (flooding) các dòng multicast lên tất cả các giao diện kết nối mạng.",
        "correct": false
      },
      {
        "text": "Nó được sử dụng trong môi trường mạng diện rộng, có mật độ trạm nhận thưa thớt",
        "correct": true
      },
      {
        "text": "Nó được thiết kế để áp dụng cho các môi trường mạng mà trạm thu xuất hiện trên mạng con trong hệ thống.",
        "correct": false
      }
    ]
  },
  {
    "id": "p102-41",
    "sourceLabel": "41",
    "page": 102,
    "source_pages": [
      102
    ],
    "topic": "Multicast & QoS",
    "prompt": "Câu nào dưới đây mô tả đúng một đặc điểm của quá trình định tuyến multicast trên IP?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "PIM hello message dùng để thiết lập quan hệ láng giềng (neighbour) giữa các router PIM.",
        "correct": true
      },
      {
        "text": "Phương pháp tràn (flood) và tỉa cành (prun) của PIM dense mode lặp lại ba phút một lần.",
        "correct": true
      },
      {
        "text": "PIM sparse mode xây dựng cây multicast bằng việc gửi tràn (flooding) các lưu lượng multicast trên mọi giao diện kết nối mạng",
        "correct": false
      },
      {
        "text": "PIM spare mode và dense mode đều yêu cầu có Rendez-Vous Point (RP)",
        "correct": false
      }
    ]
  },
  {
    "id": "p102-42",
    "sourceLabel": "42",
    "page": 102,
    "source_pages": [
      102
    ],
    "topic": "Multicast & QoS",
    "prompt": "PIM-SM hoạt động dựa trên Rendez-Vous Point (RP). RP có thể được cấu hình tĩnh trên từng router, hoặc được tự động cấu hình với phương pháp Auto-RP của Cisco. Phương pháp này sử dụng một wellknow multicast IP để các router liên lạc với nhau và chia sẻ thông tin RP. Địa chỉ well-know multicast IP đó là gì?",
    "type": "free_response",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "answer": [
      "224.0.1.40"
    ],
    "accepted_answers": [
      "224.0.1.40"
    ]
  },
  {
    "id": "p102-43",
    "sourceLabel": "43",
    "page": 102,
    "source_pages": [
      102
    ],
    "topic": "Multicast & QoS",
    "prompt": "Đâu là cơ chế chuẩn, không phụ thuộc vào nhà cung cấp thiết bị, để các router trao đổi thông tin về Rendez-Vous Point (RP)?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "RPF",
        "correct": false
      },
      {
        "text": "Auto-RP",
        "correct": false
      },
      {
        "text": "BSR",
        "correct": true
      },
      {
        "text": "Static RP",
        "correct": false
      }
    ]
  },
  {
    "id": "p102-44",
    "sourceLabel": "44",
    "page": 102,
    "source_pages": [
      102,
      103
    ],
    "topic": "Multicast & QoS",
    "prompt": "Đại học BKHN thực hiện truyền hình trực tuyến các buổi semina từ hội trường C2 đến toàn bộ các trạm làm việc trong khuôn viên nhà trường. Phương án nào nên được sử dụng?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Multicast flooding với cây khung.",
        "correct": true
      },
      {
        "text": "PIM dense mode.",
        "correct": true
      },
      {
        "text": "PIM sparse mode.",
        "correct": false
      },
      {
        "text": "PIM nguồn phát xác định (SSM).",
        "correct": false
      }
    ]
  },
  {
    "id": "p103-45",
    "sourceLabel": "45",
    "page": 103,
    "source_pages": [
      103
    ],
    "topic": "Multicast & QoS",
    "prompt": "Để cấu hình PIM-SSM (Source-Specific Multicast) và cho phép người dùng từ các miền khác nhau có thể truy cập vào một phiên truyền thông multicast trực tiếp, người quản trị cần thực hiện những hành động nào sau đây?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Kích hoạt IGMP trên các kết nối của router.",
        "correct": true
      },
      {
        "text": "Kích hoạt PIM dense mode trên các router.",
        "correct": false
      },
      {
        "text": "Kích hoạt PIM sparse mode trên các router.",
        "correct": true
      },
      {
        "text": "Cấu hình prefix-list cho phép SSM chứa địa chỉ multicast.",
        "correct": true
      },
      {
        "text": "Cấu hình Rendez-Vous Point (RP) cho các router.",
        "correct": false
      }
    ]
  },
  {
    "id": "p103-46",
    "sourceLabel": "46",
    "page": 103,
    "source_pages": [
      103
    ],
    "topic": "Multicast & QoS",
    "prompt": "Đâu không phải là một QoS PHB?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Default Forwarding (DF)",
        "correct": false
      },
      {
        "text": "Best Effort (BE)",
        "correct": true
      },
      {
        "text": "Assured Forwarding (AF)",
        "correct": false
      },
      {
        "text": "Expedited Forwarding (EF)",
        "correct": false
      },
      {
        "text": "Class Selector (CS)",
        "correct": false
      }
    ]
  },
  {
    "id": "p103-47",
    "sourceLabel": "47",
    "page": 103,
    "source_pages": [
      103
    ],
    "topic": "Multicast & QoS",
    "prompt": "Những bộ chỉ số nào sau đây được áp dụng cho QoS?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Jitter, Delay, Packet-loss.",
        "correct": true
      },
      {
        "text": "SNR, Delay, WRED.",
        "correct": false
      },
      {
        "text": "Latency, WRED, Attenuation.",
        "correct": false
      },
      {
        "text": "AIS, Latency, NEXT",
        "correct": false
      }
    ]
  },
  {
    "id": "p103-48",
    "sourceLabel": "48",
    "page": 103,
    "source_pages": [
      103
    ],
    "topic": "Multicast & QoS",
    "prompt": "DiffServ triển khai QoS theo các tư tưởng nào? Hãy chọn các nhận định đúng.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "xử lý độc lập trên từng router (gọi là PHB - Per Hop Behavior)",
        "correct": true
      },
      {
        "text": "dựa trên IntServ nhưng bỏ đi per-flow vì nó đòi hỏi xử lý quá nặng đối với các router",
        "correct": true
      },
      {
        "text": "sử dụng giao thức RSVP",
        "correct": false
      },
      {
        "text": "sử dụng trường ToS để phân loại các gói tin IP",
        "correct": true
      },
      {
        "text": "có thể hỗ trợ QoS cho từng ứng dụng trên tầng Application",
        "correct": false
      },
      {
        "text": "giữ lại 2 modul là Classifier và Scheduler trong IntServ",
        "correct": true
      }
    ]
  },
  {
    "id": "p103-49",
    "sourceLabel": "49",
    "page": 103,
    "source_pages": [
      103,
      104
    ],
    "topic": "Multicast & QoS",
    "prompt": "Mô hình IntServ yêu cầu mỗi router cần được thiết kế và vận hành dựa trên 4 module. Hãy kể tên 4 module đó theo các mô tả.",
    "type": "compound",
    "points": 4,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Cho phép router giao tiếp với các thành phần khác trên mạng để thiết lập các thông số QoS cho từng luồng truyền tin.",
        "input": "text",
        "answer": [
          "RSVP"
        ]
      },
      {
        "prompt": "Cho phép xử lý các gói tin theo các hàng đợi khác nhau.",
        "input": "text",
        "answer": [
          "Scheduler"
        ]
      },
      {
        "prompt": "Cho phép router xác định các gói tin IP để đưa vào các hàng đợi phù hợp.",
        "input": "text",
        "answer": [
          "Classifier"
        ]
      },
      {
        "prompt": "Cho phép quản trị router.",
        "input": "text",
        "answer": [
          "Admin"
        ]
      }
    ]
  },
  {
    "id": "p104-50",
    "sourceLabel": "50",
    "page": 104,
    "source_pages": [
      104
    ],
    "topic": "Multicast & QoS",
    "prompt": "Những yếu tố thông tin nào sau đây KHÔNG được sử dụng cho QoS?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "MPLS EXP bits.",
        "correct": false
      },
      {
        "text": "DSCP bits.",
        "correct": false
      },
      {
        "text": "802.1X",
        "correct": true
      },
      {
        "text": "802.1P",
        "correct": false
      }
    ]
  },
  {
    "id": "p104-51",
    "sourceLabel": "51",
    "page": 104,
    "source_pages": [
      104
    ],
    "topic": "Multicast & QoS",
    "prompt": "Mô hình IntServ có tham vọng hỗ trợ QoS theo từng dòng truyền giữa trạm nguồn và trạm đích (perflow). Các thông số nào trong gói tin IP cho phép xác định dòng truyền này?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "trường ToS",
        "correct": false
      },
      {
        "text": "địa chỉ IP nguồn và IP đích",
        "correct": true
      },
      {
        "text": "số hiệu cổng (port) TCP/UDP",
        "correct": false
      },
      {
        "text": "trường Protocol",
        "correct": false
      }
    ]
  },
  {
    "id": "p104-52",
    "sourceLabel": "52",
    "page": 104,
    "source_pages": [
      104
    ],
    "topic": "Multicast & QoS",
    "prompt": "Mô hình QoS nào sau đây tập trung xử lý vấn đề tài nguyên mạng để cung cấp mức độ đảm bảo QoS cao nhất?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "best-effort",
        "correct": false
      },
      {
        "text": "IntServ",
        "correct": true
      },
      {
        "text": "soft QoS",
        "correct": false
      },
      {
        "text": "DiffServ",
        "correct": false
      }
    ]
  },
  {
    "id": "p104-53",
    "sourceLabel": "53",
    "page": 104,
    "source_pages": [
      104
    ],
    "topic": "Multicast & QoS",
    "prompt": "QoS có thể xử lý vấn đề nào?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Kết nối không ổn định",
        "correct": false
      },
      {
        "text": "Thiếu băng thông",
        "correct": false
      },
      {
        "text": "Cuộc gọi thoại trên mạng IP (VoIP) bị rớt (dropped) khi mạng có nhiều người truy nhập",
        "correct": true
      },
      {
        "text": "Vùng nhớ đệm (buffer) lưu trữ gói tin được gửi đến tại một kết nối mạng bị tràn",
        "correct": false
      }
    ]
  },
  {
    "id": "p104-54",
    "sourceLabel": "54",
    "page": 104,
    "source_pages": [
      104
    ],
    "topic": "Multicast & QoS",
    "prompt": "Những thông tin nào được sử dụng cho module Classifier trong router?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Source and Destination Address",
        "correct": true
      },
      {
        "text": "Source or Destination Port",
        "correct": true
      },
      {
        "text": "Advertising Router",
        "correct": false
      },
      {
        "text": "IP TTL",
        "correct": false
      }
    ]
  },
  {
    "id": "p104-55",
    "sourceLabel": "55",
    "page": 104,
    "source_pages": [
      104
    ],
    "topic": "Multicast & QoS",
    "prompt": "Mô hình QoS nào sau đây sử dụng DSCP bits để phân loại các gói tin IP thành 64 possible nhóm dịch vụ?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "DiffServ",
        "correct": true
      },
      {
        "text": "FIFO",
        "correct": false
      },
      {
        "text": "best-effort",
        "correct": false
      },
      {
        "text": "IntServ",
        "correct": false
      }
    ]
  },
  {
    "id": "p104-56",
    "sourceLabel": "56",
    "page": 104,
    "source_pages": [
      104,
      105
    ],
    "topic": "Multicast & QoS",
    "prompt": "Mô hình toán học nào được sử dụng để cài đặt giải pháp điều khiển lưu lượng mạng?\n\nGợi ý: cũng được cài đặt như một phần của qdisc trong nhân Linux.",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "FIFO metering",
        "correct": false
      },
      {
        "text": "Token bucket",
        "correct": true
      },
      {
        "text": "Predictor or stacker",
        "correct": false
      },
      {
        "text": "RED",
        "correct": false
      }
    ]
  },
  {
    "id": "p107-cau-1",
    "sourceLabel": "Câu 1",
    "page": 107,
    "source_pages": [
      107
    ],
    "topic": "IP & Static Routing",
    "prompt": "Địa chỉ IP 152.16.168.196/28 và 162.16.168.30 có nằm trong cùng một mạng không?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Yes",
        "correct": false
      },
      {
        "text": "No",
        "correct": true
      }
    ]
  },
  {
    "id": "p107-cau-2",
    "sourceLabel": "Câu 2",
    "page": 107,
    "source_pages": [
      107
    ],
    "topic": "IP & Static Routing",
    "prompt": "Unicast là một phương pháp truyền tin. Đúng hay sai?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "True",
        "correct": true
      },
      {
        "text": "False",
        "correct": false
      }
    ]
  },
  {
    "id": "p107-cau-3",
    "sourceLabel": "Câu 3",
    "page": 107,
    "source_pages": [
      107
    ],
    "topic": "IP & Static Routing",
    "prompt": "Cú pháp /28 trong địa chỉ IP nói lên điều gì?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Số lượng máy trạm trong mạng",
        "correct": false
      },
      {
        "text": "Số lượng bit trong phần net id",
        "correct": true
      },
      {
        "text": "Số lượng bit trong phần host id",
        "correct": false
      },
      {
        "text": "Các câu trả lời trên không có câu nào đúng",
        "correct": false
      }
    ]
  },
  {
    "id": "p107-cau-4",
    "sourceLabel": "Câu 4",
    "page": 107,
    "source_pages": [
      107
    ],
    "topic": "IP & Static Routing",
    "prompt": "Địa chỉ quảng bá (broadcast) của một network có máy trạm 192.168.242.5/20 là:",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "192.168.251.251",
        "correct": false
      },
      {
        "text": "192.168.250.250",
        "correct": false
      },
      {
        "text": "192.168.250.251",
        "correct": false
      },
      {
        "text": "192.168.255.255",
        "correct": true
      }
    ]
  },
  {
    "id": "p107-cau-5",
    "sourceLabel": "Câu 5",
    "page": 107,
    "source_pages": [
      107
    ],
    "topic": "IP & Static Routing",
    "prompt": "Địa chỉ mạng (net ID) của một máy tính có địa chỉ IP 192.168.242.5/20 là:",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "192.168.242.2",
        "correct": false
      },
      {
        "text": "192.168.241.1",
        "correct": false
      },
      {
        "text": "192.168.240.5",
        "correct": false
      },
      {
        "text": "192.168.240.0",
        "correct": true
      }
    ]
  },
  {
    "id": "p107-cau-6",
    "sourceLabel": "Câu 6",
    "page": 107,
    "source_pages": [
      107
    ],
    "topic": "IP & Static Routing",
    "prompt": "Giá trị mặt nạ mạng (network mask) là 255.255.240.0 thì mạng đó chứa bao nhiêu máy trạm?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "100",
        "correct": false
      },
      {
        "text": "4094",
        "correct": true
      },
      {
        "text": "256",
        "correct": false
      },
      {
        "text": "192.168.250.252",
        "correct": false
      }
    ]
  },
  {
    "id": "p107-cau-7",
    "sourceLabel": "Câu 7",
    "page": 107,
    "source_pages": [
      107
    ],
    "topic": "IP & Static Routing",
    "prompt": "Tên đầy đủ của địa chỉ IP là:",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Internet Provider address",
        "correct": false
      },
      {
        "text": "Internet Processing address",
        "correct": false
      },
      {
        "text": "Internet Protocol address",
        "correct": true
      },
      {
        "text": "None of the above",
        "correct": false
      }
    ]
  },
  {
    "id": "p109-cau-8",
    "sourceLabel": "Câu 8",
    "page": 109,
    "source_pages": [
      109
    ],
    "topic": "IP & Static Routing",
    "prompt": "Hãy triển khai trên môi trường thực hành và chọn những nhận định đúng sau đây.",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-109-cau-8-1.png",
    "explanation": null,
    "options": [
      {
        "text": "Máy A chạy \"tracepath\" đến Google (8.8.8.8) thì dòng kết quả đầu tiên là default gateway của máy A.",
        "correct": true
      },
      {
        "text": "Máy X chạy \"tracepath\" đến Google (8.8.8.8) thì dòng kết quả đầu tiên là router R1.",
        "correct": false
      },
      {
        "text": "Máy A chạy \"tracepath\" đến máy X thì dòng kết quả đầu tiên là router R1.",
        "correct": true
      },
      {
        "text": "Máy A chạy \"tracepath\" đến máy X thì dòng kết quả đầu tiên là router R2.",
        "correct": false
      }
    ]
  },
  {
    "id": "p109-cau-9",
    "sourceLabel": "Câu 9",
    "page": 109,
    "source_pages": [
      109,
      110
    ],
    "topic": "IP & Static Routing",
    "prompt": "Để các trạm A và B kết nối được Internet thì bắt buộc cần cấu hình R1 là default gateway của mạng 192.168.1.0/24. Nhận định này là đúng hay sai?",
    "type": "single",
    "points": 1,
    "image": "data/images/page-109-cau-8-1.png",
    "explanation": null,
    "options": [
      {
        "text": "Đúng.",
        "correct": false
      },
      {
        "text": "Sai.",
        "correct": true
      }
    ]
  },
  {
    "id": "p110-cau-10",
    "sourceLabel": "Câu 10",
    "page": 110,
    "source_pages": [
      110,
      111
    ],
    "topic": "IP & Static Routing",
    "prompt": "Thiết lập default gateway cho các trạm và các router trong hệ thống như thế nào?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-109-cau-8-1.png",
    "explanation": null,
    "options": [
      {
        "text": "Máy A, B có default gateway là R1.",
        "correct": true
      },
      {
        "text": "Router R2 có default gateway là R1.",
        "correct": true
      },
      {
        "text": "Router R3 có default gateway là R1.",
        "correct": false
      },
      {
        "text": "Máy X có default gateway là R1.",
        "correct": false
      }
    ]
  },
  {
    "id": "p111-cau-11",
    "sourceLabel": "Câu 11",
    "page": 111,
    "source_pages": [
      111,
      112
    ],
    "topic": "IP & Static Routing",
    "prompt": "Các trạm A và B được cấu hình default gateway là R1 để có thể kết nối Internet thông qua router R1. Để ping được từ A đến X, mức độ tối thiểu cần thêm vào các bảng routing trên từng router như thế nào?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-112-cau-11-1.png",
    "explanation": null,
    "options": [
      {
        "text": "Thêm vào bảng routing của R1 đường đi đến mạng 192.168.1.0.",
        "correct": false
      },
      {
        "text": "Thêm vào bảng routing của R1 đường đi đến mạng 192.168.2.0.",
        "correct": false
      },
      {
        "text": "Thêm vào bảng routing của R1 đường đi đến mạng 192.168.3.0.",
        "correct": true
      },
      {
        "text": "Thêm vào bảng routing của R2 đường đi đến mạng 192.168.1.0.",
        "correct": false
      },
      {
        "text": "Thêm vào bảng routing của R2 đường đi đến mạng 192.168.2.0.",
        "correct": false
      },
      {
        "text": "Thêm vào bảng routing của R2 đường đi đến mạng 192.168.3.0.",
        "correct": true
      },
      {
        "text": "Thêm vào bảng routing của R3 đường đi đến mạng 192.168.1.0.",
        "correct": true
      },
      {
        "text": "Thêm vào bảng routing của R3 đường đi đến mạng 192.168.2.0.",
        "correct": false
      },
      {
        "text": "Thêm vào bảng routing của R3 đường đi đến mạng 192.168.3.0.",
        "correct": false
      }
    ]
  },
  {
    "id": "p115-cau-13",
    "sourceLabel": "Câu 13",
    "page": 115,
    "source_pages": [
      115
    ],
    "topic": "IP & Static Routing",
    "prompt": "Thiết lập hệ thống kết nối liên mạng như sau: đường kết nối từ H1 đến H2 và H3 đi qua 2 router trung gian R1 và R2. H2 và H3 là 2 host kết với switch S1, và nối với router R2. Sơ đồ: H1 (192.169.1.100/24) -> R1 -> R2 -> S1 -> H2 (192.168.1.10/25) & H3 (192.168.1.20/25). Chạy ping từ H1 đến H2, bắt các gói tin IP trên kênh truyền từ R1 đến R2, những nhận định sau cái nào đúng?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-115-cau-13-diagram.png",
    "explanation": null,
    "options": [
      {
        "text": "Gói tin IP có địa chỉ nguồn là 192.169.1.100 và đích là 192.168.1.10.",
        "correct": true
      },
      {
        "text": "Gói tin IP có địa chỉ mạng nguồn là 192.169.1.0/24 và mạng đích là 192.168.1.0/24.",
        "correct": false
      },
      {
        "text": "Gói tin IP có địa chỉ mạng nguồn là 192.169.1.0/24 và mạng đích là 192.168.1.0/25.",
        "correct": false
      },
      {
        "text": "Gói tin IP chứa thông tin netmask là \"/25\" để báo cho các router biết cách lấy địa chỉ mạng từ địa chỉ đích.",
        "correct": false
      }
    ]
  },
  {
    "id": "p115-cau-14",
    "sourceLabel": "Câu 14",
    "page": 115,
    "source_pages": [
      115
    ],
    "topic": "IP & Static Routing",
    "prompt": "Thiết lập hệ thống kết nối liên mạng: H1 (192.168.1.100/24) qua R1, R2, R3 đến H2 (192.168.128.100/25) và H3 (192.168.128.200/25). Cấu hình static routing trên R1 gồm 5 luật. Thực hiện ping từ H1 đến H2, R1 kiểm tra thấy có thể sử dụng những luật nào trong routing table để chuyển tiếp gói tin?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-115-cau-14-diagram.png",
    "explanation": null,
    "options": [
      {
        "text": "Luật 1: $192.168.0.0/16 >> R2$.",
        "correct": true
      },
      {
        "text": "Luật 2: $192.168.128.0/24 >> R2$.",
        "correct": true
      },
      {
        "text": "Luật 3: $192.168.128.100/25 >> R2$.",
        "correct": true
      },
      {
        "text": "Luật 4: $192.168.128.200/25 >> R2$.",
        "correct": false
      },
      {
        "text": "Luật 5: $192.168.128.64/26 >> R2$.",
        "correct": true
      }
    ]
  },
  {
    "id": "p115-cau-15",
    "sourceLabel": "Câu 15",
    "page": 115,
    "source_pages": [
      115,
      116
    ],
    "topic": "IP & Static Routing",
    "prompt": "(Cùng sơ đồ và cấu hình luật như Câu 14). Thực hiện ping từ H1 đến H2, R1 sử dụng luật nào trong routing table để chuyển tiếp gói tin?",
    "type": "single",
    "points": 1,
    "image": "data/images/page-115-cau-15-diagram.png",
    "explanation": null,
    "options": [
      {
        "text": "Luật 1.",
        "correct": false
      },
      {
        "text": "Luật 2.",
        "correct": false
      },
      {
        "text": "Luật 3.",
        "correct": false
      },
      {
        "text": "Luật 4.",
        "correct": false
      },
      {
        "text": "Luật 5.",
        "correct": true
      }
    ]
  },
  {
    "id": "p116-cau-16",
    "sourceLabel": "Câu 16",
    "page": 116,
    "source_pages": [
      116
    ],
    "topic": "IP & Static Routing",
    "prompt": "Thiết lập hệ thống: H1 (192.168.1.100/24) qua R1, R2, R3 đến H2 (192.168.128.100/25) và H3 (192.168.128.200/25). Bảng routing R2 có 2 luật:\n$192.168.128.0/25 >> R3$\nvà $192.168.128.128/25 >> R3$.\nĐể tối ưu, 2 luật này có thể được gộp lại. Những luật nào sau đây có thể sử dụng làm luật \"gộp\"?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-116-cau-16-diagram.png",
    "explanation": null,
    "options": [
      {
        "text": "$192.168.0.0/16 >> R3$.",
        "correct": true
      },
      {
        "text": "$192.168.128.0/24 >> R3$.",
        "correct": true
      },
      {
        "text": "$192.168.128.100/25 >> R3$.",
        "correct": false
      },
      {
        "text": "$192.168.128.200/25 >> R3$.",
        "correct": false
      }
    ]
  },
  {
    "id": "p116-cau-17",
    "sourceLabel": "Câu 17",
    "page": 116,
    "source_pages": [
      116
    ],
    "topic": "IP & Static Routing",
    "prompt": "Dựa trên sơ đồ hệ thống tại Câu 13. Những nhận định nào sau đây là đúng?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-116-cau-17-diagram.png",
    "explanation": null,
    "options": [
      {
        "text": "R1 và R2 cùng vận hành routing với cơ chế classfull.",
        "correct": false
      },
      {
        "text": "R1 và R2 cùng vận hành routing với cơ chế classless.",
        "correct": true
      },
      {
        "text": "R1 chạy classfull routing, R2 chạy classless routing.",
        "correct": false
      },
      {
        "text": "R1 chạy classless routing, R2 chạy classfull routing.",
        "correct": false
      }
    ]
  },
  {
    "id": "p118-cau-18",
    "sourceLabel": "Câu 18",
    "page": 118,
    "source_pages": [
      118
    ],
    "topic": "IP & Static Routing",
    "prompt": "Cho sơ đồ kết nối mạng (Ảnh đính kèm). Các hoạt động đánh số từ 1 đến 4 trên hình vẽ là kết quả của lệnh ping sau đây:\n\n$ ping 203.162.0.11\nPING 203.162.0.11 56(84) bytes of data.\nFrom 10.0.0.1: icmp_seq=1 Redirect Host (New nexthop: a.b.c.d)\n64 bytes from 203.162.0.11: icmp_seq=1 ttl=62 time=4.24 ms\nFrom 10.0.0.1: icmp_seq=1 Redirect Host (New nexthop: a.b.c.d)\n64 bytes from 203.162.0.11: icmp_seq=2 ttl=62 time=5.05 ms\n\nHãy lựa chọn Đúng/Sai cho các nhận định sau đây.",
    "type": "compound",
    "points": 5,
    "image": "data/images/page-118-cau-18-1.png",
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Giá trị của a.b.c.d là 10.0.0.1.",
        "input": "select",
        "options": [
          "Đúng",
          "Sai"
        ],
        "correct": 1,
        "answer": [
          "Sai"
        ]
      },
      {
        "prompt": "Gói tin số 1 trong hình vẽ là ICMP Echo Request có địa chỉ nguồn là 10.0.0.100 và đích là 203.162.0.11.",
        "input": "select",
        "options": [
          "Đúng",
          "Sai"
        ],
        "correct": 0,
        "answer": [
          "Đúng"
        ]
      },
      {
        "prompt": "Các địa chỉ IP và dữ liệu trong gói tin số 4 và gói tin số 1 là giống nhau.",
        "input": "select",
        "options": [
          "Đúng",
          "Sai"
        ],
        "correct": 0,
        "answer": [
          "Đúng"
        ]
      },
      {
        "prompt": "Gói tin ICMP Echo Reply không được thể hiện trên hình vẽ.",
        "input": "select",
        "options": [
          "Đúng",
          "Sai"
        ],
        "correct": 0,
        "answer": [
          "Đúng"
        ]
      },
      {
        "prompt": "ICMP Redirect thông báo đang có hiện tượng routing đi vòng. Để loại bỏ tình huống này, cần thêm một gateway nữa vào routing table của máy Host.",
        "input": "select",
        "options": [
          "Đúng",
          "Sai"
        ],
        "correct": 0,
        "answer": [
          "Đúng"
        ]
      }
    ]
  },
  {
    "id": "p119-cau-19",
    "sourceLabel": "Câu 19",
    "page": 119,
    "source_pages": [
      119
    ],
    "topic": "IP & Static Routing",
    "prompt": "Cho sơ đồ kết nối mạng (Ảnh đính kèm). Giải thích bối cảnh:\n\n1. Gateway G1 (10.0.0.1) nhận gói tin IP từ máy Host (10.0.0.100) để gửi đến một máy trong Network X.\n2. G1 kiểm tra bảng định tuyến và thấy next hop là G2 (10.0.0.2).\n3. Vì G2 nằm cùng mạng với máy Host (10.0.0.0/24), xuất hiện tình huống \"routing vòng\" (trạm nguồn có thể gửi trực tiếp đến G2). G1 gửi gói tin ICMP redirect thông báo trạm nguồn có thể gửi trực tiếp qua G2.\n4. G1 vẫn tiếp tục chuyển tiếp gói tin đó đến G2.\n\nHãy chọn các nhận định đúng.",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-119-cau-19-1.png",
    "explanation": null,
    "options": [
      {
        "text": "Quá trình routing vòng vẫn tiếp diễn nhưng gói tin vẫn gửi đến đích.",
        "correct": true
      },
      {
        "text": "Gói tin trả lời từ Network X về máy Host, đi qua G2 và vòng qua G1 rồi mới đến máy Host.",
        "correct": false
      },
      {
        "text": "Máy Host gửi gói tin đến Network X phải chuyển tiếp qua G1 vì tại máy Host khai báo G1 là default gateway.",
        "correct": true
      },
      {
        "text": "G1 xác định next hop cho gói tin gửi đến Network X là G2 vì nó được khai báo trong bảng routing của G1.",
        "correct": true
      }
    ]
  },
  {
    "id": "p121-1",
    "sourceLabel": null,
    "page": 121,
    "source_pages": [
      121
    ],
    "topic": "IP & Static Routing",
    "prompt": "Hãy hoàn thành đoạn cấu hình mạng bằng netplan cho một router dưới đây.",
    "type": "compound",
    "points": 10,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Tên file cấu hình trong lệnh: sudo nano /etc/netplan/____",
        "input": "text",
        "answer": [
          "config.yaml"
        ]
      },
      {
        "prompt": "Dòng gốc của file cấu hình netplan.",
        "input": "text",
        "answer": [
          "network:"
        ]
      },
      {
        "prompt": "Mục khai báo Ethernet trong file cấu hình.",
        "input": "text",
        "answer": [
          "ethernets:"
        ]
      },
      {
        "prompt": "Tên interface thứ nhất.",
        "input": "text",
        "answer": [
          "enp0s3:"
        ]
      },
      {
        "prompt": "Địa chỉ IP của interface enp0s3 trong mục addresses.",
        "input": "text",
        "answer": [
          "[192.168.1.2/24]"
        ]
      },
      {
        "prompt": "Giá trị ở trường routes -> to cho default gateway qua 192.168.1.1.",
        "input": "text",
        "answer": [
          "default"
        ]
      },
      {
        "prompt": "Địa chỉ IP của interface enp0s8 trong mục addresses.",
        "input": "text",
        "answer": [
          "[192.168.2.1/24]"
        ]
      },
      {
        "prompt": "Giá trị ở trường routes -> to cho route qua 192.168.2.2.",
        "input": "text",
        "answer": [
          "192.168.3.0/24"
        ]
      },
      {
        "prompt": "Giá trị ở trường routes -> via cho route đến 192.168.3.0/24.",
        "input": "text",
        "answer": [
          "192.168.2.2"
        ]
      },
      {
        "prompt": "Tham số trong lệnh: sudo netplan ____",
        "input": "text",
        "answer": [
          "apply"
        ]
      }
    ]
  },
  {
    "id": "p122-1",
    "sourceLabel": null,
    "page": 122,
    "source_pages": [
      122
    ],
    "topic": "IP & Static Routing",
    "prompt": "Hãy hoàn thành đoạn cấu hình mạng bằng netplan cho một máy trạm dưới đây.",
    "type": "compound",
    "points": 8,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Tên file cấu hình trong lệnh: sudo nano /etc/netplan/____",
        "input": "text",
        "answer": [
          "config.yaml"
        ]
      },
      {
        "prompt": "Dòng gốc của file cấu hình netplan cho trạm làm việc.",
        "input": "text",
        "answer": [
          "network:"
        ]
      },
      {
        "prompt": "Mục khai báo Ethernet trong file cấu hình.",
        "input": "text",
        "answer": [
          "ethernets:"
        ]
      },
      {
        "prompt": "Tên interface của máy trạm.",
        "input": "text",
        "answer": [
          "enp0s8:"
        ]
      },
      {
        "prompt": "Giá trị dhcp4.",
        "input": "text",
        "answer": [
          "false"
        ]
      },
      {
        "prompt": "Địa chỉ IP của interface trong mục addresses.",
        "input": "text",
        "answer": [
          "192.168.1.20/24"
        ]
      },
      {
        "prompt": "Giá trị default route qua trường via.",
        "input": "text",
        "answer": [
          "192.168.1.1"
        ]
      },
      {
        "prompt": "Tham số trong lệnh: sudo netplan ____",
        "input": "text",
        "answer": [
          "apply"
        ]
      }
    ]
  },
  {
    "id": "p123-1",
    "sourceLabel": null,
    "page": 123,
    "source_pages": [
      123
    ],
    "topic": "IP & Static Routing",
    "prompt": "Sau khi hoàn thành cấu hình một router, người quản trị thực hiện kiểm tra kết nối mạng trên router này bằng các command line và xem kết quả. Hãy lựa chọn mục thích hợp trong List và điền vào những chỗ còn trống dưới đây.",
    "type": "compound",
    "points": 6,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Lệnh kiểm tra trạng thái IP forwarding: sudo sysctl ____",
        "input": "text",
        "answer": [
          "net.ipv4.ip_forward"
        ]
      },
      {
        "prompt": "Lệnh bật IP forwarding: sudo sysctl ____",
        "input": "text",
        "answer": [
          "-w net.ipv4.ip_forward=1"
        ]
      },
      {
        "prompt": "Đích trong lệnh ping: ping ____",
        "input": "text",
        "answer": [
          "192.168.3.1"
        ]
      },
      {
        "prompt": "Tham số trong lệnh tracepath -n đến 8.8.8.8.",
        "input": "text",
        "answer": [
          "8.8.8.8"
        ]
      },
      {
        "prompt": "Tham số interface trong lệnh: sudo tcpdump ____",
        "input": "text",
        "answer": [
          "-i enp0s3"
        ]
      },
      {
        "prompt": "Tham số hiển thị trong lệnh tcpdump sau interface enp0s3.",
        "input": "text",
        "answer": [
          "-nv"
        ]
      }
    ]
  },
  {
    "id": "p125-cau-20",
    "sourceLabel": "Câu 20",
    "page": 125,
    "source_pages": [
      125
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Trong giao thức RIPv1, quá trình router xác định các router láng giềng thì gói tin nào được sử dụng?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "RIP Hello",
        "correct": false
      },
      {
        "text": "ICMP Hello",
        "correct": false
      },
      {
        "text": "ICMP Solicitation",
        "correct": true
      },
      {
        "text": "ICMP Advertisement",
        "correct": true
      }
    ]
  },
  {
    "id": "p125-cau-21",
    "sourceLabel": "Câu 21",
    "page": 125,
    "source_pages": [
      125
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Sử dụng môi trường thực hành, xây dựng hệ thống kết nối liên mạng gồm các router R1, R2, R3, Rx và các host H1, H2.\nSơ đồ:\n\nRx -- ... -- R1 ---- R2 ---- R3\n                       /      \\\n            H1: 192.168.1.10/24  H2: 192.168.2.20/24\n\nXem thông tin router Rx thấy có 2 RTE, bỏ qua thông tin next hop:\n- prefix #1, metric: 4\n- prefix #2, metric: 5\n\nprefix #1 và prefix #2 là các địa chỉ mạng chứa H1 và H2.\nNhững nhận định nào đúng sau đây, khi các router trao đổi RTE từ router láng giềng?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-125-cau-21-1.png",
    "explanation": null,
    "options": [
      {
        "text": "Rx nhận từ R1: (prefix #1, metric: 3)",
        "correct": false
      },
      {
        "text": "R1 nhận từ R2: (prefix #1, metric: 0)",
        "correct": true
      },
      {
        "text": "R1 nhận từ R3: (prefix #2, metric: 0)",
        "correct": false
      },
      {
        "text": "R1 nhận từ R2: (prefix #2, metric: 1)",
        "correct": true
      },
      {
        "text": "Rx nhận (prefix #1, metric: 3)",
        "correct": true
      },
      {
        "text": "Rx nhận (prefix #2, metric: 4)",
        "correct": true
      }
    ]
  },
  {
    "id": "p125-cau-22",
    "sourceLabel": "Câu 22",
    "page": 125,
    "source_pages": [
      125,
      126
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Cho sơ đồ mạng gồm các router R và các host H1, H2. Kết nối R1 <--> R2 được xây dựng bằng một trục các router R kết nối đôi một trực tiếp với nhau: R1--R--...--R--R--R2.\n\nSơ đồ:\n\nR1 -- R ---- .... ---- R2 ---- R3\n \\                         /      \\\n  R4 -------------------- R5       H2: 192.168.2.20/24\n                       /\n              H1: 192.168.1.10/24\n\nMột số RIP message trên hệ thống như sau:\n- R3 gửi: (192.168.2.0/24, metric: 0)\n- R2 gửi: (192.168.1.0/24, metric: 0)\n- R1 nhận: (192.168.2.0/24, metric: 3)\n- (192.168.2.0/24, metric: ???? )\n- (192.168.1.0/24, metric: 4)\n- (192.168.1.0/24, metric: 2)",
    "type": "free_response",
    "points": 1,
    "image": "data/images/page-126-cau-22-1.png",
    "explanation": null,
    "options": [

    ],
    "answer": [
      "3"
    ],
    "accepted_answers": [
      "3 router"
    ]
  },
  {
    "id": "p126-cau-23",
    "sourceLabel": "Câu 23",
    "page": 126,
    "source_pages": [
      126
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Trong giao thức RIP, router xác định một RTE từ Control Plane và đưa vào Data Plane vào thời điểm nào?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Mỗi khi router nhận được gói tin RIP",
        "correct": false
      },
      {
        "text": "Mỗi khi router nhận được gói tin IP và xác định được bước nhảy kế tiếp (next hop)",
        "correct": false
      },
      {
        "text": "Khi các giá trị Metric được cập nhật trong Control Plane",
        "correct": true
      },
      {
        "text": "Khi các giá trị Metric được cập nhật trong Data Plane",
        "correct": false
      }
    ]
  },
  {
    "id": "p126-cau-24",
    "sourceLabel": "Câu 24",
    "page": 126,
    "source_pages": [
      126
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Mục tiêu của giao thức RIP là giúp các router tự động liên lạc với nhau để xác định tất cả các đường đi có thể từ một router đến các mạng đích. Ngoài ra còn cho phép tính toán \"khoảng cách\" từ mỗi router đến mạng đích, được đo bằng số router trung gian. Nhận định này đúng hay sai?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": true
      },
      {
        "text": "Sai",
        "correct": false
      }
    ]
  },
  {
    "id": "p126-cau-25",
    "sourceLabel": "Câu 25",
    "page": 126,
    "source_pages": [
      126
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "So sánh routing protocol và routed protocol: routing protocol được các router sử dụng để xây dựng dữ liệu trong Control Plane, routed protocol là giao thức chuyển tiếp gói tin IP dựa trên bảng routing nằm ở Data Plane. Phát biểu này đúng hay sai?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": true
      },
      {
        "text": "Sai",
        "correct": false
      }
    ]
  },
  {
    "id": "p126-cau-26",
    "sourceLabel": "Câu 26",
    "page": 126,
    "source_pages": [
      126,
      127
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Giao thức RIP được gọi là giao thức distance vector bởi vì các router tính toán đường đi tối ưu bằng giải thuật Dijkstra. Kết quả là đường đi tối ưu dựa trên số router trung gian nhỏ nhất. Nhận định này đúng hay sai?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": false
      },
      {
        "text": "Sai",
        "correct": true
      }
    ]
  },
  {
    "id": "p127-cau-27",
    "sourceLabel": "Câu 27",
    "page": 127,
    "source_pages": [
      127
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Sử dụng môi trường giả lập mạng, bắt gói tin giữa các router RIPv2. Hãy cho biết những nhận định nào sau đây là đúng?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "ICMP được gửi unicast giữa các router khi trả lời trực tiếp đến một router",
        "correct": false
      },
      {
        "text": "ICMP được gửi đến địa chỉ 224.0.0.9 khi router muốn tìm kiếm router láng giềng",
        "correct": false
      },
      {
        "text": "RIP được gửi broadcast giữa các router khi router muốn quảng bá sự có mặt của mình",
        "correct": false
      },
      {
        "text": "RIP được gửi multicast giữa các router khi router muốn lan tỏa các RTE trong bảng routing của mình",
        "correct": true
      }
    ]
  },
  {
    "id": "p127-cau-28",
    "sourceLabel": "Câu 28",
    "page": 127,
    "source_pages": [
      127
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Hệ thống có sơ đồ: H1 -- R1 -- (trục các router R) -- R2 -- R3 -- H2.\nXem thông tin data-plane:\n- R3: (192.168.2.0/24, metric: 0)\n- R2: (192.168.1.0/24, metric: 0)\n- R1: (192.168.2.0/24, metric: 4) và (192.168.1.0/24, metric: 4)\n\nHãy cho biết số lượng router R nằm giữa R1 và R2 là bao nhiêu?",
    "type": "free_response",
    "points": 1,
    "image": "data/images/page-127-cau-28-1.png",
    "explanation": null,
    "options": [

    ],
    "answer": [
      "3"
    ],
    "accepted_answers": [
      "3 router"
    ]
  },
  {
    "id": "p127-cau-29",
    "sourceLabel": "Câu 29",
    "page": 127,
    "source_pages": [
      127,
      128
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Sơ đồ kết nối backbone trục.\nXem thông tin mạng đích và metric trong các router, bỏ qua thông tin next hop:\n- R3: (192.168.2.0/24, metric: 0)\n- R2: (192.168.1.0/24, metric: 0) và (192.168.2.0/24, metric: 1)\n- R1: (192.168.2.0/24, metric: 10) và (192.168.1.0/24, metric: 9)\n\nHãy cho biết số lượng router R nằm giữa R1 và R2 là bao nhiêu?",
    "type": "free_response",
    "points": 1,
    "image": "data/images/page-128-cau-29-1.png",
    "explanation": null,
    "options": [

    ],
    "answer": [
      "8"
    ],
    "accepted_answers": [
      "8 router"
    ]
  },
  {
    "id": "p128-cau-30",
    "sourceLabel": "Câu 30",
    "page": 128,
    "source_pages": [
      128
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Khi một kết nối mạng giữa 2 router RIP bị đứt, các router sẽ loan báo và cập nhật lại bảng routing như thế nào?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Router tự động phát hiện kết nối mạng bị đứt và cập nhật bảng routing tức thời",
        "correct": false
      },
      {
        "text": "Quản trị mạng cấu hình lại router RIP để thông báo kết nối mạng không dùng được",
        "correct": false
      },
      {
        "text": "Router tự động (sau một khoảng thời gian định kỳ) lan truyền cập nhật bảng routing",
        "correct": true
      },
      {
        "text": "Tự động lan truyền bảng routing định kỳ, kể cả trường hợp không có kết nối mạng bị đứt",
        "correct": true
      }
    ]
  },
  {
    "id": "p128-cau-31",
    "sourceLabel": "Câu 31",
    "page": 128,
    "source_pages": [
      128
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Trong giao thức RIPv1, khi nhận được yêu cầu tìm kiếm router láng giềng, router RIP trả lời về sự có mặt của mình bằng gói tin nào sau đây?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "RIP Reply",
        "correct": false
      },
      {
        "text": "ICMP Reply",
        "correct": false
      },
      {
        "text": "ICMP Advertisement",
        "correct": true
      },
      {
        "text": "ICMP Solicitation",
        "correct": false
      }
    ]
  },
  {
    "id": "p128-cau-32",
    "sourceLabel": "Câu 32",
    "page": 128,
    "source_pages": [
      128
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Kiểm tra khai báo \"network\" trong cấu hình RIP cho một router có những tác dụng gì?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Thông báo cho các router khác về một network trong hệ thống",
        "correct": false
      },
      {
        "text": "Kết nối router vào network này",
        "correct": false
      },
      {
        "text": "Kích hoạt (enable) kết nối mạng này của router để quảng bá các router khác bằng giao thức RIP",
        "correct": true
      },
      {
        "text": "Tìm kiếm router láng giềng trên local link ứng với kết nối mạng network",
        "correct": true
      }
    ]
  },
  {
    "id": "p130-1",
    "sourceLabel": null,
    "page": 130,
    "source_pages": [
      130
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Trên một đường truyền vật lý kết nối các router có các traffic RIP. Dựa vào thông tin traffic, hãy trả lời các câu hỏi sau đây.",
    "type": "compound",
    "points": 5,
    "image": "data/images/page-130-p130-1-1.png",
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Có bao nhiêu router RIP kết nối với đường truyền vật lý này?",
        "input": "text",
        "answer": [
          "3"
        ]
      },
      {
        "prompt": "Các router RIP kết nối với đường truyền vật lý này được cấu hình các địa chỉ IP theo dải mạng bao nhiêu? Nhập theo cú pháp a.b.c.d/n.",
        "input": "text",
        "answer": [
          "192.168.56.0/24"
        ]
      },
      {
        "prompt": "Router RIP yêu cầu nhận thông tin RIP bằng cách gửi RIP request đến địa chỉ IP nào?",
        "input": "text",
        "answer": [
          "224.0.0.9"
        ]
      },
      {
        "prompt": "Các router RIP trả lời bằng bản tin RIP response gửi trực tiếp (unicast) đến địa chỉ IP của router đã gửi request. IP đó là bao nhiêu?",
        "input": "text",
        "answer": [
          "192.168.56.12"
        ]
      },
      {
        "prompt": "Ngoài việc gửi unicast trực tiếp đến router RIP đã gửi request, các router RIP còn gửi trả lời đến tất cả các router RIP khác trên kết nối vật lý này bằng một IP đặc biệt. IP đó là bao nhiêu?",
        "input": "text",
        "answer": [
          "224.0.0.9"
        ]
      }
    ]
  },
  {
    "id": "p131-1",
    "sourceLabel": null,
    "page": 131,
    "source_pages": [
      131,
      132
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Trên một đường truyền vật lý kết nối các router có các traffic RIP. Mỗi bản tin được gắn với một timestamp. Dựa vào thông tin traffic, hãy trả lời các câu hỏi sau đây.",
    "type": "compound",
    "points": 5,
    "image": "data/images/page-131-p131-1-1.png",
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Hệ thống xuất hiện sự cố đường truyền và cơ chế route poisoning được kích hoạt. Thời điểm đầu tiên lan tỏa thông tin route poisoning có timestamp bao nhiêu?",
        "input": "text",
        "answer": [
          "05:27:25.642964"
        ]
      },
      {
        "prompt": "Router có kết nối mạng gặp sự cố có địa chỉ IP bằng bao nhiêu?",
        "input": "text",
        "answer": [
          "192.168.56.11"
        ]
      },
      {
        "prompt": "Prefix liên quan đến sự cố mạng là gì? Nhập theo cú pháp a.b.c.d/n.",
        "input": "text",
        "answer": [
          "192.168.1.0/24"
        ]
      },
      {
        "prompt": "Traffic ở timestamp cuối cùng có liên quan đến cơ chế route poisoning. Nó liên quan thế nào đến sự cố nói đến ở câu hỏi số 1?",
        "input": "select",
        "answer": [
          "Không liên quan"
        ],
        "options": [
          "Có liên quan",
          "Chính là sự cố nói đến ở câu hỏi số 1",
          "Không liên quan",
          "không đủ thông tin để xác định"
        ],
        "correct": 2
      },
      {
        "prompt": "Traffic ở timestamp đầu tiên (04:58:20.104263) có phải là một thông báo route poisoning không?",
        "input": "select",
        "answer": [
          "Không phải"
        ],
        "options": [
          "Đúng, đó là một thông báo route poisoning",
          "Không phải"
        ],
        "correct": 1
      }
    ]
  },
  {
    "id": "p132-1",
    "sourceLabel": null,
    "page": 132,
    "source_pages": [
      132
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "RFF router mặc định gửi cập nhật các RTE đến router láng giềng theo định kỳ 3 phút. Hãy chọn và điền vào các lệnh cấu hình bên dưới để đổi giá trị mặc định này thành 10 giây.",
    "type": "compound",
    "points": 5,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Lệnh vào môi trường FRRouting: sudo ____",
        "input": "text",
        "answer": [
          "vtysh"
        ]
      },
      {
        "prompt": "Lệnh kiểm tra trạng thái RIP: show ip ____",
        "input": "text",
        "answer": [
          "rip status"
        ]
      },
      {
        "prompt": "Lệnh vào chế độ cấu hình.",
        "input": "text",
        "answer": [
          "configure"
        ]
      },
      {
        "prompt": "Lệnh chọn router trong chế độ config: router ____",
        "input": "text",
        "answer": [
          "rip"
        ]
      },
      {
        "prompt": "Lệnh cấu hình timers trong chế độ config-router: timers ____",
        "input": "text",
        "answer": [
          "basic 10 180 120"
        ]
      }
    ]
  },
  {
    "id": "p134-cau-33",
    "sourceLabel": "Câu 33",
    "page": 134,
    "source_pages": [
      134
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Nhận định sau đúng hay sai? Mô hình OSPF single area giải quyết được nhược điểm cơ bản của mô hình RIP là các việc xác định đường đi tối ưu cho gói tin sẽ được cập nhật theo trạng thái đường truyền. Các gói tin không bị dồn theo một đường đi cố định dẫn đến nghẽn kết nối trong khi đường đi khác đang \"thông thoáng\".",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": true
      },
      {
        "text": "Sai",
        "correct": false
      }
    ]
  },
  {
    "id": "p134-cau-34",
    "sourceLabel": "Câu 34",
    "page": 134,
    "source_pages": [
      134
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Nhận định sau đúng hay sai? RIP sử dụng phương pháp định tuyến dựa trên khoảng cách (distance vector) trong khi OSPF sử dụng phương pháp định tuyến dựa trên trạng thái đường truyền (link state). Cả hai giao thức định tuyến này cùng hướng đến mục tiêu tự động xây dựng bảng routing dựa trên cơ chế router tự động xác định láng giềng bằng ICMP và lan tỏa các thông điệp RIP hoặc OSPF.",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": false
      },
      {
        "text": "Sai",
        "correct": true
      }
    ]
  },
  {
    "id": "p134-cau-35",
    "sourceLabel": "Câu 35",
    "page": 134,
    "source_pages": [
      134
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Địa chỉ IP nào được các router OSPF sử dụng để trao đổi LSA?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "224.0.0.5",
        "correct": true
      },
      {
        "text": "224.0.1.5",
        "correct": false
      },
      {
        "text": "224.0.0.2",
        "correct": false
      },
      {
        "text": "224.0.0.1",
        "correct": false
      }
    ]
  },
  {
    "id": "p134-cau-36",
    "sourceLabel": "Câu 36",
    "page": 134,
    "source_pages": [
      134
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Hãy chọn nhận định đúng.",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "OSPF sử dụng TCP để truyền dữ liệu.",
        "correct": false
      },
      {
        "text": "OSPF sử dụng UDP để truyền dữ liệu.",
        "correct": false
      },
      {
        "text": "OSPF sử dụng mã 98 để vận hành trực tiếp trên tầng IP.",
        "correct": false
      },
      {
        "text": "Không có câu nào đúng trong các câu kể trên.",
        "correct": true
      }
    ]
  },
  {
    "id": "p134-cau-37",
    "sourceLabel": "Câu 37",
    "page": 134,
    "source_pages": [
      134
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Giá trị nào (hoặc những giá trị nào) quyết định đến kết quả quá trình lựa chọn Designated Router trong giao thức OSPF Hello?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "IP Address",
        "correct": false
      },
      {
        "text": "Router ID",
        "correct": true
      },
      {
        "text": "Priority",
        "correct": true
      },
      {
        "text": "Code version",
        "correct": false
      }
    ]
  },
  {
    "id": "p134-cau-38",
    "sourceLabel": "Câu 38",
    "page": 134,
    "source_pages": [
      134
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Nhận định sau đúng hay sai? Giá trị cost của Link State tăng lên tỷ lệ theo tốc độ đường truyền của kết nối mạng tăng lên.",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": false
      },
      {
        "text": "Sai",
        "correct": true
      }
    ]
  },
  {
    "id": "p134-cau-39",
    "sourceLabel": "Câu 39",
    "page": 134,
    "source_pages": [
      134,
      135
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Để thiết lập cost của kết nối mạng trong cấu hình OSPF, trong môi trường thực hành, khai báo nào trong cấu hình interface của router cho phép thiết lập cost=1563?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "bandwidth 64",
        "correct": true
      },
      {
        "text": "ospf cost 1563",
        "correct": true
      },
      {
        "text": "bandwidth 56",
        "correct": false
      },
      {
        "text": "bandwidth 64k",
        "correct": false
      },
      {
        "text": "bandwidth 56k",
        "correct": false
      }
    ]
  },
  {
    "id": "p135-cau-40",
    "sourceLabel": "Câu 40",
    "page": 135,
    "source_pages": [
      135
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Hệ thống kết nối liên mạng có sơ đồ 4 router nối vòng với nhau, và mỗi router nối với 1 business network. Các LSA lan tỏa trong area này bao gồm?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-135-router-ring-diagram.png",
    "explanation": null,
    "options": [
      {
        "text": "4 router-LSA",
        "correct": true
      },
      {
        "text": "8 router-LSA",
        "correct": false
      },
      {
        "text": "12 router-LSA",
        "correct": false
      },
      {
        "text": "1 network-LSA",
        "correct": false
      },
      {
        "text": "4 network-LSA",
        "correct": true
      },
      {
        "text": "8 network-LSA",
        "correct": false
      }
    ]
  },
  {
    "id": "p135-cau-41",
    "sourceLabel": "Câu 41",
    "page": 135,
    "source_pages": [
      135,
      136
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Hệ thống kết nối liên mạng có sơ đồ 4 router nối vòng với nhau, và mỗi router nối với 1 business network. Khi đường kết nối R3 - R4 bị giảm tốc độ còn 50%, các LSA nào được lan truyền trong hệ thống?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-135-router-ring-diagram.png",
    "explanation": null,
    "options": [
      {
        "text": "1 router-LSA",
        "correct": true
      },
      {
        "text": "2 router-LSA",
        "correct": false
      },
      {
        "text": "1 network-LSA",
        "correct": false
      },
      {
        "text": "2 network-LSA",
        "correct": false
      }
    ]
  },
  {
    "id": "p136-cau-42",
    "sourceLabel": "Câu 42",
    "page": 136,
    "source_pages": [
      136
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Hệ thống kết nối liên mạng có sơ đồ 4 router nối vòng với nhau, và mỗi router nối với 1 business network. R4 gặp sự cố nên đường kết nối chiều từ R4 đến R3, R1 đồng thời bị giảm tốc độ còn 50%, chiều ngược lại từ R1, R3 đến R4 không bị ảnh hưởng. Các LSA nào được lan truyền trong hệ thống?",
    "type": "single",
    "points": 1,
    "image": "data/images/page-135-router-ring-diagram.png",
    "explanation": null,
    "options": [
      {
        "text": "1 router-LSA",
        "correct": true
      },
      {
        "text": "2 router-LSA",
        "correct": false
      },
      {
        "text": "1 network-LSA",
        "correct": false
      },
      {
        "text": "2 network-LSA",
        "correct": false
      }
    ]
  },
  {
    "id": "p136-cau-43",
    "sourceLabel": "Câu 43",
    "page": 136,
    "source_pages": [
      136
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Mạng trục backbone và nối 4 router R1, R2, R3, R4 để nối với các mạng nghiệp vụ. Các router khai báo quảng bá thông tin OSPF cho tất cả các mạng mà nó kết nối trực tiếp. Các LSA được quảng bá trong hệ thống là:",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "1 router-LSA",
        "correct": false
      },
      {
        "text": "4 router-LSA",
        "correct": true
      },
      {
        "text": "1 network-LSA",
        "correct": true
      },
      {
        "text": "4 network-LSA",
        "correct": false
      }
    ]
  },
  {
    "id": "p137-cau-44",
    "sourceLabel": "Câu 44",
    "page": 137,
    "source_pages": [
      137
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Trong giao thức OSPF, router sử dụng thành phần nào trong gói tin OSPF để lan tỏa thông tin liên quan đến trạng thái mạng? Hãy chọn 2 câu trả lời đúng.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "OSPF header",
        "correct": false
      },
      {
        "text": "OSPF advertisement",
        "correct": false
      },
      {
        "text": "Router Link State Advertisement (Router-LSA)",
        "correct": true
      },
      {
        "text": "Network Link State Advertisement (Network-LSA)",
        "correct": true
      },
      {
        "text": "Single Area Advertisement",
        "correct": false
      }
    ]
  },
  {
    "id": "p139-1",
    "sourceLabel": null,
    "page": 139,
    "source_pages": [
      139
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Khi một router OSPF tham gia vào hệ thống, nó sử dụng giao thức OSPF Hello để kết nối láng giềng. Dựa vào các thông tin trao đổi, hãy trả lời các câu hỏi sau.",
    "type": "compound",
    "points": 4,
    "image": "data/images/page-139-p139-1-1.png",
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Router láng giềng của router 192.168.1.1 có địa chỉ là gì?",
        "input": "text",
        "answer": [
          "192.168.1.2"
        ]
      },
      {
        "prompt": "Router láng giềng của router 192.168.1.1 có Router-ID là gì?",
        "input": "text",
        "answer": [
          "2.2.2.2"
        ]
      },
      {
        "prompt": "Các router láng giềng trao đổi với nhau bằng phương pháp multicast theo địa chỉ nào?",
        "input": "text",
        "answer": [
          "224.0.0.5"
        ]
      },
      {
        "prompt": "Để giám sát trạng thái kết nối giữa 2 router này, hệ thống sẽ có những LSA nào?",
        "input": "multiple_select",
        "answer": [
          "2 router LSA",
          "1 network LSA"
        ]
      }
    ]
  },
  {
    "id": "p140-1",
    "sourceLabel": null,
    "page": 140,
    "source_pages": [
      140
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "OSPF database của một router có nội dung như trong hình. Hãy phán đoán sơ đồ kiến trúc kết nối mạng của hệ thống.",
    "type": "compound",
    "points": 3,
    "image": "data/images/page-140-p140-1-1.png",
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Hệ thống có bao nhiêu router?",
        "input": "text",
        "answer": [
          "4"
        ]
      },
      {
        "prompt": "Hệ thống có bao nhiêu mạng nghiệp vụ (business network)? Coi mạng nghiệp vụ là mạng chỉ kết nối vào 1 router làm gateway phục vụ các máy trạm làm việc trong mạng nghiệp vụ này.",
        "input": "text",
        "answer": [
          "4"
        ]
      },
      {
        "prompt": "Các router kết nối với nhau như thế nào?",
        "input": "select",
        "answer": [
          "tất cả router cùng kết nối vào một đường trục"
        ],
        "options": [
          "kết nối vòng",
          "kết nối đôi một (point-to-point)",
          "tất cả router cùng kết nối vào một đường trục",
          "không đủ thông tin để xác định sơ đồ kết nối"
        ],
        "correct": 2
      }
    ]
  },
  {
    "id": "p142-cau-45",
    "sourceLabel": "Câu 45",
    "page": 142,
    "source_pages": [
      142
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Trong các LSA sau đây, LSA nào chứa thông tin cho phép xây dựng đồ thị mô phỏng kết nối liên mạng, không quan tâm đến cost các cạnh?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "router-LSA.",
        "correct": false
      },
      {
        "text": "network-LSA",
        "correct": true
      },
      {
        "text": "summary-LSA",
        "correct": false
      },
      {
        "text": "external-LSA",
        "correct": false
      }
    ]
  },
  {
    "id": "p142-cau-46",
    "sourceLabel": "Câu 46",
    "page": 142,
    "source_pages": [
      142
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Sử dụng môi trường thực hành, xây dựng hệ thống OSPF multi area gồm 2 area 0 và 1, kết nối với nhau thông qua ABR là R2. Area 0 có 1 mạng nội vùng 192.168.1.0; Area 1 có 2 mạng nội vùng 192.168.2.0 và 192.168.3.0. Hãy cho biết số lượng các LSA được quảng bá trong từng area là bao nhiêu?",
    "type": "compound",
    "points": 2,
    "image": "data/images/page-142-cau-46-1.png",
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Summary-LSA trong Area 0",
        "input": "text",
        "answer": [
          "2"
        ]
      },
      {
        "prompt": "Summary-LSA trong Area 1",
        "input": "text",
        "answer": [
          "2"
        ]
      }
    ]
  },
  {
    "id": "p142-cau-47",
    "sourceLabel": "Câu 47",
    "page": 142,
    "source_pages": [
      142,
      143
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Hệ thống OSPF multi area gồm router R thuộc Area 0 kết nối prefix N thuộc Area 1 qua ABR1 hoặc ABR2. Hiện tại cost từ R đến prefix N là 150 qua ABR1 và 160 qua ABR2. Area 1 thay đổi trạng thái, ABR1 gửi summary-LSA mới với cost đến N là 55, ABR2 gửi cost đến N là 65. Biết cost từ R đến ABR1 là 100 và đến ABR2 là 80. Hãy cập nhật cost mới từ router R đến prefix N.",
    "type": "free_response",
    "points": 1,
    "image": "data/images/page-143-cau-47-1.png",
    "explanation": null,
    "options": [

    ],
    "answer": [
      "145"
    ],
    "accepted_answers": [

    ]
  },
  {
    "id": "p143-cau-48",
    "sourceLabel": "Câu 48",
    "page": 143,
    "source_pages": [
      143
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Hệ thống OSPF multi area. Kết nối OSPF theo 2 vùng: [Area 1: R1, R2, R3] - [Area 2: R2, R4, R5]. Lựa chọn các nhận định đúng sau đây.",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-143-cau-48-1.png",
    "explanation": null,
    "options": [
      {
        "text": "R4 nhận được router-LSA từ R1",
        "correct": false
      },
      {
        "text": "ABR là R2",
        "correct": true
      },
      {
        "text": "Bảng routing của R4 không xuất hiện các đường đi đến prefix thuộc Area 1",
        "correct": false
      },
      {
        "text": "R5 nhận được summary-LSA từ R2",
        "correct": true
      },
      {
        "text": "R1 và R4 nhận được cùng một summary-LSA gửi từ R2",
        "correct": false
      }
    ]
  },
  {
    "id": "p143-cau-49",
    "sourceLabel": "Câu 49",
    "page": 143,
    "source_pages": [
      143
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Trong mô hình OSPF multi area, LSA nào được lan truyền để cập nhật giá (cost) của đường đi từ một đỉnh đến nút lá của đồ thị?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "router-LSA",
        "correct": false
      },
      {
        "text": "network-LSA",
        "correct": false
      },
      {
        "text": "summary-LSA",
        "correct": true
      },
      {
        "text": "external-LSA",
        "correct": false
      }
    ]
  },
  {
    "id": "p143-cau-50",
    "sourceLabel": "Câu 50",
    "page": 143,
    "source_pages": [
      143,
      144
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Trong giao thức OSPF, LSA nào có thể chứa thông tin trạng thái kết nối mạng?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "router-LSA",
        "correct": true
      },
      {
        "text": "network-LSA",
        "correct": false
      },
      {
        "text": "summary-LSA",
        "correct": true
      },
      {
        "text": "external-LSA",
        "correct": true
      }
    ]
  },
  {
    "id": "p144-cau-51",
    "sourceLabel": "Câu 51",
    "page": 144,
    "source_pages": [
      144
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Khi một router nhận được một Summary-LSA và cập nhật vào LS Database, nó có thực hiện chạy thuật toán tìm đường đi ngắn nhất (SPF) cho các mạng \"ở xa\" nằm trong các area khác hay không?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Có thực hiện",
        "correct": false
      },
      {
        "text": "Không thực hiện",
        "correct": true
      }
    ]
  },
  {
    "id": "p144-cau-52",
    "sourceLabel": "Câu 52",
    "page": 144,
    "source_pages": [
      144
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Nhận định sau đúng hay sai? Trong hệ thống OSPF multi area, các router luôn cập nhật đầy đủ hình trạng mạng và trạng thái các kết nối mạng vào LS Database để mỗi router có thể xây dựng bản đồ đầy đủ của hệ thống.",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": false
      },
      {
        "text": "Sai",
        "correct": true
      }
    ]
  },
  {
    "id": "p144-cau-53",
    "sourceLabel": "Câu 53",
    "page": 144,
    "source_pages": [
      144
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Sử dụng môi trường thực hành, xây dựng hệ thống kết nối liên mạng. Hệ thống OSPF multi area có router R thuộc Area #0 kết nối prefix N thuộc Area #2 qua các router trung gian và ABR. ABR kết nối liên vùng 0-2.\n\nCho biết trong data plane của router R đang lưu trữ cost ngắn nhất đến prefix N là 125. Area #2 xuất hiện thay đổi trạng thái mạng, router-LSA được lan truyền trong Area #2 và kích hoạt summary-LSA tại ABR để lan truyền đến router R với thông số (prefix_N, sum_N = 35). Biết rằng cost hiện tại trong data plane từ R đến ABR là 100. R sẽ cập nhật cost mới đến prefix N với giá trị bao nhiêu?",
    "type": "free_response",
    "points": 1,
    "image": "data/images/page-144-cau-53-1.png",
    "explanation": null,
    "options": [

    ],
    "answer": [
      "135"
    ],
    "accepted_answers": [

    ]
  },
  {
    "id": "p144-cau-54",
    "sourceLabel": "Câu 54",
    "page": 144,
    "source_pages": [
      144,
      145
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Sử dụng môi trường thực hành, xây dựng hệ thống kết nối mạng sử dụng OSPF multi area. Hệ thống gồm 2 area 0 và 1, kết nối với nhau thông qua ABR là R2. Trong area 0 có 1 router nội vùng là R1. Trong area 1 có 1 router nội vùng là R3, cùng với 3 mạng nội vùng kết nối với các router thuộc area 1. Từng router khai báo kích hoạt OSPF trên tất cả các kết nối mạng của nó.\n\nHãy cho biết số lượng các summary-LSA được ABR quảng bá vào area 0 để cung cấp các thông tin network trong area 1.",
    "type": "compound",
    "points": 4,
    "image": "data/images/page-145-cau-54-1.png",
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Khi khởi tạo hệ thống",
        "input": "text",
        "answer": [
          "3"
        ]
      },
      {
        "prompt": "Khi xuất hiện thay đổi trạng thái của net3",
        "input": "text",
        "answer": [
          "1"
        ]
      },
      {
        "prompt": "Khi tốc độ kết nối của net2 tăng dần đều",
        "input": "text",
        "answer": [
          "2"
        ]
      },
      {
        "prompt": "Khi tốc độ kết nối net2 giảm dần đều",
        "input": "text",
        "answer": [
          "1"
        ]
      }
    ]
  },
  {
    "id": "p147-cau-a",
    "sourceLabel": "Câu a",
    "page": 147,
    "source_pages": [
      147
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Sử dụng môi trường thực hành, xây dựng hệ thống kết nối liên mạng có sơ đồ kết nối như hình. Cả 3 router R1, R2, R3 được khai báo sử dụng IGP OSPF và cùng thuộc area 0. Kết quả OSPF tạo nên bảng routing của R1 như trong hình.\n\nR1 kết nối với Internet qua NAT Gateway và khai báo redistribute connected. Nhận định sau đây đúng hay sai?",
    "type": "single",
    "points": 1,
    "image": "data/images/page-147-cau-a-1.png",
    "explanation": null,
    "options": [
      {
        "text": "Khai báo redistribute connected làm thay đổi bảng routing của R1",
        "correct": false
      },
      {
        "text": "Khai báo redistribute connected không làm thay đổi bảng routing của R1",
        "correct": true
      }
    ]
  },
  {
    "id": "p147-cau-b",
    "sourceLabel": "Câu b",
    "page": 147,
    "source_pages": [
      147
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Khai báo redistribute connected trên R1 cập nhật bảng routing trên R2 như trong hình. Dòng \"Destination\" nào được cập nhật thêm vào bảng routing của R2 so với khi không khai báo redistribute connected trên R1? Chỉ nhập vào địa chỉ IP cột \"Destination\".",
    "type": "free_response",
    "points": 1,
    "image": "data/images/page-147-cau-b-1.png",
    "explanation": null,
    "options": [

    ],
    "answer": [
      "10.0"
    ],
    "accepted_answers": [

    ]
  },
  {
    "id": "p147-cau-c",
    "sourceLabel": "Câu c",
    "page": 147,
    "source_pages": [
      147
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Khai báo redistribute connected trên R1 tạo ra bao nhiêu external-LSA lan tỏa vào hệ thống?",
    "type": "free_response",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "answer": [
      "1"
    ],
    "accepted_answers": [

    ]
  },
  {
    "id": "p147-cau-d",
    "sourceLabel": "Câu d",
    "page": 147,
    "source_pages": [
      147,
      148
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Khai báo redistribute connected trên R1 có tác dụng gì? Chọn các phương án đúng.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "lan truyền External LSA 10.0.2.0 vào hệ thống OSPF",
        "correct": true
      },
      {
        "text": "lan truyền các LSA lên kết nối mạng 10.0.2.0 của R1",
        "correct": false
      },
      {
        "text": "thiết lập đường đi đến prefix 10.0.2.0 trong bảng routing của R2 và R3: next hop là R1",
        "correct": true
      },
      {
        "text": "thiết lập default gateway của R2 và R3 là R1",
        "correct": false
      }
    ]
  },
  {
    "id": "p148-cau-e",
    "sourceLabel": "Câu e",
    "page": 148,
    "source_pages": [
      148
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Với khai báo redistribute connected trên R1 cùng với kết quả các bảng routing được tạo ra trên R1 và R2 như các câu trên. Nhận định sau đây đúng hay sai?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "R1 kết nối thành công ra Internet (check bằng lệnh ping 8.8.8.8) thì R2 cũng kết nối thành công ra Internet",
        "correct": false
      },
      {
        "text": "R1 kết nối thành công ra Internet (check bằng lệnh ping 8.8.8.8) nhưng R2 không kết nối thành công ra Internet",
        "correct": true
      }
    ]
  },
  {
    "id": "p148-1",
    "sourceLabel": null,
    "page": 148,
    "source_pages": [
      148
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Khi kết nối OSPF với một hệ thống bên ngoài, router R đóng vai trò là ASBR kết nối trực tiếp với router bên ngoài là Rx. Rx quảng bá 2 prefix Net1 và Net2 đến ASBR và ASBR kích hoạt external-LSA để lan truyền thông tin các prefix này vào trong hệ thống OSPF. Xem bảng routing của các router R1, R2, R3 bên trong hệ thống OSPF, đối với prefix Net1 và Net2, next hop luôn luôn là router ASBR. Nhận định này đúng hay sai?",
    "type": "single",
    "points": 1,
    "image": "data/images/page-148-p148-1-1.png",
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": false
      },
      {
        "text": "Sai",
        "correct": true
      }
    ]
  },
  {
    "id": "p148-2",
    "sourceLabel": null,
    "page": 148,
    "source_pages": [
      148,
      149
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Sử dụng môi trường thực hành, xây dựng hệ thống mạng được kết nối với nhau như hình. Router R kết nối 2 hệ thống mạng sử dụng 2 IGP khác nhau là RIP và OSPF. Trong hệ thống OSPF có 2 prefix được quảng bá là 172.1.x.x/16. Trong hệ thống RIP có 3 prefix được quảng bá là 192.168.x.x/24.\n\nKhai báo redistribute rip trong cấu hình OSPF của router R sẽ có những tác dụng gì?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-148-p148-2-1.png",
    "explanation": null,
    "options": [
      {
        "text": "khai báo hệ thống OSPF được kết nối với một hệ thống ngoài (external) mà hệ thống ngoài này đang sử dụng RIP",
        "correct": true
      },
      {
        "text": "khai báo hệ thống RIP được kết nối với một hệ thống ngoài (external) mà hệ thống ngoài này đang sử dụng OSPF",
        "correct": false
      },
      {
        "text": "lan truyền 1 external-LSA 172.x.0.0/16",
        "correct": false
      },
      {
        "text": "lan truyền 2 external-LSA 172.x.0.0/16",
        "correct": false
      },
      {
        "text": "lan truyền 1 external-LSA 192.168.x.0/24",
        "correct": false
      },
      {
        "text": "lan truyền 2 external-LSA 192.168.x.0/24",
        "correct": false
      },
      {
        "text": "lan truyền 3 external-LSA 192.168.x.0/24",
        "correct": true
      }
    ]
  },
  {
    "id": "p149-1",
    "sourceLabel": null,
    "page": 149,
    "source_pages": [
      149
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "R1 kết nối trực tiếp đến 2 router láng giềng R2 và R3 qua các link (1) và (2). Các router kích hoạt OSPF trên các link (1) và (2). R1 kết nối với GW có địa chỉ 192.168.56.1 để thông sang network 172.21.0.0/16. R1 khai báo static trong bảng routing là đi đến 172.21.0.0/16 thì next hop là 192.168.56.1.\n\nĐể R2, R3 có thể kết nối với mạng 172.21.0.0/16, R1 khai báo OSPF redistribute static. Như vậy, R1 đang nối hệ thống OSPF với một hệ thống ngoài (external) thông qua gateway 192.168.56.1.\n\nKhai báo redistribute static trên R1 có tác dụng gì? Chọn các phương án đúng.",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-149-p149-1-1.png",
    "explanation": null,
    "options": [
      {
        "text": "lan truyền External LSA 192.168.56.0 vào hệ thống OSPF",
        "correct": false
      },
      {
        "text": "lan truyền External LSA 172.21.0.0 vào hệ thống OSPF",
        "correct": true
      },
      {
        "text": "lan truyền summary-LSA vào mạng 172.21.0.0",
        "correct": false
      },
      {
        "text": "thiết lập đường đi đến prefix 192.168.56.0 trong bảng routing của R2: next hop là R1",
        "correct": false
      },
      {
        "text": "thiết lập đường đi đến prefix 172.21.0.0/16 trong bảng routing của R2: next hop là R1",
        "correct": true
      }
    ]
  },
  {
    "id": "p151-1",
    "sourceLabel": null,
    "page": 151,
    "source_pages": [
      151
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Từ khóa nào dùng để khai báo một vùng (area) là totally stub?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "totally stub",
        "correct": false
      },
      {
        "text": "stub totally",
        "correct": false
      },
      {
        "text": "no-summary",
        "correct": true
      },
      {
        "text": "summarize",
        "correct": false
      }
    ]
  },
  {
    "id": "p151-2",
    "sourceLabel": null,
    "page": 151,
    "source_pages": [
      151
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "LSA nào được lan truyền trong OSPF Stub Area? Chọn 3 tùy chọn.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Type 1",
        "correct": true
      },
      {
        "text": "Type 2",
        "correct": true
      },
      {
        "text": "Type 3",
        "correct": true
      },
      {
        "text": "Type 4",
        "correct": false
      },
      {
        "text": "Type 7",
        "correct": false
      }
    ]
  },
  {
    "id": "p151-3",
    "sourceLabel": null,
    "page": 151,
    "source_pages": [
      151
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Cú pháp để khai báo area 3 là dạng totally stub trong môi trường Quagga/FRR là gì?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "area 3 no-summary",
        "correct": false
      },
      {
        "text": "area 3 stub no-summary",
        "correct": true
      },
      {
        "text": "area 3 stub",
        "correct": false
      },
      {
        "text": "area 3 stub summary",
        "correct": false
      }
    ]
  },
  {
    "id": "p151-4",
    "sourceLabel": null,
    "page": 151,
    "source_pages": [
      151
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Cú pháp cấu hình area 10 là loại Stub trong môi trường Quagga/FRR là gì?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "area 10 stub",
        "correct": true
      },
      {
        "text": "router ospf 1",
        "correct": false
      },
      {
        "text": "router ospf id 1",
        "correct": false
      },
      {
        "text": "area 10 stub enable",
        "correct": false
      }
    ]
  },
  {
    "id": "p151-5",
    "sourceLabel": null,
    "page": 151,
    "source_pages": [
      151
    ],
    "topic": "RIP & OSPF nâng cao",
    "prompt": "Các area stub được sử dụng trong OSPF với mục đích:",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "giảm thời gian LSA flooding",
        "correct": false
      },
      {
        "text": "giảm LS database size",
        "correct": false
      },
      {
        "text": "giảm routing table size",
        "correct": false
      },
      {
        "text": "tất cả các ý trên",
        "correct": true
      }
    ]
  },
  {
    "id": "p153-cau-55",
    "sourceLabel": "Câu 55",
    "page": 153,
    "source_pages": [
      153
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Quá trình phát hiện và kết nối láng giềng của các router BGP được thực hiện như thế nào?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Admin phải khai báo địa chỉ IP của từng router láng giềng",
        "correct": true
      },
      {
        "text": "Bằng giao thức ICMP",
        "correct": false
      },
      {
        "text": "Bằng giao thức BGP",
        "correct": false
      },
      {
        "text": "Không có phương án nào kể trên là đúng",
        "correct": false
      }
    ]
  },
  {
    "id": "p153-cau-56",
    "sourceLabel": "Câu 56",
    "page": 153,
    "source_pages": [
      153
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Dựa trên dữ liệu control plane được cung cấp, next hop cho prefix 172.16.0.0/16 trong routing table là:\n\nBGP table version is 20, local router ID is 192.168.156.11, vrf id 0\nDefault local pref 100, local AS 65100\n\nNetwork         Next Hop       Weight   Path\n*> 10.0.0.0/8   0.0.0.0        32768    i\n*> 11.0.0.0/8   192.168.1.2    10       65200 65300 65400 ?\n*. 172.16.0.0/16 192.168.4.2   0        65500 i\n*>               192.168.1.2   10       65200 65300 65400 i",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "192.168.1.2",
        "correct": true
      },
      {
        "text": "10.0.0.0",
        "correct": false
      },
      {
        "text": "192.168.4.2",
        "correct": false
      },
      {
        "text": "11.0.0.0",
        "correct": false
      },
      {
        "text": "Không xác định được",
        "correct": false
      }
    ]
  },
  {
    "id": "p154-cau-57",
    "sourceLabel": "Câu 57",
    "page": 154,
    "source_pages": [
      154
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Một hệ thống có Internet backbone kết nối BGP với tổng prefix là 77.000. Router R kết nối với 2 ISP (ISP #1 và ISP #2), peering với một network khác có 8.000 prefix và mạng OSPF nội bộ có 3.000 prefix.\n\nTính số đường đi trong control plane và data plane của router R.",
    "type": "compound",
    "points": 2,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Tính số đường đi (route) được xây dựng trong control plane của router R:",
        "input": "text",
        "answer": [
          "77*2+8+3"
        ]
      },
      {
        "prompt": "Tính số đường đi trong data plane (routing table) của R:",
        "input": "text",
        "answer": [
          "77+8+3"
        ]
      }
    ]
  },
  {
    "id": "p154-cau-58",
    "sourceLabel": "Câu 58",
    "page": 154,
    "source_pages": [
      154,
      155
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Dựa trên bảng routing và khai báo BGP (export 172.16.0.0/24, redistribute OSPF), các router BGP sẽ loan báo thông tin 2 prefix nào?\n\nDữ liệu control plane của một router BGP:\nKernel IP routing table\nB>* 10.0.0.0/8 [20/0] via 192.168.3.1, enp0s9\nS>* 11.0.0.0/8 [1/0] via 192.168.41.2, enp0s10\nC>* 192.168.3.0/24 is directly connected, enp0s9\nC>* 192.168.41.0/24 is directly connected, enp0s10\nO>* 192.168.42.0/24 [110/200] via 192.168.41.2, enp0s10\n\nKhai báo BGP:\nexport 172.16.0.0/24\nredistribute OSPF",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "10.0.0.0/8",
        "correct": false
      },
      {
        "text": "11.0.0.0/8",
        "correct": false
      },
      {
        "text": "172.16.0.0/24",
        "correct": true
      },
      {
        "text": "192.168.3.0/24",
        "correct": false
      },
      {
        "text": "192.168.41.0/24",
        "correct": false
      },
      {
        "text": "192.168.42.0/24",
        "correct": true
      }
    ]
  },
  {
    "id": "p155-cau-59",
    "sourceLabel": "Câu 59",
    "page": 155,
    "source_pages": [
      155
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Thông tin nào để một router BGP quyết định loan báo thông điệp BGP đến router BGP láng giềng bằng iBGP hay eBGP?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Dựa vào địa chỉ IP láng giềng",
        "correct": false
      },
      {
        "text": "Dựa vào số hiệu cổng kết nối",
        "correct": false
      },
      {
        "text": "Dựa vào AS number khi khai báo router BGP láng giềng",
        "correct": true
      },
      {
        "text": "Dựa vào kết nối IGP giữa các router",
        "correct": false
      }
    ]
  },
  {
    "id": "p155-cau-60",
    "sourceLabel": "Câu 60",
    "page": 155,
    "source_pages": [
      155
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Bảng routing của một router BGP có thể được tính toán lại và cập nhật trong 2 trường hợp nào?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Router nhận được bản ghi iBGP",
        "correct": false
      },
      {
        "text": "Router nhận được bản ghi eBGP",
        "correct": true
      },
      {
        "text": "Router nhận được bản ghi IGP",
        "correct": true
      }
    ]
  },
  {
    "id": "p155-cau-61",
    "sourceLabel": "Câu 61",
    "page": 155,
    "source_pages": [
      155
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Với khai báo BGP:\n\nDữ liệu control plane của một router BGP:\nKernel IP routing table\nB>* 10.0.0.0/8 [20/0] via 192.168.3.1, enp0s9\nS>* 11.0.0.0/8 [1/0] via 192.168.41.2, enp0s10\nC>* 192.168.3.0/24 is directly connected, enp0s9\nC>* 192.168.41.0/24 is directly connected, enp0s10\nO>* 192.168.42.0/24 [110/200] via 192.168.41.2, enp0s10\n\nKhai báo BGP:\nexport 172.16.0.0/24\nredistribute connected\n\nCác router BGP sẽ loan báo thông tin prefix nào?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "10.0.0.0/8",
        "correct": false
      },
      {
        "text": "11.0.0.0/8",
        "correct": false
      },
      {
        "text": "172.16.0.0/24",
        "correct": true
      },
      {
        "text": "192.168.3.0/24",
        "correct": true
      },
      {
        "text": "192.168.41.0/24",
        "correct": true
      },
      {
        "text": "192.168.42.0/24",
        "correct": false
      }
    ]
  },
  {
    "id": "p156-cau-62",
    "sourceLabel": "Câu 62",
    "page": 156,
    "source_pages": [
      156
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Có thể khẳng định đường routing từ một router đến một prefix chính là bằng đường đi qua các router BGP ngược theo thứ tự thông điệp BGP đã đi qua?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": false
      },
      {
        "text": "Sai",
        "correct": true
      }
    ]
  },
  {
    "id": "p156-cau-63",
    "sourceLabel": "Câu 63",
    "page": 156,
    "source_pages": [
      156
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Khi lựa chọn đường đi theo quy tắc policy, ưu tiên nào được các router BGP áp dụng theo mặc định?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Local preference, AS path, multi-exit discriminator",
        "correct": true
      },
      {
        "text": "AS path, local preference, multi-exit discriminator",
        "correct": false
      },
      {
        "text": "AS path, multi-exit discriminator, local preference",
        "correct": false
      },
      {
        "text": "Multi-exit discriminator, AS path, local preference",
        "correct": false
      }
    ]
  },
  {
    "id": "p156-cau-64",
    "sourceLabel": "Câu 64",
    "page": 156,
    "source_pages": [
      156
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Khi nhận được bản ghi eBGP, router sẽ thực hiện 3 công việc nào sau đây?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Cập nhật AS Path",
        "correct": true
      },
      {
        "text": "Chuyển tiếp thông tin cho router BGP láng giềng",
        "correct": true
      },
      {
        "text": "Lan truyền thông tin prefix từ BGP vào nội bộ AS với giao thức IGP",
        "correct": true
      },
      {
        "text": "Tính toán đường đi tối ưu theo thuật toán distance vector hoặc Dijkstra",
        "correct": false
      }
    ]
  },
  {
    "id": "p156-cau-65",
    "sourceLabel": "Câu 65",
    "page": 156,
    "source_pages": [
      156
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "APNIC cung cấp block 221.30.48.0 - 221.30.63.255 cho ISP. ISP cung cấp block 221.30.48.0 - 221.30.50.255 cho My backbone. Những prefix nào được quảng bá lên hệ thống BGP?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "3 block /24",
        "correct": false
      },
      {
        "text": "Một block /23 và một block /24",
        "correct": true
      },
      {
        "text": "Một block /22",
        "correct": false
      },
      {
        "text": "Một block /20",
        "correct": true
      },
      {
        "text": "một block /19",
        "correct": false
      },
      {
        "text": "không có câu trả lời bên trên nào đúng",
        "correct": false
      }
    ]
  },
  {
    "id": "p156-cau-66",
    "sourceLabel": "Câu 66",
    "page": 156,
    "source_pages": [
      156,
      157
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Nhận định sau đúng hay sai? Trong kiến trúc kết nối BGP, các router láng giềng eBGP kết nối trực tiếp, còn các router iBGP có thể kết nối không trực tiếp.",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": true
      },
      {
        "text": "Sai",
        "correct": false
      }
    ]
  },
  {
    "id": "p157-cau-67",
    "sourceLabel": "Câu 67",
    "page": 157,
    "source_pages": [
      157
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Dữ liệu control plane của một router BGP:\nKernel IP routing table\nB>* 10.0.0.0/8 [20/0] via 192.168.3.1, enp0s9\nS>* 11.0.0.0/8 [1/0] via 192.168.41.2, enp0s10\nC>* 192.168.3.0/24 is directly connected, enp0s9\nC>* 192.168.41.0/24 is directly connected, enp0s10\nO>* 192.168.42.0/24 [110/200] via 192.168.41.2, enp0s10\n\nKhai báo BGP:\nexport 172.16.0.0/24\nredistribute static\n\nCác router BGP sẽ loan báo thông tin prefix nào?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "10.0.0.0/8",
        "correct": false
      },
      {
        "text": "11.0.0.0/8",
        "correct": true
      },
      {
        "text": "172.16.0.0/24",
        "correct": true
      },
      {
        "text": "192.168.3.0/24",
        "correct": false
      },
      {
        "text": "192.168.41.0/24",
        "correct": false
      },
      {
        "text": "192.168.42.0/24",
        "correct": false
      }
    ]
  },
  {
    "id": "p157-cau-68",
    "sourceLabel": "Câu 68",
    "page": 157,
    "source_pages": [
      157,
      158
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Dữ liệu control plane của một router BGP như sau. Next hop của prefix 172.16.0.0/16 trong routing table là:\n\nBGP table version is 20, local router ID is 192.168.156.11, vrf id 0\nDefault local pref 100, local AS 65100\n\nNetwork           Next Hop       Weight  Path\n*> 10.0.0.0/8     0.0.0.0        32768   i\n*> 11.0.0.0/8     192.168.1.2    10      65200 65300 65400 ?\n*. 172.16.0.0/16  192.168.4.2    10      65500 i\n*>                 192.168.1.2   10      65200 65300 65400 i",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "10.0.0.0",
        "correct": false
      },
      {
        "text": "192.168.1.2",
        "correct": false
      },
      {
        "text": "192.168.4.2",
        "correct": true
      },
      {
        "text": "11.0.0.0",
        "correct": false
      },
      {
        "text": "không xác định được",
        "correct": false
      }
    ]
  },
  {
    "id": "p158-cau-69",
    "sourceLabel": "Câu 69",
    "page": 158,
    "source_pages": [
      158
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Khi nhận được một thông điệp iBGP chứa thông tin một prefix, router BGP thực hiện hoạt động nào sau đây?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Ghi nhận nội dung và quảng bá prefix này đến router láng giềng tiếp theo",
        "correct": true
      },
      {
        "text": "Cập nhật AS path cho prefix vừa nhận",
        "correct": false
      },
      {
        "text": "Kích hoạt thông tin prefix vừa nhận vào hệ thống các router IGP của AS",
        "correct": false
      },
      {
        "text": "Không làm gì",
        "correct": false
      }
    ]
  },
  {
    "id": "p160-cau-70",
    "sourceLabel": "Câu 70",
    "page": 160,
    "source_pages": [
      160
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Nhân viên của công ty X đi công tác, ngồi tại sân bay và kết nối wifi sân bay để truy nhập Internet. Máy tính cô ấy được tự động cấu hình địa chỉ IP 10.1.2.123 và Gateway 10.0.0.1. Cô ấy kết nối VPN về công ty X theo mô hình host-to-net và nhận được địa chỉ IP 192.168.1.20 với gateway 192.168.1.1. Đồng nghiệp của cô ấy cũng đang đi công tác và kết nối VPN về công ty, và đang trao đổi (chat) với nhân viên này. Chương trình chat cho phép hiện địa chỉ IP của người đang \"nói chuyện\" với mình. Hãy chọn các nhận định đúng sau đây:",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Địa chỉ IP của người đang nói chuyện bị che bởi gateway 10.0.0.1",
        "correct": false
      },
      {
        "text": "Địa chỉ IP của người đang nói chuyện bị che bởi gateway 192.168.1.1",
        "correct": false
      },
      {
        "text": "Địa chỉ IP của người đang nói chuyện nằm cùng mạng với IP của mình",
        "correct": true
      },
      {
        "text": "Địa chỉ IP của người đang nói chuyện là địa chỉ IP của \"đường hầm\" giữa hai trạm làm việc",
        "correct": false
      }
    ]
  },
  {
    "id": "p160-cau-71",
    "sourceLabel": "Câu 71",
    "page": 160,
    "source_pages": [
      160,
      161
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Cho sơ đồ kết nối mạng và hoạt động ICMP Redirect trong hình. Hãy chọn các nhận định đúng.",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-160-cau-71-1.png",
    "explanation": null,
    "options": [
      {
        "text": "Quá trình routing vòng vẫn tiếp diễn nhưng gói tin vẫn gửi đến đích",
        "correct": true
      },
      {
        "text": "Gói tin trả lời từ Network X về máy Host, đi qua G2 và vòng qua G1 rồi mới đến máy Host",
        "correct": false
      },
      {
        "text": "Máy Host gửi gói tin đến Network X phải chuyển tiếp qua G1 vì tại máy Host khai báo G1 là default gateway",
        "correct": true
      },
      {
        "text": "G1 xác định next hop cho gói tin gửi đến Network X là G2 vì nó được khai báo trong bảng routing của G1",
        "correct": true
      }
    ]
  },
  {
    "id": "p161-cau-72",
    "sourceLabel": "Câu 72",
    "page": 161,
    "source_pages": [
      161
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Trong mô hình VPN sử dụng giải pháp IP-in-IP, điều gì xảy ra khi một gói tin được truyền qua tunnel IP-in-IP?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Gói tin được mã hóa bằng SSL/TLS để đảm bảo an toàn.",
        "correct": false
      },
      {
        "text": "Một header IP mới được thêm vào gói tin gốc, tạo ra một tunnel và chuyển gói tin qua mạng Internet.",
        "correct": true
      },
      {
        "text": "Một giao thức định tuyến đặc biệt được sử dụng để định tuyến gói tin đến đích.",
        "correct": false
      },
      {
        "text": "Gói tin được chuyển trực tiếp từ nguồn đến đích với giải thuật mã hóa do tầng ứng dụng quy định.",
        "correct": false
      }
    ]
  },
  {
    "id": "p161-cau-73",
    "sourceLabel": "Câu 73",
    "page": 161,
    "source_pages": [
      161
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Trong mô hình VPN sử dụng giải pháp đường hầm IP-in-IP, các biện pháp bảo mật thông tin nào được triển khai để đảm bảo an toàn cho dữ liệu khi đi qua kết nối đường hầm trên mạng Internet?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "VPN IP-in-IP có thể sử dụng mô hình chứng thực hai yếu tố để tăng cường lớp bảo mật.",
        "correct": false
      },
      {
        "text": "IP-in-IP trong VPN thường kết hợp mã hóa SSL/TLS và giao thức HMAC để đảm bảo tính toàn vẹn và xác thực của dữ liệu.",
        "correct": true
      },
      {
        "text": "Việc sử dụng IP-in-IP trong VPN tự nó đã đảm bảo an toàn cho dữ liệu mà không cần các biện pháp bổ sung.",
        "correct": false
      },
      {
        "text": "Phương pháp chính để bảo vệ an toàn dữ liệu là sử dụng mã hóa end-to-end, với các thuật toán phức tạp như AES trong quá trình truyền dữ liệu qua tunnel.",
        "correct": false
      }
    ]
  },
  {
    "id": "p161-cau-74",
    "sourceLabel": "Câu 74",
    "page": 161,
    "source_pages": [
      161
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Lựa chọn đúng hay sai: gói tin DHCPOFFER được máy chủ DHCP gửi cho client để đề xuất địa chỉ IP và các thông số liên quan như gateway, DNS server.",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": true
      },
      {
        "text": "Sai",
        "correct": false
      }
    ]
  },
  {
    "id": "p161-cau-75",
    "sourceLabel": "Câu 75",
    "page": 161,
    "source_pages": [
      161
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "So sánh mô hình Customer Provision VPN và Provider Provision VPN, hãy chọn các phương án đúng:",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Customer Provision VPN và Provider Provision VPN đều tập trung vào việc cung cấp dịch vụ VPN cho người dùng.",
        "correct": true
      },
      {
        "text": "Một mô hình đặc trưng bởi việc khách hàng tự quản lý và duy trì kết nối VPN của mình, trong khi mô hình kia là do nhà cung cấp dịch vụ quản lý.",
        "correct": true
      },
      {
        "text": "Customer Provision VPN thường sử dụng giao thức routing riêng, trong khi Provider Provision VPN thường sử dụng giao thức routing chuẩn.",
        "correct": false
      },
      {
        "text": "Provider Provision VPN được xem xét là giải pháp linh hoạt hơn, trong khi Customer Provision VPN thường được chọn để tối ưu hóa hiệu suất.",
        "correct": false
      }
    ]
  },
  {
    "id": "p162-cau-76",
    "sourceLabel": "Câu 76",
    "page": 162,
    "source_pages": [
      162
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Chọn các nhận định đúng dưới đây về mạng nội bộ (private network):",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Là một mạng LAN",
        "correct": false
      },
      {
        "text": "Là một Autonomous System (AS)",
        "correct": false
      },
      {
        "text": "Sử dụng địa chỉ IP private khi kết nối Internet",
        "correct": true
      },
      {
        "text": "Tách rời khỏi Internet để đảm bảo an toàn",
        "correct": false
      },
      {
        "text": "Phục vụ các hoạt động nghiệp vụ trên mạng của một tổ chức",
        "correct": true
      }
    ]
  },
  {
    "id": "p162-cau-77",
    "sourceLabel": "Câu 77",
    "page": 162,
    "source_pages": [
      162
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Cơ chế nào sau đây có thể hỗ trợ trạm làm việc tìm được đúng DHCP server khi tham gia kết nối vào mạng nội bộ để tránh nhận được các thông tin cấu hình sai (chọn các câu trả lời đúng):",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "DHCP kết hợp với hệ thống khóa công khai của người sử dụng (PKI)",
        "correct": false
      },
      {
        "text": "IP security",
        "correct": false
      },
      {
        "text": "DHCP server cấu hình sẵn trong trạm làm việc",
        "correct": false
      },
      {
        "text": "Danh sách máy chủ DHCP giả mạo (blacklist DHCP)",
        "correct": false
      },
      {
        "text": "Không có cơ chế nào. DHCP được thiết kế không tính đến việc tránh giả mạo máy chủ",
        "correct": true
      }
    ]
  },
  {
    "id": "p162-cau-78",
    "sourceLabel": "Câu 78",
    "page": 162,
    "source_pages": [
      162
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Một người sử dụng máy tính xách tay kết nối WIFI tại một cửa hàng cafe internet. Sau khi kết nối WIFI, người sử dụng mở trình duyệt Web nhưng không truy nhập được đến trang web www.hust.edu.vn. Người sử dụng mở terminal và kiểm tra kết nối đến máy chủ Web bằng cách chạy lệnh ping www.hust.edu.vn thì có kết quả:\n\nping www.hust.edu.vn\nPinging hust.edu.vn [202.191.57.199] with 32 bytes of data:\nReply from 202.191.57.199: bytes=32 time=2ms TTL=60\nReply from 202.191.57.199: bytes=32 time=3ms TTL=60\nReply from 202.191.57.199: bytes=32 time=4ms TTL=60\n\nTình huống như trên có thể đưa ra các nhận định nào sau đây?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Kết nối WIFI không thành công",
        "correct": false
      },
      {
        "text": "ping vào www.hust.edu.vn thấy thành công, có nghĩa là đường truyền từ máy client đến máy chủ web thông suốt",
        "correct": true
      },
      {
        "text": "Có thể dịch vụ DNS đang không hoạt động",
        "correct": false
      },
      {
        "text": "Đường truyền thông mà truy nhập trang web www.hust.edu.vn không được thì có thể dịch vụ trang web đang không hoạt động",
        "correct": true
      }
    ]
  },
  {
    "id": "p162-cau-79",
    "sourceLabel": "Câu 79",
    "page": 162,
    "source_pages": [
      162
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Để kết nối Internet, mạng nội bộ sử dụng một thiết bị có tên là (hãy nhập text tiếng Anh, chữ thường):",
    "type": "free_response",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "answer": [
      "ルータ"
    ],
    "accepted_answers": [

    ]
  },
  {
    "id": "p163-cau-80",
    "sourceLabel": "Câu 80",
    "page": 163,
    "source_pages": [
      163
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Mạng nội bộ của một tổ chức ở Việt Nam kết nối Internet thông qua một ISP bằng những phương án khả thi nào sau đây?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Như một AS nối vào Internet backbone tier 1",
        "correct": false
      },
      {
        "text": "Như một prefix của ISP, được ISP export đến các AS backbone Internet",
        "correct": true
      },
      {
        "text": "Như một AS kết nối BGP với ISP",
        "correct": true
      },
      {
        "text": "Như một mạng LAN độc lập (tự chủ admin) và kết nối với backbone của ISP bằng một router",
        "correct": true
      }
    ]
  },
  {
    "id": "p163-cau-81",
    "sourceLabel": "Câu 81",
    "page": 163,
    "source_pages": [
      163
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Khi một trạm kết nối vào mạng nội bộ, nó gửi yêu cầu đến DHCP server xin cấp địa chỉ IP. Máy chủ DHCP được xác định thế nào để nhận yêu cầu DHCP từ máy trạm?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Địa chỉ DHCP server được cấu hình trước trong máy trạm",
        "correct": false
      },
      {
        "text": "Gói tin DHCP được IP broadcast đến toàn bộ hệ thống mạng nội bộ",
        "correct": false
      },
      {
        "text": "Gói tin DHCP được broadcast ở tầng data link đến toàn bộ broadcast zone tầng 2",
        "correct": true
      },
      {
        "text": "Gói tin DHCP được multicast đến các DHCP server theo dải địa chỉ IP multicast",
        "correct": true
      }
    ]
  },
  {
    "id": "p163-cau-82",
    "sourceLabel": "Câu 82",
    "page": 163,
    "source_pages": [
      163
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Nhân viên của công ty X đi công tác, ngồi tại sân bay và kết nối wifi sân bay để truy nhập Internet. Máy tính cô ấy được tự động cấu hình địa chỉ IP 10.1.2.123 và Gateway 10.0.0.1. Cô ấy kết nối VPN về công ty X theo mô hình host-to-net và nhận được địa chỉ IP 192.168.1.20. Đồng nghiệp của cô ấy cũng đang đi công tác và kết nối VPN về công ty, trao đổi (chat) với nhân viên này. Trong chương trình \"chat\", đồng nghiệp \"nhìn thấy\" nhân viên đang kết nối tại địa chỉ 10.1.2.123. Nhận định trên đúng hay sai?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": false
      },
      {
        "text": "Sai",
        "correct": true
      }
    ]
  },
  {
    "id": "p163-cau-83",
    "sourceLabel": "Câu 83",
    "page": 163,
    "source_pages": [
      163
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Cấu hình các Internet gateway và default gateway của một mạng nội bộ được triển khai thế nào? (chọn các câu trả lời đúng):",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Được quy hoạch dựa theo sơ đồ kết nối mạng nội bộ và phù hợp với kết nối ra Internet",
        "correct": true
      },
      {
        "text": "Là một router BGP để nối mạng nội bộ với các mạng bên ngoài",
        "correct": false
      },
      {
        "text": "Được thiết lập cấu hình trên từng trạm làm việc",
        "correct": true
      },
      {
        "text": "Có thể được thiết lập chung cho toàn bộ trạm thông qua dịch vụ DHCP",
        "correct": true
      },
      {
        "text": "Luôn đóng vai trò là bước nhảy đầu tiên (First-Hop Router) khi một trạm gửi gói tin IP ra Internet",
        "correct": false
      }
    ]
  },
  {
    "id": "p163-cau-84",
    "sourceLabel": "Câu 84",
    "page": 163,
    "source_pages": [
      163
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "DHCP có thể cung cấp cấu hình cố định địa chỉ IP cho máy trạm dựa trên địa chỉ MAC được không?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Có thể",
        "correct": true
      },
      {
        "text": "Không thể",
        "correct": false
      }
    ]
  },
  {
    "id": "p165-cau-hoi-a-1",
    "sourceLabel": "Câu hỏi (a)",
    "page": 165,
    "source_pages": [
      165
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Trong bài thực hành, hệ thống mạng riêng gồm 2 máy trạm A, B và router R1 được giả lập bằng VirtualBox trên máy host và kết nối Internet thông qua máy host bằng NAT. Máy host cũng được kết nối Internet bằng NAT. Các trạm A và B thực hiện 2 phiên truyền thông ping 8.8.8.8 đồng thời đến Google.\n\nSơ đồ:\n192.168.1.25\nB ---------\\ 10.0.0.15           203.162.15.38             8.8.8.8\n            R1 -------- Host -------- gateway -------- (Internet) -------- Google\nA ---------/             192.168.1.15\n192.168.1.20\n\nCùng một thời điểm, các lệnh ping trên máy A và B cùng gửi ICMP Echo request đến máy Google. Máy Google phân biệt 2 gói tin ICMP này từ A và B bằng cách nào?",
    "type": "single",
    "points": 1,
    "image": "data/images/page-165-cau-hoi-a-1.png",
    "explanation": null,
    "options": [
      {
        "text": "dựa vào địa chỉ đích của gói tin IP",
        "correct": false
      },
      {
        "text": "dựa vào địa chỉ nguồn của gói tin IP",
        "correct": false
      },
      {
        "text": "dựa vào đường đi qua các máy trung gian",
        "correct": false
      },
      {
        "text": "không phân biệt được theo các yếu tố trên",
        "correct": true
      }
    ]
  },
  {
    "id": "p165-cau-hoi-b-1",
    "sourceLabel": "Câu hỏi (b)",
    "page": 165,
    "source_pages": [
      165
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Chức năng NAT đang được vận hành trên các máy nào trong hệ thống?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-165-cau-hoi-a-1.png",
    "explanation": null,
    "options": [
      {
        "text": "A và B",
        "correct": false
      },
      {
        "text": "R1",
        "correct": true
      },
      {
        "text": "Host",
        "correct": true
      },
      {
        "text": "gateway Internet",
        "correct": true
      },
      {
        "text": "Google server",
        "correct": false
      }
    ]
  },
  {
    "id": "p165-cau-hoi-c-1",
    "sourceLabel": "Câu hỏi (c)",
    "page": 165,
    "source_pages": [
      165
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Các máy A, B và Host có địa chỉ IP thuộc cùng dải net id là 192.168.1.0/24. Khi máy A gửi gói tin broadcast đến địa chỉ 192.168.1.255 thì các máy nào nhận được?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-165-cau-hoi-a-1.png",
    "explanation": null,
    "options": [
      {
        "text": "B",
        "correct": true
      },
      {
        "text": "R1",
        "correct": true
      },
      {
        "text": "Host",
        "correct": false
      },
      {
        "text": "gateway Internet",
        "correct": false
      },
      {
        "text": "Google server",
        "correct": false
      }
    ]
  },
  {
    "id": "p165-cau-hoi-d-1",
    "sourceLabel": "Câu hỏi (d)",
    "page": 165,
    "source_pages": [
      165
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Gói tin ICMP Echo Reply được gửi Google về đến máy R1 trong các lệnh ping trên máy A và B có địa chỉ nguồn và đích là:",
    "type": "single",
    "points": 1,
    "image": "data/images/page-165-cau-hoi-a-1.png",
    "explanation": null,
    "options": [
      {
        "text": "nguồn: 8.8.8.8, đích: 192.168.1.20",
        "correct": false
      },
      {
        "text": "nguồn: 8.8.8.8, đích: 10.0.0.15",
        "correct": true
      },
      {
        "text": "nguồn: 8.8.8.8, đích: 192.168.1.25",
        "correct": false
      },
      {
        "text": "nguồn: 8.8.8.8, đích: 192.168.1.15",
        "correct": false
      }
    ]
  },
  {
    "id": "p166-cau-hoi-e-1",
    "sourceLabel": "Câu hỏi (e)",
    "page": 165,
    "source_pages": [
      165,
      166
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Gói tin ICMP Echo Reply được gửi Google về đến máy Host trong các lệnh ping trên máy A và B có địa chỉ nguồn và đích là:",
    "type": "single",
    "points": 1,
    "image": "data/images/page-165-cau-hoi-a-1.png",
    "explanation": null,
    "options": [
      {
        "text": "nguồn: 8.8.8.8, đích: 192.168.1.25",
        "correct": false
      },
      {
        "text": "nguồn: 8.8.8.8, đích: 192.168.1.15",
        "correct": true
      },
      {
        "text": "nguồn: 8.8.8.8, đích: 10.0.0.15",
        "correct": false
      },
      {
        "text": "nguồn: 8.8.8.8, đích: 192.168.1.20",
        "correct": false
      }
    ]
  },
  {
    "id": "p166-cau-hoi-a-2",
    "sourceLabel": "Câu hỏi (a)",
    "page": 166,
    "source_pages": [
      166
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Một tổ chức có 2 office ở 2 thành phố khác nhau. Các mạng private của 2 office này kết nối Internet bằng 2 NAT gateway R1 và R2. Ngoài ra, 2 office này được cấu hình VPN net-to-net theo kỹ thuật IP tunneling.\n\nSơ đồ:\n192.168.1.25/24                         10.10.1.25/24\nB --------\\                         /---------- C\n          R1 (NAT) ---- Internet ---- R2 (NAT)\nA --------/                         \\---------- D\n192.168.1.20/24                         10.10.1.20/24\n\nĐịa chỉ IP public của R1 và R2 lần lượt là 203.162.0.11 và 210.126.15.34.\n\nQui hoạch địa chỉ IP nội bộ của các gateway có thể là:",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-166-cau-hoi-a-1.png",
    "explanation": null,
    "options": [
      {
        "text": "R1: 10.10.1.1/24, R2: 192.168.1.1/24",
        "correct": false
      },
      {
        "text": "R2: 10.10.1.1/24, R1: 192.168.1.1/24",
        "correct": true
      },
      {
        "text": "R2: 10.10.0.1/16, R1: 192.168.0.1/16",
        "correct": true
      },
      {
        "text": "không cấu hình, để ISP cấp địa chỉ IP động",
        "correct": false
      }
    ]
  },
  {
    "id": "p166-cau-hoi-b-2",
    "sourceLabel": "Câu hỏi (b)",
    "page": 166,
    "source_pages": [
      166
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Hãy cho biết địa chỉ IP của gói tin khi trạm A nhận dữ liệu từ trạm C qua VPN.",
    "type": "single",
    "points": 1,
    "image": "data/images/page-166-cau-hoi-a-1.png",
    "explanation": null,
    "options": [
      {
        "text": "nguồn: 192.168.1.20, đích: 10.10.1.25",
        "correct": false
      },
      {
        "text": "nguồn: 10.10.1.25, đích: 192.168.1.20",
        "correct": true
      },
      {
        "text": "nguồn: 210.126.15.34, đích: 203.162.0.11",
        "correct": false
      },
      {
        "text": "nguồn: 203.162.0.11, đích: 210.126.15.34",
        "correct": false
      }
    ]
  },
  {
    "id": "p166-cau-hoi-c-2",
    "sourceLabel": "Câu hỏi (c)",
    "page": 166,
    "source_pages": [
      166
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Hacker ngồi ngoài office của công ty đang nghe lén dữ liệu A đang gửi cho C. Hãy cho biết địa chỉ IP của gói tin mà hacker nhận được.",
    "type": "single",
    "points": 1,
    "image": "data/images/page-166-cau-hoi-a-1.png",
    "explanation": null,
    "options": [
      {
        "text": "nguồn: 10.10.1.25, đích: 192.168.1.20",
        "correct": false
      },
      {
        "text": "nguồn: 203.162.0.11, đích: 210.126.15.34",
        "correct": true
      },
      {
        "text": "nguồn: 210.126.15.34, đích: 203.162.0.11",
        "correct": false
      },
      {
        "text": "nguồn: 192.168.1.20, đích: 10.10.1.25",
        "correct": false
      }
    ]
  },
  {
    "id": "p166-cau-hoi-d-2",
    "sourceLabel": "Câu hỏi (d)",
    "page": 166,
    "source_pages": [
      166,
      167
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Các office cung cấp VPN host-to-net để nhân viên có thể làm việc từ xa. Các gateway R1 và R2 có thêm vai trò là Access server/VPN server và sử dụng giải pháp IP tunneling. Điều gì xảy ra khi máy X trên Internet truy nhập VPN của office #1 và kết nối đến máy C tại office #2?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-166-cau-hoi-a-1.png",
    "explanation": null,
    "options": [
      {
        "text": "X nhận địa chỉ local 192.168.1.x khi tham gia VPN với office #1",
        "correct": true
      },
      {
        "text": "X nhận địa chỉ local 10.10.1.x khi kết nối VPN với C tại office #2",
        "correct": false
      },
      {
        "text": "gói tin gửi từ X đến C được đi vòng qua R1 và R2",
        "correct": true
      },
      {
        "text": "tồn tại một gói tin IP 3 lớp được truyền trên Internet (IP trong IP và trong một IP khác nữa)",
        "correct": true
      }
    ]
  },
  {
    "id": "p167-cau-hoi-e-2",
    "sourceLabel": "Câu hỏi (e)",
    "page": 167,
    "source_pages": [
      167
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "A và B chia sẻ một số thư mục và máy in trong mạng nội bộ của office #1. Máy C và D có thể truy nhập đến các tài nguyên này thông qua VPN đã thiết lập giữa 2 office hay không?",
    "type": "single",
    "points": 1,
    "image": "data/images/page-166-cau-hoi-a-1.png",
    "explanation": null,
    "options": [
      {
        "text": "Có thể",
        "correct": false
      },
      {
        "text": "Không thể",
        "correct": true
      }
    ]
  },
  {
    "id": "p167-cau-hoi-a-3",
    "sourceLabel": "Câu hỏi (a)",
    "page": 167,
    "source_pages": [
      167
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Trong bài thực hành, một hệ thống mạng riêng gồm máy trạm A và router R1 được giả lập bằng VirtualBox trên máy host kết nối Internet (thông qua máy host) bằng NAT. Máy host cũng được kết nối Internet bằng NAT. Máy A thực hiện một phiên truyền thông ping 8.8.8.8 đến máy chủ Google.\n\nSơ đồ:\n             10.0.0.15          203.162.15.38           8.8.8.8\nA ---------- R1 ---- Host ------- gateway ---- (Internet) ---- Google\n192.168.1.20        192.168.1.15\n\nĐịa chỉ máy A (máy ảo) và địa chỉ máy Host (máy thật) cùng dải địa chỉ IP private 192.168.1.0/24. Như vậy là cấu hình sai phải không?",
    "type": "single",
    "points": 1,
    "image": "data/images/page-167-cau-hoi-a-1.png",
    "explanation": null,
    "options": [
      {
        "text": "Đúng. Cấu hình sai, cần đổi máy A sang địa chỉ IP khác cho phù hợp",
        "correct": false
      },
      {
        "text": "Không phải. Hệ thống vẫn chạy với cấu hình này",
        "correct": true
      }
    ]
  },
  {
    "id": "p167-cau-hoi-b-3",
    "sourceLabel": "Câu hỏi (b)",
    "page": 167,
    "source_pages": [
      167
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Máy trạm A kết nối Internet cần được khai báo gateway. Địa chỉ gateway nào phù hợp?",
    "type": "single",
    "points": 1,
    "image": "data/images/page-167-cau-hoi-a-1.png",
    "explanation": null,
    "options": [
      {
        "text": "10.0.0.15",
        "correct": false
      },
      {
        "text": "203.162.15.38",
        "correct": false
      },
      {
        "text": "192.168.1.1",
        "correct": true
      },
      {
        "text": "192.168.1.15",
        "correct": false
      }
    ]
  },
  {
    "id": "p167-cau-hoi-c-3",
    "sourceLabel": "Câu hỏi (c)",
    "page": 167,
    "source_pages": [
      167
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Gói tin ICMP Echo Request được gửi từ lệnh ping trên máy A đến máy Google có địa chỉ nguồn và đích là:",
    "type": "single",
    "points": 1,
    "image": "data/images/page-167-cau-hoi-a-1.png",
    "explanation": null,
    "options": [
      {
        "text": "nguồn: 192.168.1.20, đích: 10.0.0.15",
        "correct": false
      },
      {
        "text": "nguồn: 10.0.0.15, đích: 8.8.8.8",
        "correct": false
      },
      {
        "text": "nguồn: 192.168.1.20, đích: 8.8.8.8",
        "correct": true
      },
      {
        "text": "nguồn: 192.168.1.20, đích: 192.168.1.15",
        "correct": false
      }
    ]
  },
  {
    "id": "p168-cau-hoi-d-3",
    "sourceLabel": "Câu hỏi (d)",
    "page": 168,
    "source_pages": [
      168
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Gói tin ICMP Echo Request nhận được trên máy Google trong lệnh ping từ máy A có địa chỉ nguồn và đích là:",
    "type": "single",
    "points": 1,
    "image": "data/images/page-167-cau-hoi-a-1.png",
    "explanation": null,
    "options": [
      {
        "text": "nguồn: 203.162.15.38, đích: 8.8.8.8",
        "correct": true
      },
      {
        "text": "nguồn: 192.168.1.15, đích: 8.8.8.8",
        "correct": false
      },
      {
        "text": "nguồn: 192.168.1.20, đích: 8.8.8.8",
        "correct": false
      },
      {
        "text": "nguồn: 10.0.0.15, đích: 8.8.8.8",
        "correct": false
      }
    ]
  },
  {
    "id": "p168-cau-hoi-e-3",
    "sourceLabel": "Câu hỏi (e)",
    "page": 168,
    "source_pages": [
      168
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Gói tin ICMP Echo Request khi đi ra khỏi R1 trong lệnh ping từ máy A có địa chỉ nguồn và đích là:",
    "type": "single",
    "points": 1,
    "image": "data/images/page-167-cau-hoi-a-1.png",
    "explanation": null,
    "options": [
      {
        "text": "nguồn: 192.168.1.20, đích: 8.8.8.8",
        "correct": false
      },
      {
        "text": "nguồn: 192.168.1.15, đích: 8.8.8.8",
        "correct": false
      },
      {
        "text": "nguồn: 203.162.15.38, đích: 8.8.8.8",
        "correct": false
      },
      {
        "text": "nguồn: 10.0.0.15, đích: 8.8.8.8",
        "correct": true
      }
    ]
  },
  {
    "id": "p168-cau-hoi-f-3",
    "sourceLabel": "Câu hỏi (f)",
    "page": 168,
    "source_pages": [
      168
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Gói tin ICMP Echo Reply gửi từ Google trong lệnh ping từ máy A khi đi đến Internet gateway có địa chỉ nguồn và đích là:",
    "type": "single",
    "points": 1,
    "image": "data/images/page-167-cau-hoi-a-1.png",
    "explanation": null,
    "options": [
      {
        "text": "nguồn: 8.8.8.8, đích: 192.168.1.15",
        "correct": false
      },
      {
        "text": "nguồn: 8.8.8.8, đích: 192.168.1.20",
        "correct": false
      },
      {
        "text": "nguồn: 8.8.8.8, đích: 10.0.0.15",
        "correct": false
      },
      {
        "text": "nguồn: 8.8.8.8, đích: 203.162.15.38",
        "correct": true
      }
    ]
  },
  {
    "id": "p168-cau-hoi-g-3",
    "sourceLabel": "Câu hỏi (g)",
    "page": 168,
    "source_pages": [
      168
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Gói tin ICMP Echo Reply gửi từ Google trong lệnh ping từ máy A khi đi đến máy R1 có địa chỉ nguồn và đích là:",
    "type": "single",
    "points": 1,
    "image": "data/images/page-167-cau-hoi-a-1.png",
    "explanation": null,
    "options": [
      {
        "text": "nguồn: 8.8.8.8, đích: 192.168.1.20",
        "correct": false
      },
      {
        "text": "nguồn: 8.8.8.8, đích: 203.162.15.38",
        "correct": false
      },
      {
        "text": "nguồn: 8.8.8.8, đích: 10.0.0.15",
        "correct": true
      },
      {
        "text": "nguồn: 8.8.8.8, đích: 192.168.1.15",
        "correct": false
      }
    ]
  },
  {
    "id": "p168-cau-hoi-h-3",
    "sourceLabel": "Câu hỏi (h)",
    "page": 168,
    "source_pages": [
      168
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Gói tin ICMP Echo Reply gửi từ Google trong lệnh ping từ máy A khi đi đến máy A có địa chỉ nguồn và đích là:",
    "type": "single",
    "points": 1,
    "image": "data/images/page-167-cau-hoi-a-1.png",
    "explanation": null,
    "options": [
      {
        "text": "nguồn: 8.8.8.8, đích: 203.162.15.38",
        "correct": false
      },
      {
        "text": "nguồn: 8.8.8.8, đích: 192.168.1.20",
        "correct": true
      },
      {
        "text": "nguồn: 8.8.8.8, đích: 10.0.0.15",
        "correct": false
      },
      {
        "text": "nguồn: 8.8.8.8, đích: 192.168.1.15",
        "correct": false
      }
    ]
  },
  {
    "id": "p169-true-false-1",
    "sourceLabel": null,
    "page": 169,
    "source_pages": [
      169
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Cho sơ đồ kết nối mạng và các hoạt động đánh số từ 1 đến 4 trong hình. Các hoạt động này là kết quả của lệnh:\n\n$ ping 203.162.0.11\nPING 203.162.0.11 56(84) bytes of data.\nFrom 10.0.0.1: icmp_seq=1 Redirect Host(New nexthop: a.b.c.d)\n64 bytes from 203.162.0.11: icmp_seq=1 ttl=62 time=4.24 ms\nFrom 10.0.0.1: icmp_seq=1 Redirect Host(New nexthop: a.b.c.d)\n64 bytes from 203.162.0.11: icmp_seq=2 ttl=62 time=5.05 ms\n\nHãy lựa chọn Đúng/Sai cho các nhận định sau đây.",
    "type": "compound",
    "points": 5,
    "image": "data/images/page-169-true-false-1.png",
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Giá trị của a.b.c.d là 10.0.0.1.",
        "input": "select",
        "options": [
          "Đúng",
          "Sai"
        ],
        "correct": 1,
        "answer": [
          "Sai"
        ]
      },
      {
        "prompt": "Gói tin số 1 trong hình vẽ là ICMP Echo Request có địa chỉ nguồn là 10.0.0.100 và đích là 203.162.0.11.",
        "input": "select",
        "options": [
          "Đúng",
          "Sai"
        ],
        "correct": 0,
        "answer": [
          "Đúng"
        ]
      },
      {
        "prompt": "Gói tin số 4 và gói tin số 1 là giống nhau.",
        "input": "select",
        "options": [
          "Đúng",
          "Sai"
        ],
        "correct": 0,
        "answer": [
          "Đúng"
        ]
      },
      {
        "prompt": "Gói tin ICMP Echo Reply không được thể hiện trên hình vẽ.",
        "input": "select",
        "options": [
          "Đúng",
          "Sai"
        ],
        "correct": 0,
        "answer": [
          "Đúng"
        ]
      },
      {
        "prompt": "ICMP Redirect thông báo đang có hiện tượng routing đi vòng. Để loại bỏ tình huống này, cần thêm một gateway nữa vào routing table của máy Host.",
        "input": "select",
        "options": [
          "Đúng",
          "Sai"
        ],
        "correct": 0,
        "answer": [
          "Đúng"
        ]
      }
    ]
  },
  {
    "id": "p171-cau-85",
    "sourceLabel": "Câu 85",
    "page": 171,
    "source_pages": [
      171
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Để cấm các máy trạm trong private network sử dụng DNS trên public (như là 8.8.8.8) mà phải dùng DNS server nội bộ thì sử dụng phương pháp nào?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "DHCP thiết lập tự động DNS server",
        "correct": false
      },
      {
        "text": "Firewall cấm cổng outbound 53 cho vùng các máy trạm",
        "correct": true
      },
      {
        "text": "Firewall cấm cổng inbound 53 tới vùng các máy trạm",
        "correct": false
      },
      {
        "text": "Xử lý cấu hình liên quan DNS tại các switch vùng máy trạm",
        "correct": true
      }
    ]
  },
  {
    "id": "p171-cau-86",
    "sourceLabel": "Câu 86",
    "page": 171,
    "source_pages": [
      171
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Kiểu bản ghi nào gắn với chức năng Reverse DNS?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "SRV record",
        "correct": false
      },
      {
        "text": "SPF record",
        "correct": false
      },
      {
        "text": "AAAA record",
        "correct": false
      },
      {
        "text": "PTR record",
        "correct": true
      },
      {
        "text": "TXT record",
        "correct": false
      }
    ]
  },
  {
    "id": "p171-cau-87",
    "sourceLabel": "Câu 87",
    "page": 171,
    "source_pages": [
      171
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Đâu là từ khóa để khai báo domain alias trong dịch vụ DNS?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "NS",
        "correct": false
      },
      {
        "text": "MX",
        "correct": false
      },
      {
        "text": "PTR",
        "correct": false
      },
      {
        "text": "CNAME",
        "correct": true
      }
    ]
  },
  {
    "id": "p171-cau-88",
    "sourceLabel": "Câu 88",
    "page": 171,
    "source_pages": [
      171
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Một email đính kèm tập tin chứa mã độc được gửi đến cho bạn. Nếu bạn đọc email mà chưa mở tập tin đính kèm thì máy tính của bạn còn an toàn không?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "An toàn",
        "correct": true
      },
      {
        "text": "Không an toàn",
        "correct": false
      }
    ]
  },
  {
    "id": "p171-cau-89",
    "sourceLabel": "Câu 89",
    "page": 171,
    "source_pages": [
      171
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Đâu là bản ghi cần được đăng ký tại TLD name server?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "SRV records",
        "correct": false
      },
      {
        "text": "A records",
        "correct": false
      },
      {
        "text": "SOA records",
        "correct": false
      },
      {
        "text": "NS records",
        "correct": true
      },
      {
        "text": "CNAME records",
        "correct": false
      }
    ]
  },
  {
    "id": "p171-cau-90",
    "sourceLabel": "Câu 90",
    "page": 171,
    "source_pages": [
      171
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Có thể dùng Gmail để gửi và nhận các email khác với domain @gmail.com (ví dụ user@soict.hust.edu.vn). Để làm được điều này, Google Gmail được ủy quyền quản trị domain của người dùng. Đúng hay sai?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": false
      },
      {
        "text": "Sai",
        "correct": true
      }
    ]
  },
  {
    "id": "p171-cau-91",
    "sourceLabel": "Câu 91",
    "page": 171,
    "source_pages": [
      171,
      172
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Chọn các nhận định đúng sau đây về các giao thức email:",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "SMTP, POP3, IMAP, MIME là các giao thức liên quan đến dịch vụ email",
        "correct": false
      },
      {
        "text": "POP3 và IMAP là 2 giao thức liên lạc giữa email client và email server",
        "correct": true
      },
      {
        "text": "POP3 dùng để gửi email, IMAP dùng để nhận email",
        "correct": false
      },
      {
        "text": "SMTP dùng để vừa nhận mail và gửi mail giữa các server",
        "correct": true
      }
    ]
  },
  {
    "id": "p172-cau-92",
    "sourceLabel": "Câu 92",
    "page": 172,
    "source_pages": [
      172
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Bản ghi nào trong DNS chứa thông tin ánh xạ từ domain sang địa chỉ IP?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "A record",
        "correct": true
      },
      {
        "text": "HTTP Redirection record",
        "correct": false
      },
      {
        "text": "SPF record",
        "correct": false
      },
      {
        "text": "MX record",
        "correct": false
      },
      {
        "text": "NS record",
        "correct": false
      }
    ]
  },
  {
    "id": "p172-cau-93",
    "sourceLabel": "Câu 93",
    "page": 172,
    "source_pages": [
      172
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Chọn các nhận định đúng sau đây về dịch vụ email?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Giống như dịch vụ bưu chính, dịch vụ Email được thiết kế để server người gửi chuyển tiếp email qua nhiều server trung gian... cho đến khi đến server người nhận",
        "correct": false
      },
      {
        "text": "Các máy chủ chuyển tiếp email bằng sử dụng giao thức SMTP",
        "correct": true
      },
      {
        "text": "Một cách mặc định, máy chủ email chỉ nhận chuyển tiếp email từ các người dùng địa phương, không nhận từ người dùng lạ",
        "correct": false
      },
      {
        "text": "Giống như trong dịch vụ bưu chính, email không được tự động chuyển ngay đến người nhận mà dừng tại máy chủ email địa phương của người nhận (như là bưu cục địa phương). Người nhận phải chủ động kết nối đến máy chủ email địa phương này để lấy email về đọc",
        "correct": true
      }
    ]
  },
  {
    "id": "p172-cau-94",
    "sourceLabel": "Câu 94",
    "page": 172,
    "source_pages": [
      172
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Tại sao user không truy nhập được đến dịch vụ FTP trên Internet thông qua NAT Gateway?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Do FTP hoạt động theo cơ chế không xác định cổng",
        "correct": false
      },
      {
        "text": "Do FTP sử dụng 2 cổng riêng rẽ: control và data",
        "correct": false
      },
      {
        "text": "Do chế độ Active, server chủ động thiết lập kết nối data với client mà client lại nằm trong private network",
        "correct": true
      },
      {
        "text": "Do chế độ Pasive, client nhận được địa chỉ IP của server thông qua gói tin FTP tầng ứng dụng",
        "correct": true
      }
    ]
  },
  {
    "id": "p172-cau-95",
    "sourceLabel": "Câu 95",
    "page": 172,
    "source_pages": [
      172
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Đâu là thông tin được định nghĩa trong SOA (Start of Authority) để báo cho secondary DNS thời điểm cần kết nối và cập nhật dữ liệu từ primary DNS?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Expiry",
        "correct": false
      },
      {
        "text": "Refresh",
        "correct": true
      },
      {
        "text": "Retry",
        "correct": false
      },
      {
        "text": "Serial",
        "correct": false
      }
    ]
  },
  {
    "id": "p172-cau-96",
    "sourceLabel": "Câu 96",
    "page": 172,
    "source_pages": [
      172,
      173
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Trong dịch vụ FTP, chế độ Active được áp dụng cho trường hợp client nằm trên Internet public, còn chế độ Pasive được áp dụng cho trường hợp client nằm trong private network. Đúng hay sai?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": true
      },
      {
        "text": "Sai",
        "correct": false
      }
    ]
  },
  {
    "id": "p173-cau-97",
    "sourceLabel": "Câu 97",
    "page": 173,
    "source_pages": [
      173
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Bản ghi nào trong hệ thống DNS xác định máy chủ dịch vụ Mail?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "NS",
        "correct": false
      },
      {
        "text": "PTR",
        "correct": false
      },
      {
        "text": "MX",
        "correct": true
      },
      {
        "text": "CNAME",
        "correct": false
      }
    ]
  },
  {
    "id": "p173-cau-98",
    "sourceLabel": "Câu 98",
    "page": 173,
    "source_pages": [
      173
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Biết rằng dịch vụ email hoạt động ở cổng 25. Để chặn sử dụng Gmail, firewall cần chặn cổng 25. Đúng hay sai?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": false
      },
      {
        "text": "Sai",
        "correct": true
      }
    ]
  },
  {
    "id": "p175-cau-99",
    "sourceLabel": "Câu 99",
    "page": 175,
    "source_pages": [
      175
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Một mạng private sử dụng firewall tại Gateway để đảm bảo an toàn như trong hình. Người dùng wifi (vùng blue) mặc dù thuộc mạng private nhưng không tin cậy. Vì vậy chỉ được phép truy nhập đến các server dịch vụ (vùng DMZ), mà không được truy nhập đến vùng local user (vùng green) và Internet (vùng red). Các cấu hình nào sau đây cần được áp dụng?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-175-cau-99-1.png",
    "explanation": null,
    "options": [
      {
        "text": "blue => red: NAT",
        "correct": false
      },
      {
        "text": "blue => red: Close",
        "correct": true
      },
      {
        "text": "blue => green: Close",
        "correct": true
      },
      {
        "text": "blue => orange: Open",
        "correct": false
      }
    ]
  },
  {
    "id": "p176-cau-100",
    "sourceLabel": "Câu 100",
    "page": 176,
    "source_pages": [
      176
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Một mạng private sử dụng firewall tại Gateway để đảm bảo an toàn như trong hình. Firewall được cấu hình luật chuyển tiếp gói tin từ public Internet (vùng red) đến các server dịch vụ (vùng DMZ): red => orange: Closed. Use port forwarding. Các nhận định nào sau đây là đúng?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-176-cau-100-1.png",
    "explanation": null,
    "options": [
      {
        "text": "Các truy nhập từ public Internet đến Web server tại DMZ luôn bị cấm",
        "correct": false
      },
      {
        "text": "DNS server đặt tại DMZ có thể tham gia vào hệ thống DNS toàn cầu để cung cấp địa chỉ IP của các máy thuộc mạng private",
        "correct": true
      },
      {
        "text": "Email server đặt tại DMZ là hợp lý",
        "correct": true
      },
      {
        "text": "Người dùng wifi và local luôn truy nhập được đến các server tại DMZ",
        "correct": false
      }
    ]
  },
  {
    "id": "p176-cau-101",
    "sourceLabel": "Câu 101",
    "page": 176,
    "source_pages": [
      176
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Loại firewall nào cung cấp khả năng an toàn kém hơn cho private network?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Application/Proxy Firewall",
        "correct": true
      },
      {
        "text": "Packet Filtering Firewall",
        "correct": false
      }
    ]
  },
  {
    "id": "p176-cau-102",
    "sourceLabel": "Câu 102",
    "page": 176,
    "source_pages": [
      176
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Một gateway ở tầng ứng dụng (Application-level gateway) được coi là một proxy firewall. Đúng hay sai?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": true
      },
      {
        "text": "Sai",
        "correct": false
      }
    ]
  },
  {
    "id": "p177-cau-103",
    "sourceLabel": "Câu 103",
    "page": 177,
    "source_pages": [
      177
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Một firewall hoạt động ở tầng network còn được gọi là?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Stateful Filters",
        "correct": false
      },
      {
        "text": "Packet Filters",
        "correct": true
      },
      {
        "text": "Personal firewall",
        "correct": false
      },
      {
        "text": "Area Filters",
        "correct": false
      }
    ]
  },
  {
    "id": "p177-cau-104",
    "sourceLabel": "Câu 104",
    "page": 177,
    "source_pages": [
      177
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "Một mạng private sử dụng firewall tại Gateway để đảm bảo an toàn như trong hình. Firewall cần được cấu hình cho phép local user (vùng green) gửi và nhận gói tin với các server dịch vụ (vùng DMZ) và trạm Internet (vùng red). Các cấu hình nào sau đây cần được áp dụng?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-177-cau-104-1.png",
    "explanation": null,
    "options": [
      {
        "text": "red => green: Open",
        "correct": false
      },
      {
        "text": "green => red: NAT",
        "correct": true
      },
      {
        "text": "green => orange: Open",
        "correct": true
      },
      {
        "text": "orange => green: Open",
        "correct": false
      }
    ]
  },
  {
    "id": "p177-cau-105",
    "sourceLabel": "Câu 105",
    "page": 177,
    "source_pages": [
      177
    ],
    "topic": "BGP, NAT & Firewall",
    "prompt": "......... là một vùng trung lập trên hệ thống mạng, nằm giữa vùng tin cậy và vùng không tin cậy. Hãy điền từ thích hợp vào chỗ trống.",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Domain",
        "correct": false
      },
      {
        "text": "Firewall",
        "correct": false
      },
      {
        "text": "Gateway",
        "correct": false
      },
      {
        "text": "DMZ",
        "correct": true
      }
    ]
  },
  {
    "id": "p179-1",
    "sourceLabel": "1",
    "page": 179,
    "source_pages": [
      179
    ],
    "topic": "Multicast & QoS",
    "prompt": "Router phục vụ phiên multicast (192.168.1.120, 226.96.1.1). Hãy chọn những nhận định đúng sau đây:",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-179-1-1.png",
    "explanation": null,
    "options": [
      {
        "text": "router thực hiện nhân bản gói tin multicast từ enp0s10 sang enp0s9 và enp0s3",
        "correct": true
      },
      {
        "text": "router thực hiện nhân bản gói tin multicast từ enp0s10 sang enp0s9, enp0s3 và enp0s8",
        "correct": false
      },
      {
        "text": "router thực hiện chuyển tiếp gói tin multicast enp0s9 sang enp0s8",
        "correct": true
      },
      {
        "text": "router bị cấu hình lỗi, không xử lý được gói tin multicast (192.168.1.120, 226.96.1.1)",
        "correct": false
      }
    ]
  },
  {
    "id": "p179-2",
    "sourceLabel": "2",
    "page": 179,
    "source_pages": [
      179
    ],
    "topic": "Multicast & QoS",
    "prompt": "Các router hỗ trợ xử lý gói tin IP multicast như thế nào?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "dựa trên routing table",
        "correct": false
      },
      {
        "text": "dựa trên multicast routing table",
        "correct": true
      },
      {
        "text": "địa chỉ nguồn được sử dụng để xác định đường chuyển tiếp gói tin",
        "correct": false
      },
      {
        "text": "địa chỉ đích được sử dụng để xác định đường chuyển tiếp gói tin",
        "correct": false
      },
      {
        "text": "địa chỉ nguồn và địa chỉ đích được sử dụng để xác định đường chuyển tiếp gói tin",
        "correct": true
      }
    ]
  },
  {
    "id": "p179-3",
    "sourceLabel": "3",
    "page": 179,
    "source_pages": [
      179
    ],
    "topic": "Multicast & QoS",
    "prompt": "Lệnh sau đây trên Windows command lines sẽ cho kết quả gì? “netsh / int ip / show joins”",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "hiển thị tất cả các địa chỉ IP multicast của máy tính",
        "correct": true
      },
      {
        "text": "hiển thị tất cả các địa chỉ IP unicast lớp 224 của máy tính",
        "correct": false
      },
      {
        "text": "hiển thị tất cả các địa chỉ IP multicast đã liên lạc với máy tính",
        "correct": false
      },
      {
        "text": "hiển thị thông tin joins trong các địa chỉ IP multicast",
        "correct": false
      }
    ]
  },
  {
    "id": "p179-4",
    "sourceLabel": "4",
    "page": 179,
    "source_pages": [
      179
    ],
    "topic": "Multicast & QoS",
    "prompt": "Trường TTL trong gói tin IP multicast được xử lý thế nào?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Giống như xử lý TTL trong gói tin IP unicast",
        "correct": true
      },
      {
        "text": "Mỗi khi gói tin đi qua router, trường TTL được giảm đi 1",
        "correct": true
      },
      {
        "text": "Khi \"nhân bản\" gói tin IP multicast tại các nhánh cây multicast, router reset TTL về giá trị ban đầu",
        "correct": false
      },
      {
        "text": "Khi TTL giảm về 0, router gửi ICMP \"TTL time exceeded\" về gốc cây multicast",
        "correct": true
      }
    ]
  },
  {
    "id": "p179-5",
    "sourceLabel": "5",
    "page": 179,
    "source_pages": [
      179,
      180
    ],
    "topic": "Multicast & QoS",
    "prompt": "Gói tin IP địa chỉ nguồn 192.168.1.120 gửi đến 226.96.1.1 đi vào router tại kết nối mạng enp0s3. Điều gì sẽ xảy ra?",
    "type": "single",
    "points": 1,
    "image": "data/images/page-179-5-1.png",
    "explanation": null,
    "options": [
      {
        "text": "gói tin multicast được router chuyển tiếp",
        "correct": false
      },
      {
        "text": "gói tin multicast không được router chuyển tiếp",
        "correct": true
      }
    ]
  },
  {
    "id": "p180-6a",
    "sourceLabel": "Câu a",
    "page": 180,
    "source_pages": [
      180
    ],
    "topic": "Multicast & QoS",
    "prompt": "Sử dụng môi trường thực hành, giả lập cây multicast địa chỉ 226.92.1.1 trong hình. Tại H1 chạy lệnh ping 226.92.1.1. Điều gì xảy ra khi chạy lệnh ping?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-180-6-1.png",
    "explanation": null,
    "options": [
      {
        "text": "Báo lỗi lệnh ping không nhận địa chỉ multicast",
        "correct": false
      },
      {
        "text": "Các gói tin ping multicast được gửi đi và nhận về thay cho gói tin ICMP thông thường",
        "correct": false
      },
      {
        "text": "Gói tin Echo Request được gói trong gói tin IP multicast và chuyển từ H1 đến R1",
        "correct": true
      },
      {
        "text": "Các gói tin Echo Request được các router nhân bản và chuyển đến H2, H3, H4",
        "correct": true
      }
    ]
  },
  {
    "id": "p180-6b",
    "sourceLabel": "Câu b",
    "page": 180,
    "source_pages": [
      180
    ],
    "topic": "Multicast & QoS",
    "prompt": "Điều gì xảy ra tại các trạm nhận trong phiên truyền thông khi chạy lệnh ping?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-180-6-1.png",
    "explanation": null,
    "options": [
      {
        "text": "Nhận được gói tin ping 226.92.1.1 và trả lời bằng một gói tin multicast gửi về trạm truyền",
        "correct": false
      },
      {
        "text": "Nhận được gói tin ping 226.92.1.1 và trả lời bằng một gói tin multicast gửi về 226.92.1.1",
        "correct": false
      },
      {
        "text": "Nhận được gói tin ping 226.92.1.1 và trả lời bằng một gói tin IP gửi về H1",
        "correct": true
      },
      {
        "text": "Các gói tin trả lời được gửi từ H2, H3, H4 về H1 theo kiểu unicast",
        "correct": true
      }
    ]
  },
  {
    "id": "p180-6c",
    "sourceLabel": "Câu c",
    "page": 180,
    "source_pages": [
      180
    ],
    "topic": "Multicast & QoS",
    "prompt": "Từ trạm H2 chạy lệnh ping đến các trạm khác (H1, H3, H4). Điều gì xảy ra?",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-180-6-1.png",
    "explanation": null,
    "options": [
      {
        "text": "Gói tin ICMP đi theo các nhánh của cây multicast từ H2 để đến các trạm còn lại",
        "correct": false
      },
      {
        "text": "Chỉ riêng H2 ping về trạm gốc (H1) là hoạt động theo cây multicast. H2 ping đến H2, H4 là nằm ngoài cây multicast",
        "correct": false
      },
      {
        "text": "Tất cả các gói tin ping gửi đi từ H2 đều nằm ngoài cây multicast",
        "correct": true
      },
      {
        "text": "Gói tin H2 gửi đến H1 trong lệnh ping và gói tin H2 trả lời H1 trong lệnh ping ở câu (a) luôn được các router chuyển tiếp theo cùng một đường đi",
        "correct": true
      }
    ]
  },
  {
    "id": "p180-7",
    "sourceLabel": "7",
    "page": 180,
    "source_pages": [
      180,
      181
    ],
    "topic": "Multicast & QoS",
    "prompt": "Gói tin IP địa chỉ nguồn 192.168.1.125 gửi đến 226.96.1.1 đi vào router tại kết nối mạng enp0s8. Điều gì sẽ xảy ra?",
    "type": "single",
    "points": 1,
    "image": "data/images/page-180-7-1.png",
    "explanation": null,
    "options": [
      {
        "text": "gói tin multicast được router chuyển tiếp sang kết nối enp0s3",
        "correct": false
      },
      {
        "text": "gói tin multicast không được router chuyển tiếp",
        "correct": true
      }
    ]
  },
  {
    "id": "p181-8",
    "sourceLabel": "8",
    "page": 181,
    "source_pages": [
      181
    ],
    "topic": "Multicast & QoS",
    "prompt": "Phiên đấu giá online được thực hiện bằng giải pháp multicast giữa người điều khiển tại máy A và 3 người tham gia đấu giá tại các máy X,Y,Z. Các gói tin IP nào được gửi và nhận giữa các trạm A, X, Y, Z?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Gói tin IP có địa chỉ nguồn là A và địa chỉ đích là X,Y,Z",
        "correct": false
      },
      {
        "text": "Gói tin IP có địa chỉ nguồn là X và địa chỉ đích là A",
        "correct": true
      },
      {
        "text": "Gói tin IP có địa chỉ nguồn là A và đích là X",
        "correct": false
      },
      {
        "text": "Gói tin IP có địa chỉ nguồn là A và địa chỉ đích là địa chỉ lớp D",
        "correct": true
      },
      {
        "text": "Gói tin IP có địa chỉ nguồn là Y và đích là A",
        "correct": true
      },
      {
        "text": "Gói tin IP có địa chỉ nguồn là Z và đích là X",
        "correct": false
      }
    ]
  },
  {
    "id": "p181-join-broadcast",
    "sourceLabel": "9",
    "page": 181,
    "source_pages": [
      181
    ],
    "topic": "Multicast & QoS",
    "prompt": "Join và Broadcast là hai pha của một phiên truyền thông multicast, hoạt động tương tự hai pha \"subscribe\" và \"publish\" trong dịch vụ mailing list. Pha Join cho phép trạm nhận tham gia vào một địa chỉ IP lớp D. Pha Broadcast cho phép trạm truyền phát bản tin IP vào địa chỉ IP lớp D để gửi đến tất cả các trạm nhận. Như vậy, pha Join luôn được thực hiện trước pha Broadcast?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": false
      },
      {
        "text": "Sai",
        "correct": true
      }
    ]
  },
  {
    "id": "p181-9-ospf",
    "sourceLabel": "9",
    "page": 181,
    "source_pages": [
      181
    ],
    "topic": "Multicast & QoS",
    "prompt": "Một router OSPF kết nối vào mạng backbone của một ISP (nhà cung cấp kết nối Internet). Các địa chỉ multicast nào sau đây được tự động gán cho router này?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "224.0.0.1",
        "correct": true
      },
      {
        "text": "224.0.0.2",
        "correct": true
      },
      {
        "text": "224.0.0.3",
        "correct": false
      },
      {
        "text": "224.0.0.5",
        "correct": true
      },
      {
        "text": "224.0.0.12",
        "correct": false
      },
      {
        "text": "224.0.0.13",
        "correct": false
      },
      {
        "text": "224.0.0.22",
        "correct": true
      },
      {
        "text": "224.0.0.23",
        "correct": false
      }
    ]
  },
  {
    "id": "p181-9-config",
    "sourceLabel": "9",
    "page": 181,
    "source_pages": [
      181
    ],
    "topic": "Multicast & QoS",
    "prompt": "Để thực hiện phiên truyền thông multicast, cần cấu hình các địa chỉ IP. Hãy chọn các nhận định đúng sau đây?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Cần cấu hình địa chỉ IP Multicast thay cho địa chỉ IP unicast thông thường",
        "correct": false
      },
      {
        "text": "Sử dụng DHCP để nhận các địa chỉ IP ở máy trạm",
        "correct": true
      },
      {
        "text": "Cấu hình tĩnh các địa chỉ IP vì multicast không làm việc được với địa chỉ IP động",
        "correct": false
      },
      {
        "text": "Join các kết nối mạng của máy trạm vào địa chỉ nhóm",
        "correct": true
      }
    ]
  },
  {
    "id": "p181-10",
    "sourceLabel": "10",
    "page": 181,
    "source_pages": [
      181
    ],
    "topic": "Multicast & QoS",
    "prompt": "Để gán địa chỉ IP multicast cho một trạm, sử dụng các phương pháp gán IP thông thường như là ifconfig, ip addr, dịch vụ DHCP, v.v.. Đúng hay sai?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Đúng",
        "correct": false
      },
      {
        "text": "Sai",
        "correct": true
      }
    ]
  },
  {
    "id": "p182-11",
    "sourceLabel": "11",
    "page": 182,
    "source_pages": [
      182
    ],
    "topic": "Multicast & QoS",
    "prompt": "Gói tin multicast được mô tả như sau. Hãy chọn các câu mô tả đúng.",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Là một gói tin của giao thức IP",
        "correct": true
      },
      {
        "text": "Là một gói tin của giao thức Multicats",
        "correct": false
      },
      {
        "text": "Có trường multicast=1 trong gói tin",
        "correct": false
      },
      {
        "text": "Có địa chỉ nguồn là trạm gửi",
        "correct": true
      },
      {
        "text": "Có địa chỉ đích là các trạm nhận",
        "correct": false
      },
      {
        "text": "Có địa chỉ đích là nhóm các trạm nhận",
        "correct": true
      },
      {
        "text": "Có trường TTL (time to live) để tránh lỗi routing",
        "correct": true
      },
      {
        "text": "Được xử lý tại các router, dựa trên bảng multicast routing",
        "correct": true
      }
    ]
  },
  {
    "id": "p182-12",
    "sourceLabel": "12",
    "page": 182,
    "source_pages": [
      182
    ],
    "topic": "Multicast & QoS",
    "prompt": "Trong bảng multicast routing của một router có một lượt chuyển tiếp gói tin như trong hình. Chữ S trong cột Proto thể hiện luật được thiết lập theo cơ chế gì?\n\n(điền tên đáp án vào ô điền)",
    "type": "free_response",
    "points": 1,
    "image": "data/images/page-182-12-1.png",
    "explanation": "P: PRIM; I: IGMP\n",
    "options": [

    ],
    "answer": [
      "STATIC"
    ],
    "accepted_answers": [
      "static"
    ]
  },
  {
    "id": "p184-1",
    "sourceLabel": "1",
    "page": 184,
    "source_pages": [
      184
    ],
    "topic": "Multicast & QoS",
    "prompt": "Hai chế độ nào được IGMP sử dụng để quản lý thành viên của nhóm máy multicast?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "preclude",
        "correct": false
      },
      {
        "text": "join",
        "correct": false
      },
      {
        "text": "include",
        "correct": true
      },
      {
        "text": "rendezvous",
        "correct": false
      },
      {
        "text": "exclude",
        "correct": true
      },
      {
        "text": "leave",
        "correct": false
      }
    ]
  },
  {
    "id": "p184-2a",
    "sourceLabel": "2",
    "page": 184,
    "source_pages": [
      184
    ],
    "topic": "Multicast & QoS",
    "prompt": "Một hệ thống multicast đang hoạt động theo sơ đồ:\nS ---> ... ---> R1(10.10.1.1) ---> (10.10.1.2)R2 ---> ...\n\nDòng multicast (S,G) từ nguồn phát S vào group G được gửi đến router R1 là thượng lưu (upstream) trực tiếp đến R2 là hạ lưu (downstream). Kết nối R1 - R2 triển khai bằng đường serial địa chỉ 10.10.1.0/24, với R1 là 10.10.1.1 và R2 là 10.10.1.2. Dùng tcpdump để log các thông điệp IGMP giữa R1 và R2.\n\nChọn các nhận định đúng sau đây về cây multicast (S, G):",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-184-2-1.png",
    "explanation": null,
    "options": [
      {
        "text": "(S,G) = (192.168.1.120, 226.96.1.1)",
        "correct": true
      },
      {
        "text": "(S,G) = (192.168.1.121, 226.96.1.1)",
        "correct": true
      },
      {
        "text": "(S,G) = (192.168.1.120, 224.0.0.22)",
        "correct": false
      },
      {
        "text": "(S,G) = (192.168.1.121, 224.0.0.22)",
        "correct": false
      }
    ]
  },
  {
    "id": "p184-2b",
    "sourceLabel": "2",
    "page": 184,
    "source_pages": [
      184
    ],
    "topic": "Multicast & QoS",
    "prompt": "Chọn các nhận định đúng về cây multicast tại R1 và R2, tại thời điểm sau dòng log #4:",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-184-2-1.png",
    "explanation": null,
    "options": [
      {
        "text": "R1 và R2: đang tham gia vào cây",
        "correct": false
      },
      {
        "text": "R1 đang tham gia vào cây, R2 không tham gia",
        "correct": true
      },
      {
        "text": "R2 đang tham gia vào cây, R1 không tham gia",
        "correct": false
      },
      {
        "text": "R1 và R2 đều không tham gia vào cây",
        "correct": false
      }
    ]
  },
  {
    "id": "p184-2c",
    "sourceLabel": "2",
    "page": 184,
    "source_pages": [
      184,
      185
    ],
    "topic": "Multicast & QoS",
    "prompt": "Tập trung khoảng thời gian từ #11 đến #14, các nhận định nào sau đây đúng về các hoạt động của R2 đã thực hiện:",
    "type": "multiple",
    "points": 1,
    "image": "data/images/page-184-2-1.png",
    "explanation": null,
    "options": [
      {
        "text": "R2 muốn tham gia vào cây không xác định nguồn phát",
        "correct": true
      },
      {
        "text": "R2 kết thúc tham gia vào cây không xác định nguồn phát",
        "correct": true
      },
      {
        "text": "R2 muốn tham gia vào cây xác định nguồn phát",
        "correct": true
      },
      {
        "text": "R2 kết thúc tham gia vào cây xác định nguồn phát",
        "correct": true
      }
    ]
  },
  {
    "id": "p185-2d",
    "sourceLabel": "2",
    "page": 185,
    "source_pages": [
      185
    ],
    "topic": "Multicast & QoS",
    "prompt": "Chọn các nhận định đúng về chế độ làm việc của R1 và R2 sau thời điểm log cuối cùng:",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "R1: INCLUDE {1 nguồn phát}",
        "correct": false
      },
      {
        "text": "R1: INCLUDE {2 nguồn phát}",
        "correct": true
      },
      {
        "text": "R2: INCLUDE {1 nguồn phát}",
        "correct": false
      },
      {
        "text": "R2: INCLUDE {2 nguồn phát}",
        "correct": false
      }
    ]
  },
  {
    "id": "p185-2e",
    "sourceLabel": "2",
    "page": 185,
    "source_pages": [
      185
    ],
    "topic": "Multicast & QoS",
    "prompt": "Hãy chú ý vào các thông điệp IGMP Query, chọn các nhận định đúng về mục đích của các thông điệp này:",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "R1 muốn biết R2 có đang tham gia cây multicast hay không?",
        "correct": false
      },
      {
        "text": "R1 muốn biết những router downstream nào đang tham gia cây multicast",
        "correct": true
      },
      {
        "text": "R2 muốn đăng ký tham gia cây multicats với upstream là R1",
        "correct": false
      },
      {
        "text": "R2 muốn thông báo về tình trạng của mình trong cây multicast",
        "correct": false
      }
    ]
  },
  {
    "id": "p185-q-1",
    "sourceLabel": "q",
    "page": 185,
    "source_pages": [
      185
    ],
    "topic": "Multicast & QoS",
    "prompt": "Một hệ thống multicast đang hoạt động theo sơ đồ trong hình. Nguồn phát S đang gửi multicast theo địa chỉ nhóm G đến các trạm nhận, trong đó H1 và H2 là 2 trạm nhận có kết nối trực tiếp với router R.\n\nĐâu là hành động đúng để H1 dừng nhận tin multicast đang phát trong nhóm (S,G)?",
    "type": "single",
    "points": 1,
    "image": "data/images/page-185-q1-1.png",
    "explanation": null,
    "options": [
      {
        "text": "H1 --> R: igmp v3 report, 1 group record(s) [gaddr G to_in { }]",
        "correct": false
      },
      {
        "text": "H1 --> 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr G to_ex {(S,G)}]",
        "correct": true
      },
      {
        "text": "H1 --> 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr G to_ex { }]",
        "correct": false
      },
      {
        "text": "H1 --> 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr G to_in {(S,G)}]",
        "correct": false
      }
    ]
  },
  {
    "id": "p186-q-2",
    "sourceLabel": "q",
    "page": 186,
    "source_pages": [
      186
    ],
    "topic": "Multicast & QoS",
    "prompt": "Một hệ thống multicast đang hoạt động theo sơ đồ trong hình. Nguồn phát S đang gửi multicast theo địa chỉ nhóm G đến các trạm nhận, trong đó có H1. Trạm H2 muốn tham gia nhận tin trong phiên multicast này.\n\nĐâu là hành động đúng của H2?",
    "type": "single",
    "points": 1,
    "image": "data/images/page-186-q2-1.png",
    "explanation": null,
    "options": [
      {
        "text": "H2 --> 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr G to_ex {(S,G)}]",
        "correct": false
      },
      {
        "text": "H2 --> 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr G allow { S }]",
        "correct": true
      },
      {
        "text": "H2 --> 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr G block { S }]",
        "correct": false
      },
      {
        "text": "H2 --> R: igmp v3 report, 1 group record(s) [gaddr G allow { S }]",
        "correct": false
      }
    ]
  },
  {
    "id": "p186-q-3",
    "sourceLabel": "q",
    "page": 186,
    "source_pages": [
      186
    ],
    "topic": "Multicast & QoS",
    "prompt": "Phát biểu nào sau đây về IGMPv3 là đúng?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Nó gửi IGMP query có giá trị TTL là 1 đến nhóm các máy trạm hỗ trợ multicast (224.0.0.1).",
        "correct": false
      },
      {
        "text": "Nó chấp nhận IGMP query theo kiểu nhóm xác định (specific) mà được gửi từ trạm muốn tham gia nhóm multicast lên router thượng lưu.",
        "correct": false
      },
      {
        "text": "Nó cho phép một trạm gửi đến gateway (có vai trò là \"first hop router\") một IGMP report yêu cầu nhận luồng gói tin multicast",
        "correct": true
      },
      {
        "text": "Nó được sử dụng tại cả trạm làm việc và router, để gửi các yêu cầu tham gia hoặc rời khỏi một nhóm multicast.",
        "correct": true
      }
    ]
  },
  {
    "id": "p188-cau-124",
    "sourceLabel": "Câu 124",
    "page": 188,
    "source_pages": [
      188
    ],
    "topic": "Multicast & QoS",
    "prompt": "Trong PIM SSM (Source Specific), các router sử dụng cơ chế Reverse Path để tự động xác định các router upstream và gửi PIM Join (yêu cầu gắn cành) để xây dựng cây multicast. Giả sử hệ thống đang sử dụng một giao thức routing protocol IGP. Việc tối ưu cây multicast như vậy được diễn ra như thế nào?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Mở rộng OSPF để tối ưu theo trạng thái đường truyền.",
        "correct": false
      },
      {
        "text": "Mở rộng RIP để tối ưu theo đường đi ngắn nhất từ router đến gốc cây multicast.",
        "correct": false
      },
      {
        "text": "Tối ưu đường Reverse Path được thiết lập sẵn trong bảng unicast routing.",
        "correct": true
      },
      {
        "text": "PIM là giao thức không phụ thuộc (IGP Protocol Independent) nên không xử lý tối ưu multicast gì với IGP như RIP hay OSPF.",
        "correct": true
      }
    ]
  },
  {
    "id": "p188-cau-125",
    "sourceLabel": "Câu 125",
    "page": 188,
    "source_pages": [
      188
    ],
    "topic": "Multicast & QoS",
    "prompt": "Đâu là một đặc điểm của giao thức PIM sparse mode?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Nó sử dụng một cơ chế \"cắt cành\" (prune) khi tối ưu cây multicast để hủy bỏ các luồng gói tin multicast đến các giao diện kết nối mạng mà không có các trạm nghe vùng hạ lưu.",
        "correct": false
      },
      {
        "text": "Nó cần xác lập trước một điểm Rendez-Vous Point (RP) để đóng vai trò là gốc cây multicast khi nguồn phát chưa xác định.",
        "correct": true
      },
      {
        "text": "Nó xây dựng cây multicast bằng cách phát tràn (flooding) các dòng multicast lên tất cả các giao diện kết nối mạng.",
        "correct": false
      },
      {
        "text": "Nó được sử dụng trong môi trường mạng diện rộng, có mật độ trạm nhận thưa thớt.",
        "correct": true
      },
      {
        "text": "Nó được thiết kế để áp dụng cho các môi trường mạng mà trạm thu xuất hiện trên mạng con trong hệ thống.",
        "correct": false
      }
    ]
  },
  {
    "id": "p188-cau-126",
    "sourceLabel": "Câu 126",
    "page": 188,
    "source_pages": [
      188
    ],
    "topic": "Multicast & QoS",
    "prompt": "Câu nào dưới đây mô tả đúng một đặc điểm của quá trình định tuyến multicast trên IP?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "PIM hello message dùng để thiết lập quan hệ láng giềng (neighbor) giữa các router PIM.",
        "correct": true
      },
      {
        "text": "Phương pháp tràn (flood) và tỉa cành (prune) của PIM dense mode lặp lại ba phút một lần.",
        "correct": true
      },
      {
        "text": "PIM sparse mode xây dựng cây multicast bằng việc gửi tràn (flooding) các lưu lượng multicast trên mọi giao diện kết nối mạng.",
        "correct": false
      },
      {
        "text": "PIM sparse mode và dense mode đều yêu cầu có Rendez-Vous Point (RP).",
        "correct": false
      }
    ]
  },
  {
    "id": "p188-cau-127",
    "sourceLabel": "Câu 127",
    "page": 188,
    "source_pages": [
      188
    ],
    "topic": "Multicast & QoS",
    "prompt": "PIM-SM hoạt động dựa trên Rendez-Vous Point (RP). RP có thể được cấu hình tĩnh trên từng router, hoặc được tự động cấu hình với phương pháp Auto-RP của Cisco. Phương pháp này sử dụng một wellknow multicast IP để các router liên lạc với nhau và chia sẻ thông tin RP. Địa chỉ well-know multicast IP đó là gì?",
    "type": "free_response",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "answer": [
      "224.0.1.40"
    ],
    "accepted_answers": [

    ]
  },
  {
    "id": "p188-cau-128",
    "sourceLabel": "Câu 128",
    "page": 188,
    "source_pages": [
      188,
      189
    ],
    "topic": "Multicast & QoS",
    "prompt": "Trong khâu đầu tiên khi xây dựng cây multicast, RP đóng vai trò thay cho nguồn phát chưa được xác định. Cú pháp nào được sử dụng để mô tả cây multicast?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "(G,S)",
        "correct": false
      },
      {
        "text": "(S,G)",
        "correct": false
      },
      {
        "text": "(*,S)",
        "correct": false
      },
      {
        "text": "(*,G)",
        "correct": true
      }
    ]
  },
  {
    "id": "p189-cau-129",
    "sourceLabel": "Câu 129",
    "page": 189,
    "source_pages": [
      189
    ],
    "topic": "Multicast & QoS",
    "prompt": "Đâu là cơ chế chuẩn, không phụ thuộc vào nhà cung cấp thiết bị, để các router trao đổi thông tin về Rendez-Vous Point (RP)?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "RPF",
        "correct": false
      },
      {
        "text": "Auto-RP",
        "correct": false
      },
      {
        "text": "BSR",
        "correct": true
      },
      {
        "text": "Static RP",
        "correct": false
      }
    ]
  },
  {
    "id": "p189-cau-130",
    "sourceLabel": "Câu 130",
    "page": 189,
    "source_pages": [
      189
    ],
    "topic": "Multicast & QoS",
    "prompt": "Đại học BKHN thực hiện truyền hình trực tuyến các buổi seminar từ hội trường C2 đến toàn bộ các trạm làm việc trong khuôn viên nhà trường. Phương án nào nên được sử dụng?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Multicast flooding với cây khung.",
        "correct": true
      },
      {
        "text": "PIM dense mode.",
        "correct": true
      },
      {
        "text": "PIM sparse mode.",
        "correct": false
      },
      {
        "text": "PIM nguồn phát xác định (SSM).",
        "correct": false
      }
    ]
  },
  {
    "id": "p189-cau-131",
    "sourceLabel": "Câu 131",
    "page": 189,
    "source_pages": [
      189
    ],
    "topic": "Multicast & QoS",
    "prompt": "Để cấu hình PIM-SSM (Source-Specific Multicast) và cho phép người dùng từ các miền khác nhau có thể truy cập vào một phiên truyền thông multicast trực tiếp, người quản trị cần thực hiện những hành động nào sau đây?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Kích hoạt IGMP trên các kết nối của router.",
        "correct": true
      },
      {
        "text": "Kích hoạt PIM dense mode trên các router.",
        "correct": false
      },
      {
        "text": "Kích hoạt PIM sparse mode trên các router.",
        "correct": true
      },
      {
        "text": "Cấu hình prefix-list cho phép SSM chứa địa chỉ multicast.",
        "correct": true
      },
      {
        "text": "Cấu hình Rendez-Vous Point (RP) cho các router.",
        "correct": false
      }
    ]
  },
  {
    "id": "p191-cau-106",
    "sourceLabel": "Câu 106",
    "page": 191,
    "source_pages": [
      191
    ],
    "topic": "Multicast & QoS",
    "prompt": "Đâu không phải là một QoS PHB?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Default Forwarding (DF)",
        "correct": false
      },
      {
        "text": "Best Effort (BE)",
        "correct": true
      },
      {
        "text": "Assured Forwarding (AF)",
        "correct": false
      },
      {
        "text": "Expedited Forwarding (EF)",
        "correct": false
      },
      {
        "text": "Class Selector (CS)",
        "correct": false
      }
    ]
  },
  {
    "id": "p191-cau-107",
    "sourceLabel": "Câu 107",
    "page": 191,
    "source_pages": [
      191
    ],
    "topic": "Multicast & QoS",
    "prompt": "Một hộ gia đình sử dụng gói thuê bao đường truyền Internet có tốc độ 10Mbps nhưng bị nghẽn kết nối mạng vào giờ xem phim buổi tối. Nhân viên công ty cung cấp đường truyền Internet tư vấn nâng cấp gói thuê bao lên 20Mpbs (giá cước thuê bao cũng tăng gấp đôi). Những câu nói nào sau đây của người nhân viên kia là đúng?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Nâng cấp gói thuê bao đảm bảo đường truyền sẽ không bao giờ bị nghẽn mạng nữa.",
        "correct": false
      },
      {
        "text": "Anh chị sử dụng tool đo tốc độ speedtest.vn sẽ thấy tốc độ tăng lên gấp đôi.",
        "correct": true
      },
      {
        "text": "Anh chị xem phim trong mạng Việt Nam đảm bảo lúc nào cũng tốt.",
        "correct": false
      },
      {
        "text": "Anh chị xem phim trên server nằm ngoài mạng Việt Nam thì tốc độ chúng tôi không đảm bảo.",
        "correct": true
      }
    ]
  },
  {
    "id": "p191-cau-108",
    "sourceLabel": "Câu 108",
    "page": 191,
    "source_pages": [
      191
    ],
    "topic": "Multicast & QoS",
    "prompt": "Những bộ chỉ số nào sau đây được áp dụng cho QoS?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Jitter, Delay, Packet-loss.",
        "correct": true
      },
      {
        "text": "SNR, Delay, WRED.",
        "correct": false
      },
      {
        "text": "Latency, WRED, Attenuation.",
        "correct": false
      },
      {
        "text": "AIS, Latency, NEXT.",
        "correct": false
      }
    ]
  },
  {
    "id": "p191-cau-109",
    "sourceLabel": "Câu 109",
    "page": 191,
    "source_pages": [
      191
    ],
    "topic": "Multicast & QoS",
    "prompt": "DiffServ triển khai QoS theo các tư tưởng nào (hãy chọn các nhận định đúng)?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Xử lý độc lập trên từng router (gọi là PHB - Per Hop Behavior).",
        "correct": true
      },
      {
        "text": "Dựa trên IntServ nhưng bỏ đi per-flow vì nó đòi hỏi xử lý quá nặng đối với các router",
        "correct": true
      },
      {
        "text": "Sử dụng giao thức RSVP.",
        "correct": false
      },
      {
        "text": "Sử dụng trường ToS để phân loại các gói tin IP.",
        "correct": true
      },
      {
        "text": "Có thể hỗ trợ QoS cho từng ứng dụng trên tầng Application.",
        "correct": false
      },
      {
        "text": "Giữ lại 2 module là Classifier và Scheduler trong IntServ.",
        "correct": true
      }
    ]
  },
  {
    "id": "p191-cau-110",
    "sourceLabel": "Câu 110",
    "page": 191,
    "source_pages": [
      191
    ],
    "topic": "Multicast & QoS",
    "prompt": "Đâu là mô hình QoS đang được cài đặt và sử dụng phổ biến nhất?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "IntServ",
        "correct": false
      },
      {
        "text": "Best effort",
        "correct": false
      },
      {
        "text": "DiffServ",
        "correct": true
      },
      {
        "text": "RSVP",
        "correct": false
      }
    ]
  },
  {
    "id": "p191-cau-111",
    "sourceLabel": "Câu 111",
    "page": 191,
    "source_pages": [
      191,
      192
    ],
    "topic": "Multicast & QoS",
    "prompt": "Chức năng nào sau đây của module QoS được thực hiện đầu tiên, mỗi khi router nhận được một gói tin từ một kết nối mạng?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Packet Classification",
        "correct": true
      },
      {
        "text": "Packet Scheduling",
        "correct": false
      },
      {
        "text": "Buffer Management",
        "correct": false
      },
      {
        "text": "Congestion Management",
        "correct": false
      }
    ]
  },
  {
    "id": "p192-cau-112",
    "sourceLabel": "Câu 112",
    "page": 192,
    "source_pages": [
      192
    ],
    "topic": "Multicast & QoS",
    "prompt": "Mô hình IntServ yêu cầu mỗi router cần được thiết kế và vận hành dựa trên 4 module. Hãy kể tên các module đó theo mô tả:",
    "type": "compound",
    "points": 4,
    "image": null,
    "explanation": null,
    "options": [

    ],
    "parts": [
      {
        "prompt": "Module 1: Cho phép router giao tiếp để thiết lập thông số QoS cho từng luồng truyền tin:",
        "input": "text",
        "answer": [
          "RSVP"
        ]
      },
      {
        "prompt": "Module 2: Cho phép xử lý các gói tin theo các hàng đợi khác nhau:",
        "input": "text",
        "answer": [
          "Scheduler"
        ]
      },
      {
        "prompt": "Module 3: Cho phép router xác định các gói tin IP để đưa vào các hàng đợi phù hợp:",
        "input": "text",
        "answer": [
          "Classifier"
        ]
      },
      {
        "prompt": "Module 4: Cho phép quản trị router:",
        "input": "text",
        "answer": [
          "admin"
        ]
      }
    ]
  },
  {
    "id": "p192-cau-113",
    "sourceLabel": "Câu 113",
    "page": 192,
    "source_pages": [
      192
    ],
    "topic": "Multicast & QoS",
    "prompt": "Những yếu tố thông tin nào sau đây KHÔNG được sử dụng cho QoS?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "MPLS EXP bits.",
        "correct": false
      },
      {
        "text": "DSCP bits.",
        "correct": false
      },
      {
        "text": "802.1X",
        "correct": true
      },
      {
        "text": "802.1P",
        "correct": false
      }
    ]
  },
  {
    "id": "p192-cau-114",
    "sourceLabel": "Câu 114",
    "page": 192,
    "source_pages": [
      192
    ],
    "topic": "Multicast & QoS",
    "prompt": "Mô hình IntServ hỗ trợ QoS theo từng dòng truyền (per-flow). Các thông số nào trong gói tin IP cho phép xác định dòng truyền này?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Trường ToS",
        "correct": false
      },
      {
        "text": "Địa chỉ IP nguồn và IP đích",
        "correct": true
      },
      {
        "text": "Số hiệu cổng (port) TCP/UDP",
        "correct": false
      },
      {
        "text": "Trường Protocol",
        "correct": false
      }
    ]
  },
  {
    "id": "p192-cau-115",
    "sourceLabel": "Câu 115",
    "page": 192,
    "source_pages": [
      192
    ],
    "topic": "Multicast & QoS",
    "prompt": "Giao thức nào ở tầng Transport phù hợp với dịch vụ voice?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "UDP",
        "correct": true
      },
      {
        "text": "XNS",
        "correct": false
      },
      {
        "text": "HTTP",
        "correct": false
      },
      {
        "text": "TCP",
        "correct": false
      }
    ]
  },
  {
    "id": "p192-cau-116",
    "sourceLabel": "Câu 116",
    "page": 192,
    "source_pages": [
      192
    ],
    "topic": "Multicast & QoS",
    "prompt": "Mô hình QoS nào sau đây tập trung xử lý vấn đề tài nguyên mạng để cung cấp mức độ đảm bảo QoS cao nhất?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "best-effort",
        "correct": false
      },
      {
        "text": "IntServ",
        "correct": true
      },
      {
        "text": "soft QoS",
        "correct": false
      },
      {
        "text": "DiffServ",
        "correct": false
      }
    ]
  },
  {
    "id": "p192-cau-117",
    "sourceLabel": "Câu 117",
    "page": 192,
    "source_pages": [
      192,
      193
    ],
    "topic": "Multicast & QoS",
    "prompt": "QoS có thể xử lý vấn đề nào?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Kết nối không ổn định",
        "correct": false
      },
      {
        "text": "Thiếu băng thông",
        "correct": false
      },
      {
        "text": "Cuộc gọi thoại trên mạng IP (VoIP) bị rớt (dropped) khi mạng có nhiều người truy nhập.",
        "correct": true
      },
      {
        "text": "Vùng nhớ đệm (buffer) lưu trữ gói tin được gửi đến tại một kết nối mạng bị tràn.",
        "correct": false
      }
    ]
  },
  {
    "id": "p193-cau-118",
    "sourceLabel": "Câu 118",
    "page": 193,
    "source_pages": [
      193
    ],
    "topic": "Multicast & QoS",
    "prompt": "Các tính chất nào sau đây của một dòng streaming được gọi là QoS?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Tốc độ trung bình 9.6Mbps",
        "correct": true
      },
      {
        "text": "Sử dụng UDP thay cho TCP để tăng tốc độ truyền dữ liệu.",
        "correct": false
      },
      {
        "text": "Tỷ lệ mất mát gói tin (drop) là 5%.",
        "correct": true
      },
      {
        "text": "Có thể thay UDP bằng TCP để giảm tỷ lệ mất mát gói tin.",
        "correct": false
      },
      {
        "text": "Độ lệch xử lý giữa các gói tin (jitter) là 2.5ms.",
        "correct": true
      },
      {
        "text": "Số lượng gói tin được truyền là 150 gói tin.",
        "correct": false
      }
    ]
  },
  {
    "id": "p193-cau-119",
    "sourceLabel": "Câu 119",
    "page": 193,
    "source_pages": [
      193
    ],
    "topic": "Multicast & QoS",
    "prompt": "Những thông tin nào được sử dụng cho module Classifier trong router?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Source and Destination Address",
        "correct": true
      },
      {
        "text": "Source or Destination Port",
        "correct": true
      },
      {
        "text": "Advertising Router",
        "correct": false
      },
      {
        "text": "IP TTL",
        "correct": false
      }
    ]
  },
  {
    "id": "p193-cau-120",
    "sourceLabel": "Câu 120",
    "page": 193,
    "source_pages": [
      193
    ],
    "topic": "Multicast & QoS",
    "prompt": "Khẳng định nào sau đây hàm ý mạng hỗ trợ QoS?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Hệ thống mạng cần có khả năng mở rộng để đáp ứng nhu cầu của người dùng.",
        "correct": false
      },
      {
        "text": "Dữ liệu gửi qua mạng không bị thay đổi trong quá trình truyền.",
        "correct": false
      },
      {
        "text": "Hệ thống mạng cung cấp được dịch vụ theo các mức độ ổn định cho từng loại lưu lượng khác nhau.",
        "correct": true
      },
      {
        "text": "Dữ liệu truyền qua mạng không bị giám sát bởi một bên thứ ba.",
        "correct": false
      }
    ]
  },
  {
    "id": "p193-cau-121",
    "sourceLabel": "Câu 121",
    "page": 193,
    "source_pages": [
      193
    ],
    "topic": "Multicast & QoS",
    "prompt": "Mô hình QoS nào sau đây sử dụng DSCP bits để phân loại các gói tin IP thành 64 nhóm dịch vụ khả thi?",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "DiffServ",
        "correct": true
      },
      {
        "text": "FIFO",
        "correct": false
      },
      {
        "text": "best-effort",
        "correct": false
      },
      {
        "text": "IntServ",
        "correct": false
      }
    ]
  },
  {
    "id": "p193-cau-122",
    "sourceLabel": "Câu 122",
    "page": 193,
    "source_pages": [
      193
    ],
    "topic": "Multicast & QoS",
    "prompt": "Những yếu tố nào sau đây là các nguyên nhân chính tạo ra các vấn đề QoS?",
    "type": "multiple",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "Bad hardware",
        "correct": false
      },
      {
        "text": "Lack of bandwidth",
        "correct": true
      },
      {
        "text": "Latency and jitter",
        "correct": true
      },
      {
        "text": "Copper cables",
        "correct": false
      },
      {
        "text": "Packet loss",
        "correct": true
      }
    ]
  },
  {
    "id": "p193-cau-123",
    "sourceLabel": "Câu 123",
    "page": 193,
    "source_pages": [
      193,
      194
    ],
    "topic": "Multicast & QoS",
    "prompt": "Mô hình toán học nào được sử dụng để cài đặt giải pháp điều khiển lưu lượng mạng? (Gợi ý: cũng được cài đặt như một phần của qdisc trong nhân Linux).",
    "type": "single",
    "points": 1,
    "image": null,
    "explanation": null,
    "options": [
      {
        "text": "FIFO metering",
        "correct": false
      },
      {
        "text": "Token bucket",
        "correct": true
      },
      {
        "text": "Predictor or stacker",
        "correct": false
      },
      {
        "text": "RED",
        "correct": false
      }
    ]
  }
];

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
