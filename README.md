# IP Lab Quiz

Web ôn tập được xây dựng từ `IP_cki.pdf`, gồm 316 câu hỏi và 56 hình minh họa.

## Cấu trúc

```text
.
├── index.html                   # Trang web chạy trực tiếp
├── app.js                       # File build: dữ liệu + ứng dụng
├── styles.css                   # File CSS build
├── data/
│   ├── IP_cki_questions.md      # Nguồn dữ liệu duy nhất
│   └── images/                  # Ảnh/sơ đồ của câu hỏi
├── src/
│   ├── app.js                   # Mã nguồn ứng dụng
│   └── styles.css               # Mã nguồn giao diện
├── scripts/
│   └── build.rb                 # Kiểm tra dữ liệu và build web
└── IP_cki.pdf                   # PDF nguồn
```

## Sử dụng

Mở trực tiếp `index.html`.

Sau khi sửa Markdown, ảnh hoặc mã nguồn:

```bash
ruby scripts/build.rb
```

Script sẽ kiểm tra ID trùng, ảnh bị thiếu và tạo lại `app.js`, `styles.css`.
