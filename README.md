# Ôn thi AI Thực chiến (SFIA L3–L4)

Bộ đề luyện thi đánh giá năng lực AI: Python, NumPy, Pandas, ma trận, machine learning,
mạng nơ-ron, RAG, chi phí token, đạo đức và bảo mật. Có bấm giờ, chấm điểm theo từng phần và lời giải.

## Dùng

Mở `index.html` bằng trình duyệt (bấm đúp là được, không cần cài gì). Chọn đề, làm bài, bấm **Nộp bài**.
Lựa chọn và thời gian được lưu trong trình duyệt, tắt máy mở lại vẫn còn.

## Cấu trúc

| Đường dẫn | Nội dung |
| --- | --- |
| `index.html` | Trang chọn đề và làm bài, dùng chung cho mọi đề |
| `de/*.js` | Mỗi file một đề (câu hỏi, đáp án, lời giải) |
| `de/DINH-DANG.md` | Định dạng file đề |
| `nguon/*.md` | Bản gốc Markdown xuất từ tài liệu Claude, để đối chiếu |
| `kien-thuc/*.md` | Tài liệu kiến thức (tóm tắt, công thức, bẫy hay gặp), xem trên trang ở mục **Kiến thức** |
| `kien-thuc/*.pdf` | Bản PDF của tài liệu kiến thức |
| `tao-kien-thuc.js` | Chuyển `kien-thuc/*.md` thành `.js` cho trang: `node tao-kien-thuc.js` |
| `kiem-tra.js` | Kiểm tra mọi đề đúng định dạng: `node kiem-tra.js` |

## Thêm hoặc sửa tài liệu kiến thức

1. Sửa hoặc thêm file `kien-thuc/<tên>.md` (dòng đầu là `# Tiêu đề`).
2. Chạy `node tao-kien-thuc.js`; tài liệu mới thì thêm `<script src="kien-thuc/<tên>.js"></script>` vào `index.html`.
3. Chạy `node kiem-tra.js`.

## Thêm đề mới

1. Tạo `de/<ngày>-<tên-đề>.js` theo `de/DINH-DANG.md`.
2. Thêm một dòng `<script src="de/<tên file>.js"></script>` vào `index.html`, cạnh các dòng cũ.
3. Chạy `node kiem-tra.js` cho tới khi báo 0 lỗi.
