# FU Study Studio

Trang luyện đề công khai đọc dữ liệu tĩnh trong js/data/ai.json. Chọn môn, đề, số câu và thời gian. Chế độ thi chỉ hiển thị đáp án sau khi nộp. Chế độ ôn cho phép xem lời giải từng câu. Kết quả gần nhất lưu trong trình duyệt.

## Tạo đề trên máy Windows

Cần Node.js, Git và Ollama. Cài các model dùng trên máy bằng các lệnh sau.

    ollama pull qwen3:4b
    ollama pull qwen3:8b
    ollama pull gpt-oss:20b

Chạy Tao-de.cmd trong thư mục Studio. Trình tạo đề dùng cổng 18763 trên máy và khởi động Ollama ở cổng 11537 khi cần. Giữ cửa sổ Studio đang chạy trong lúc xử lý.

1. Nhập mã môn, chọn model và chế độ. Với đề gốc, dùng ảnh một câu mỗi tệp hoặc văn bản có các lựa chọn A. B. C. trên từng dòng. Ngăn cách các câu bằng dòng ---PAGE---. Đề nhiều đáp án cần ghi rõ số lượng, ví dụ (Choose 3 answers). Với tài liệu, chọn Soạn đề mới và số câu từ 1 đến 100.
2. Bật dịch nếu cần. Khi chọn tệp, hệ thống tự đọc và tạo đề. Với ảnh hoặc PDF scan, kiểm tra ký hiệu và mã nguồn sau OCR. Tài liệu dài được lấy mẫu. Đề gốc giống hệt đã giải có thể dùng lại kết quả lưu trên máy.
3. Kiểm tra từng câu. Khi có lỗi, sửa nguồn và tiếp tục. Bấm kiểm tra bằng GPT để đọc nhận xét. AI có thể sai, cần đối chiếu với tài liệu. Nút Lưu & làm thử mở đề trong thư viện cục bộ.
4. Đề đã hoàn tất lưu ở Studio/library theo mã môn. Thư mục cache và các tệp JSON trong Studio chứa dữ liệu riêng. Không chia sẻ chúng. Chỉ bấm Đăng khi được phép công khai câu hỏi, lựa chọn, bản dịch và lời giải. Nút này chỉ hoạt động với bản Git chính của chủ dự án và quyền đẩy lên main.
## Tự đăng theo môn

Trong Studio, chọn mã môn và kiểm tra tùy chọn tự đăng trước khi chọn tệp. Mặc định bật cho đề mới. Chỉ nội dung bộ đề hoàn chỉnh được gửi lên nhánh main. Môn chưa có sẽ tự xuất hiện ở mục Đề thi theo môn khi GitHub Pages cập nhật. Tắt tự đăng nếu cần rà soát bằng GPT trước. Kiểm tra cấu trúc và số câu không chứng minh được đáp án đúng. Đề thiếu câu không tự đăng. Nếu mất mạng, xem thông báo rồi bấm Đăng lên FU Study để thử lại.
