// Đề luyện tập 60 câu – AI Thực chiến (chỉ 12 câu kiểm được đáp án bằng Python; đề gốc không có đáp án)
DE_THI.push({
 "id": "2026-11-10-de-luyen-60-cau",
 "title": "Đề luyện 60 câu · AI thực chiến (12 câu tính được)",
 "date": "2026-11-10",
 "minutes": 18,
 "source": "https://claude.ai/artifact/WBNiknBtTMDuctQKxMvwQj",
 "sections": {
  "1": "Toán học & Tư duy định lượng",
  "2": "Lập trình & Xử lý dữ liệu",
  "3": "AI & Tư duy sản phẩm AI",
  "4": "Logic, Đạo đức & Hành vi"
 },
 "questions": [
  {
   "s": "1",
   "t": "Một bệnh hiếm gặp ở 1% dân số. Xét nghiệm phát hiện đúng 90% người bệnh, nhưng cũng báo dương tính nhầm ở 9% người khỏe. Một người có kết quả dương tính. Xác suất người đó thật sự mắc bệnh xấp xỉ bao nhiêu?",
   "c": null,
   "o": [
    "Khoảng 90%",
    "Khoảng 9%",
    "Khoảng 50%",
    "Khoảng 1%"
   ],
   "a": 1,
   "e": "(Đề gốc không có đáp án; đáp án tự kiểm bằng Python.) 0,9 × 0,01 / (0,9 × 0,01 + 0,09 × 0,99) = 0,009 / 0,0981 ≈ 9,2%."
  },
  {
   "s": "1",
   "t": "PCA trên 8 feature cho các trị riêng (xếp giảm dần, tổng bằng 9): 3 · 2 · 1,5 · 1 · 0,5 · 0,5 · 0,3 · 0,2. Cần giữ ít nhất 80% phương sai. Cần tối thiểu bao nhiêu thành phần chính?",
   "c": null,
   "o": [
    "2",
    "3",
    "5",
    "4"
   ],
   "a": 3,
   "e": "(Đề gốc không có đáp án; đáp án tự kiểm bằng Python.) Tổng 9, ngưỡng 80% = 7,2. Tích lũy: 3 → 5 → 6,5 (72,2%) → 7,5 (83,3%). Cần 4 thành phần."
  },
  {
   "s": "1",
   "t": "Bộ lọc spam đánh dấu 100 email là spam, trong đó 80 email đúng là spam. Hộp thư thực tế có tổng cộng 200 email spam. Precision và recall của bộ lọc là bao nhiêu?",
   "c": null,
   "o": [
    "Precision 80%, recall 40%",
    "Precision 40%, recall 80%",
    "Precision 80%, recall 80%",
    "Precision 40%, recall 40%"
   ],
   "a": 0,
   "e": "(Đề gốc không có đáp án; đáp án tự kiểm bằng Python.) Precision = 80/100 = 80%; recall = 80/200 = 40%."
  },
  {
   "s": "1",
   "t": "Hai embedding a = (3, 4) và b = (6, 8). Độ tương đồng cosine giữa a và b là bao nhiêu?",
   "c": null,
   "o": [
    "0",
    "0,5",
    "5",
    "1"
   ],
   "a": 3,
   "e": "(Đề gốc không có đáp án; đáp án tự kiểm bằng Python.) b = 2a nên cùng hướng: a·b = 50, ‖a‖‖b‖ = 5 × 10 = 50, cosine = 1."
  },
  {
   "s": "1",
   "t": "Một batch 32 câu, mỗi câu là vector 768 chiều (ma trận X: 32 × 768), đi qua lớp phân loại 10 lớp có ma trận trọng số W: 768 × 10. Kết quả X·W có kích thước bao nhiêu?",
   "c": null,
   "o": [
    "32 × 10",
    "768 × 10",
    "32 × 768",
    "10 × 32"
   ],
   "a": 0,
   "e": "(Đề gốc không có đáp án; đáp án tự kiểm bằng Python.) (32 × 768) · (768 × 10) = 32 × 10."
  },
  {
   "s": "1",
   "t": "Công ty có 9 nhân viên lương 10 triệu/tháng và một giám đốc lương 500 triệu/tháng. Tin tuyển dụng ghi \"lương trung bình 59 triệu\". Con số nào phản ánh mức lương điển hình tốt nhất?",
   "c": null,
   "o": [
    "Trung bình: 59 triệu",
    "Trung vị: 10 triệu",
    "Lớn nhất: 500 triệu",
    "Tổng: 590 triệu"
   ],
   "a": 1,
   "e": "(Đề gốc không có đáp án; đáp án tự kiểm bằng Python.) Trung bình = 590/10 = 59 triệu bị kéo lên bởi một giá trị ngoại lai; trung vị = 10 triệu đúng với 9/10 người."
  },
  {
   "s": "1",
   "t": "Hàm mất mát f(w) = w², đạo hàm f'(w) = 2w. Đang ở w = 3, dùng gradient descent với learning rate 0,1. Giá trị w sau một bước là bao nhiêu?",
   "c": null,
   "o": [
    "2,4",
    "3,6",
    "2,7",
    "0,6"
   ],
   "a": 0,
   "e": "(Đề gốc không có đáp án; đáp án tự kiểm bằng Python.) w mới = 3 − 0,1 × 2 × 3 = 2,4."
  },
  {
   "s": "2",
   "t": "Hàm sau được gọi nhiều lần trong server, và người dùng thấy tag của người khác. Nguyên nhân?",
   "c": "def add_tag(tag, tags=[]):\n    tags.append(tag)\n    return tags",
   "o": [
    "Python chạy quá chậm nên dữ liệu bị lẫn vào nhau.",
    "Biến toàn cục bị xóa mất giữa các lần gọi hàm.",
    "List mặc định được tạo một lần, dùng chung mọi lần gọi.",
    "Hàm append không trả về giá trị nào nên bị lỗi."
   ],
   "a": 2,
   "e": "(Đề gốc không có đáp án; đáp án tự kiểm bằng Python.) Chạy thử: add_tag(\"u1\") rồi add_tag(\"u2\") đều trả về [\"u1\", \"u2\"]; giá trị mặc định chỉ tạo một lần khi định nghĩa hàm."
  },
  {
   "s": "2",
   "t": "Tìm một số trong mảng 1 triệu phần tử đã sắp xếp bằng tìm kiếm nhị phân. Số bước so sánh tối đa xấp xỉ bao nhiêu?",
   "c": null,
   "o": [
    "1.000.000",
    "1.000",
    "20",
    "500.000"
   ],
   "a": 2,
   "e": "(Đề gốc không có đáp án; đáp án tự kiểm bằng Python.) log₂(1.000.000) ≈ 19,9 → tối đa 20 bước so sánh."
  },
  {
   "s": "3",
   "t": "Cần chạy một model 13 tỷ tham số trên GPU 24 GB. Kết luận nào đúng nhất?",
   "c": null,
   "o": [
    "FP16 cần ~26 GB nên không vừa; lượng tử hóa INT8 rồi đo lại.",
    "FP16 vừa đủ, vì 13 tỷ tham số chỉ chiếm khoảng 13 GB.",
    "Dùng FP32 để giữ độ chính xác cao nhất khi chạy model.",
    "Xóa bớt một nửa số tầng của model để giảm bộ nhớ."
   ],
   "a": 0,
   "e": "(Đề gốc không có đáp án; đáp án tự kiểm bằng Python.) 13×10⁹ × 2 byte = 26 GB > 24 GB (chưa kể KV cache); INT8 ≈ 13 GB."
  },
  {
   "s": "3",
   "t": "Tăng độ dài context của Transformer (self-attention chuẩn) từ 8.000 lên 16.000 token. Chi phí tính ma trận attention thay đổi thế nào?",
   "c": null,
   "o": [
    "Tăng gấp đôi",
    "Không thay đổi",
    "Tăng gấp 8 lần",
    "Tăng khoảng 4 lần"
   ],
   "a": 3,
   "e": "(Đề gốc không có đáp án; đáp án tự kiểm bằng Python.) Ma trận attention n × n: (16.000/8.000)² = 4 lần."
  },
  {
   "s": "4",
   "t": "Quy định: \"Nếu có chứng chỉ IELTS 6.5 thì được miễn học tiếng Anh.\" Bạn Lan được miễn học tiếng Anh. Kết luận nào đúng?",
   "c": null,
   "o": [
    "Chưa chắc Lan có IELTS 6.5; có thể được miễn vì lý do khác.",
    "Lan chắc chắn có IELTS 6.5, vì đó là điều kiện để được miễn.",
    "Lan chắc chắn không có IELTS, vì quy định không nhắc tới Lan.",
    "Không kết luận được gì, vì bản thân quy định bị sai logic."
   ],
   "a": 0,
   "e": "(Đề gốc không có đáp án; đáp án tự kiểm bằng Python.) P → Q và Q đúng không suy ra P đúng (khẳng định hệ quả); bảng chân trị có cả P đúng và P sai."
  }
 ]
});
