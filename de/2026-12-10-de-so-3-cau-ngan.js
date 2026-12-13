// Đề thi mô phỏng số 3 – Dạng câu ngắn: Toán tính toán & Python (70 câu)
DE_THI.push({
 "id": "2026-12-10-de-so-3-cau-ngan",
 "title": "Đề số 3 · 70 câu tính toán & Python",
 "date": "2026-12-10",
 "minutes": 90,
 "source": "https://claude.ai/artifact/F2DFQYvd6KpjNvwc5vCzNc",
 "sections": {
  "A": "Đại số tuyến tính",
  "B": "Xác suất – thống kê",
  "C": "Python: đoạn code in ra gì",
  "D": "Kiến thức ML/AI và logic nhanh"
 },
 "questions": [
  {
   "s": "A",
   "t": "Cho u = (1, 2, 3) và v = (4, −5, 6). Tích vô hướng u·v bằng:",
   "c": null,
   "o": [
    "32",
    "12",
    "−12",
    "(4, −10, 18)"
   ],
   "a": 1,
   "e": "1·4 + 2·(−5) + 3·6 = 4 − 10 + 18 = 12. Bẫy: quên dấu âm (ra 32) hoặc nhầm với nhân từng phần tử (ra vector)."
  },
  {
   "s": "A",
   "t": "Độ dài (chuẩn L2) của vector (3, 4, 12) là:",
   "c": null,
   "o": [
    "13",
    "19",
    "169",
    "7"
   ],
   "a": 0,
   "e": "√(9 + 16 + 144) = √169 = 13. Bẫy: cộng thẳng các thành phần (19) hoặc quên lấy căn (169)."
  },
  {
   "s": "A",
   "t": "Cho A = [[1, 2], [3, 4]] và B = [[0, 1], [1, 0]]. Tích AB bằng:",
   "c": null,
   "o": [
    "[[3, 4], [1, 2]]",
    "[[0, 2], [3, 0]]",
    "[[2, 1], [4, 3]]",
    "[[1, 3], [2, 4]]"
   ],
   "a": 2,
   "e": "Nhân B bên phải đổi chỗ hai CỘT của A. [[3, 4], [1, 2]] là BA (đổi hai hàng); [[0, 2], [3, 0]] là nhân từng phần tử."
  },
  {
   "s": "A",
   "t": "A có kích thước 3×4, B là 4×2, C là 2×5. Tích ABC có kích thước:",
   "c": null,
   "o": [
    "4×2",
    "3×2",
    "3×5",
    "Không nhân được"
   ],
   "a": 2,
   "e": "(3×4)(4×2) = 3×2, rồi (3×2)(2×5) = 3×5. Kích thước kết quả lấy số hàng của ma trận đầu và số cột của ma trận cuối."
  },
  {
   "s": "A",
   "t": "Định thức của ma trận [[2, 3], [1, 4]] là:",
   "c": null,
   "o": [
    "11",
    "5",
    "−5",
    "8"
   ],
   "a": 1,
   "e": "ad − bc = 2·4 − 3·1 = 5. Bẫy: cộng thay vì trừ (11) hoặc trừ ngược (−5)."
  },
  {
   "s": "A",
   "t": "Định thức của ma trận [[1, 2, 0], [0, 1, 3], [2, 0, 1]] là:",
   "c": null,
   "o": [
    "11",
    "13",
    "−11",
    "7"
   ],
   "a": 1,
   "e": "Khai triển theo hàng 1: 1·(1·1 − 3·0) − 2·(0·1 − 3·2) + 0 = 1 + 12 = 13. Bẫy hay gặp: sai dấu ở số hạng thứ hai."
  },
  {
   "s": "A",
   "t": "Ma trận nghịch đảo của [[2, 1], [5, 3]] là:",
   "c": null,
   "o": [
    "[[3, −1], [−5, 2]]",
    "[[−3, 1], [5, −2]]",
    "[[3, −5], [−1, 2]]",
    "[[1/2, 1], [1/5, 1/3]]"
   ],
   "a": 0,
   "e": "det = 2·3 − 1·5 = 1. Nghịch đảo 2×2 = (1/det)·[[d, −b], [−c, a]] = [[3, −1], [−5, 2]]. Phương án cuối là nghịch đảo từng phần tử, sai."
  },
  {
   "s": "A",
   "t": "Hạng (rank) của ma trận [[1, 2, 3], [2, 4, 6], [1, 0, 1]] là:",
   "c": null,
   "o": [
    "2",
    "3",
    "1",
    "0"
   ],
   "a": 0,
   "e": "Hàng 2 = 2 × hàng 1 nên phụ thuộc tuyến tính; hàng 3 không tỉ lệ với hàng 1. Còn 2 hàng độc lập → hạng 2."
  },
  {
   "s": "A",
   "t": "Các trị riêng (eigenvalue) của ma trận [[4, 1], [2, 3]] là:",
   "c": null,
   "o": [
    "4 và 3",
    "6 và 1",
    "−5 và −2",
    "5 và 2"
   ],
   "a": 3,
   "e": "Giải det(A − λI) = 0: (4 − λ)(3 − λ) − 2 = λ² − 7λ + 10 = 0 → λ = 5, λ = 2. Kiểm tra: tổng = vết = 7, tích = định thức = 10. \"4 và 3\" chỉ đúng với ma trận tam giác."
  },
  {
   "s": "A",
   "t": "Các trị riêng của ma trận tam giác trên [[2, 7, 1], [0, −1, 4], [0, 0, 3]] là:",
   "c": null,
   "o": [
    "2, 7, 1",
    "10, 0, 0",
    "2, −1, 3",
    "2, 4, 3"
   ],
   "a": 2,
   "e": "Với ma trận tam giác, trị riêng chính là các phần tử trên đường chéo chính: 2, −1, 3."
  },
  {
   "s": "A",
   "t": "Với A = [[2, 1], [1, 2]], cặp nào là vector riêng và trị riêng tương ứng của A?",
   "c": null,
   "o": [
    "(1, 0) với λ = 2",
    "(1, 2) với λ = 4",
    "(1, −1) với λ = 3",
    "(1, 1) với λ = 3"
   ],
   "a": 3,
   "e": "A·(1, 1) = (3, 3) = 3·(1, 1). Còn A·(1, −1) = (1, −1) nên (1, −1) có λ = 1, không phải 3; A·(1, 0) = (2, 1) không cùng phương với (1, 0)."
  },
  {
   "s": "A",
   "t": "Ma trận A cỡ 3×3 có các trị riêng 1, 2, 4. det(A) và tr(A) (vết) lần lượt là:",
   "c": null,
   "o": [
    "8 và 7",
    "7 và 8",
    "8 và 8",
    "7 và 7"
   ],
   "a": 0,
   "e": "Định thức = tích các trị riêng = 1·2·4 = 8; vết = tổng các trị riêng = 1 + 2 + 4 = 7."
  },
  {
   "s": "A",
   "t": "Nghiệm của hệ 2x + y = 5 và x − y = 1 là:",
   "c": null,
   "o": [
    "x = 1, y = 3",
    "x = 2, y = 1",
    "x = 3, y = −1",
    "x = 2, y = 3"
   ],
   "a": 1,
   "e": "Cộng hai phương trình: 3x = 6 → x = 2, y = 1. Phương án (3, −1) thỏa phương trình đầu nhưng không thỏa phương trình sau."
  },
  {
   "s": "A",
   "t": "Với hai ma trận A, B nhân được với nhau, (AB)ᵀ bằng:",
   "c": null,
   "o": [
    "AᵀBᵀ",
    "BA",
    "BᵀAᵀ",
    "ABᵀ"
   ],
   "a": 2,
   "e": "Chuyển vị của tích đảo thứ tự: (AB)ᵀ = BᵀAᵀ. AᵀBᵀ thường thậm chí không nhân được về kích thước."
  },
  {
   "s": "A",
   "t": "Cosine similarity giữa a = (1, 0, 1) và b = (0, 1, 1) là:",
   "c": null,
   "o": [
    "0,5",
    "1",
    "0",
    "0,707"
   ],
   "a": 0,
   "e": "a·b = 1; ‖a‖ = ‖b‖ = √2. cos = 1 / (√2·√2) = 0,5. Bẫy: chia cho √2 một lần (0,707)."
  },
  {
   "s": "A",
   "t": "Hình chiếu vuông góc của b = (2, 3) lên phương của a = (1, 1) là:",
   "c": null,
   "o": [
    "(5; 5)",
    "(1,25; 1,25)",
    "(2; 3)",
    "(2,5; 2,5)"
   ],
   "a": 3,
   "e": "proj = (a·b / a·a)·a = (5 / 2)·(1, 1) = (2,5; 2,5). Bẫy: quên chia a·a (ra (5; 5))."
  },
  {
   "s": "A",
   "t": "Các giá trị kỳ dị (singular value) của ma trận [[3, 0], [0, −4]] là:",
   "c": null,
   "o": [
    "3 và −4",
    "16 và 9",
    "4 và 3",
    "7 và 1"
   ],
   "a": 2,
   "e": "Giá trị kỳ dị = căn của trị riêng của AᵀA = diag(9, 16) → 3 và 4, luôn không âm và thường sắp giảm dần: 4, 3. Bẫy: lấy nguyên đường chéo (có số âm) hoặc quên lấy căn."
  },
  {
   "s": "A",
   "t": "Dữ liệu 3 mẫu, 2 feature, đã có trung bình mỗi cột bằng 0: X = [[1, 2], [−1, 0], [0, −2]]. Ma trận hiệp phương sai mẫu (chia n − 1) là:",
   "c": null,
   "o": [
    "[[2, 2], [2, 8]]",
    "[[2/3, 2/3], [2/3, 8/3]]",
    "[[1, 1], [1, 4]]",
    "[[1, 2], [2, 4]]"
   ],
   "a": 2,
   "e": "XᵀX = [[2, 2], [2, 8]]; chia n − 1 = 2 được [[1, 1], [1, 4]]. [[2, 2], [2, 8]] là quên chia; chia n = 3 cho phương án [[2/3, 2/3], [2/3, 8/3]] (hiệp phương sai tổng thể)."
  },
  {
   "s": "B",
   "t": "Gieo hai con xúc xắc cân đối. Xác suất tổng hai mặt bằng 7 là:",
   "c": null,
   "o": [
    "1/6",
    "1/12",
    "7/36",
    "1/36"
   ],
   "a": 0,
   "e": "Có 6 cặp (1,6), (2,5), …, (6,1) trên 36 kết quả → 6/36 = 1/6."
  },
  {
   "s": "B",
   "t": "A và B độc lập, P(A) = 0,5 và P(B) = 0,4. P(A ∪ B) bằng:",
   "c": null,
   "o": [
    "0,9",
    "0,2",
    "0,7",
    "0,8"
   ],
   "a": 2,
   "e": "P(A ∪ B) = P(A) + P(B) − P(A)·P(B) = 0,5 + 0,4 − 0,2 = 0,7. Bẫy: cộng thẳng (0,9), quên trừ phần giao."
  },
  {
   "s": "B",
   "t": "Một bệnh có tỷ lệ 1% dân số. Xét nghiệm cho dương tính với 90% người bệnh và 9% người khỏe. Một người xét nghiệm dương tính. Xác suất người đó thật sự mắc bệnh xấp xỉ:",
   "c": null,
   "o": [
    "90%",
    "9%",
    "1%",
    "50%"
   ],
   "a": 1,
   "e": "Bayes: 0,01·0,9 / (0,01·0,9 + 0,99·0,09) = 0,009 / 0,0981 ≈ 0,092. Bẫy kinh điển: nhầm P(dương | bệnh) = 90% với P(bệnh | dương)."
  },
  {
   "s": "B",
   "t": "Biến ngẫu nhiên X nhận giá trị 0, 1, 2 với xác suất lần lượt 0,2; 0,5; 0,3. Kỳ vọng E[X] là:",
   "c": null,
   "o": [
    "1,0",
    "1,5",
    "1,1",
    "0,9"
   ],
   "a": 2,
   "e": "E[X] = 0·0,2 + 1·0,5 + 2·0,3 = 1,1. Phương án 1,0 là trung bình cộng các giá trị, bỏ qua xác suất."
  },
  {
   "s": "B",
   "t": "Với X ở câu trên, phương sai Var(X) là:",
   "c": null,
   "o": [
    "0,7",
    "1,7",
    "1,21",
    "0,49"
   ],
   "a": 3,
   "e": "E[X²] = 0 + 0,5 + 4·0,3 = 1,7. Var = E[X²] − (E[X])² = 1,7 − 1,21 = 0,49. Bẫy: dừng ở E[X²] (1,7) hoặc lấy (E[X])² (1,21)."
  },
  {
   "s": "B",
   "t": "Dãy số liệu: 2, 3, 3, 5, 7, 10. Trung bình và trung vị lần lượt là:",
   "c": null,
   "o": [
    "5 và 3",
    "4 và 5",
    "5 và 5",
    "5 và 4"
   ],
   "a": 3,
   "e": "Trung bình = 30 / 6 = 5. Có 6 số (chẵn) nên trung vị = trung bình hai số giữa = (3 + 5) / 2 = 4."
  },
  {
   "s": "B",
   "t": "Dãy số liệu: 2, 4, 4, 4, 5, 5, 7, 9. Độ lệch chuẩn tổng thể (chia cho n) là:",
   "c": null,
   "o": [
    "2,14",
    "2",
    "4",
    "32"
   ],
   "a": 1,
   "e": "Trung bình = 5; tổng bình phương độ lệch = 9+1+1+1+0+0+4+16 = 32; phương sai = 32/8 = 4; độ lệch chuẩn = 2. 2,14 là độ lệch chuẩn mẫu (chia n − 1 = 7); 4 là phương sai, chưa lấy căn."
  },
  {
   "s": "B",
   "t": "Tung một đồng xu cân đối 4 lần. Xác suất được đúng 2 lần mặt ngửa là:",
   "c": null,
   "o": [
    "0,375",
    "0,5",
    "0,25",
    "0,0625"
   ],
   "a": 0,
   "e": "C(4,2)·(1/2)⁴ = 6/16 = 0,375. Bẫy: nghĩ \"một nửa số lần\" nên là 0,5, hoặc quên hệ số tổ hợp (0,0625)."
  },
  {
   "s": "B",
   "t": "Điểm thi X ~ N(100, 15²) (trung bình 100, độ lệch chuẩn 15). Tỷ lệ thí sinh có điểm trên 130 xấp xỉ:",
   "c": null,
   "o": [
    "5%",
    "2,3%",
    "16%",
    "0,15%"
   ],
   "a": 1,
   "e": "z = (130 − 100)/15 = 2. P(Z > 2) ≈ 2,3% (quy tắc 68–95–99,7: ngoài ±2σ khoảng 5%, chia đôi mỗi bên). 5% là cả hai đuôi; 16% ứng với z = 1."
  },
  {
   "s": "B",
   "t": "Điểm trung bình lớp là 70, độ lệch chuẩn 10. Một học sinh được 85 điểm. Điểm z của học sinh này là:",
   "c": null,
   "o": [
    "1,5",
    "15",
    "0,15",
    "8,5"
   ],
   "a": 0,
   "e": "z = (85 − 70) / 10 = 1,5. Bẫy: quên chia độ lệch chuẩn (15)."
  },
  {
   "s": "B",
   "t": "Lấy mẫu ngẫu nhiên 100 quan sát từ tổng thể có độ lệch chuẩn σ = 20. Sai số chuẩn (standard error) của trung bình mẫu là:",
   "c": null,
   "o": [
    "20",
    "2",
    "0,2",
    "200"
   ],
   "a": 1,
   "e": "SE = σ / √n = 20 / 10 = 2. Bẫy: chia cho n (0,2) hoặc nhầm với σ (20)."
  },
  {
   "s": "B",
   "t": "Mẫu n = 25 có trung bình 50, độ lệch chuẩn mẫu 10. Khoảng tin cậy 95% xấp xỉ cho trung bình (dùng z = 1,96) là:",
   "c": null,
   "o": [
    "46,1 đến 53,9",
    "48 đến 52",
    "30,4 đến 69,6",
    "44 đến 56"
   ],
   "a": 0,
   "e": "SE = 10 / √25 = 2. Khoảng = 50 ± 1,96·2 = 50 ± 3,92. Phương án 30,4–69,6 dùng nhầm độ lệch chuẩn thay cho sai số chuẩn."
  },
  {
   "s": "B",
   "t": "Thống kê 200 email: Spam có chữ 'free': 40; Spam không có: 10; Không spam có chữ 'free': 20; Không spam không có: 130. P(Spam | có chữ 'free') là:",
   "c": null,
   "o": [
    "2/3",
    "0,8",
    "0,2",
    "0,25"
   ],
   "a": 0,
   "e": "Có 40 + 20 = 60 email chứa 'free', trong đó 40 là spam → 40/60 = 2/3. 0,8 là P(có 'free' | Spam) = 40/50, đảo ngược điều kiện."
  },
  {
   "s": "B",
   "t": "X = [1, 2, 3, 4] và Y = [8, 6, 4, 2]. Hệ số tương quan Pearson giữa X và Y là:",
   "c": null,
   "o": [
    "1",
    "−1",
    "0",
    "−0,5"
   ],
   "a": 1,
   "e": "Y = 10 − 2X là quan hệ tuyến tính hoàn hảo, nghịch chiều → r = −1. Độ dốc −2 không ảnh hưởng độ lớn của r."
  },
  {
   "s": "B",
   "t": "Số khách đến quầy mỗi phút tuân theo phân phối Poisson với λ = 3. Xác suất trong một phút không có khách nào xấp xỉ:",
   "c": null,
   "o": [
    "0,05",
    "0",
    "0,33",
    "0,95"
   ],
   "a": 0,
   "e": "P(X = 0) = e^(−λ) = e^(−3) ≈ 0,0498."
  },
  {
   "s": "B",
   "t": "Ma trận nhầm lẫn của một mô hình: TP = 30, FP = 10, FN = 20, TN = 140. Precision và recall lần lượt là:",
   "c": null,
   "o": [
    "0,6 và 0,75",
    "0,75 và 0,6",
    "0,75 và 0,93",
    "0,85 và 0,6"
   ],
   "a": 1,
   "e": "Precision = TP/(TP + FP) = 30/40 = 0,75; Recall = TP/(TP + FN) = 30/50 = 0,6. 0,93 là specificity, 0,85 là accuracy."
  },
  {
   "s": "B",
   "t": "Giá trị thật y = [3, 5, 2], dự đoán ŷ = [2, 5, 4]. Sai số bình phương trung bình (MSE) là:\nTất cả đoạn code chạy bằng Python 3 với NumPy và pandas đã cài sẵn.",
   "c": null,
   "o": [
    "1",
    "≈ 1,67",
    "5",
    "3"
   ],
   "a": 1,
   "e": "Sai số: 1, 0, −2; bình phương: 1, 0, 4; trung bình = 5/3 ≈ 1,67. 1 là MAE; 5 là tổng, chưa chia; 3 là tổng sai số tuyệt đối."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "a = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a))",
   "o": [
    "3",
    "Lỗi",
    "[1, 2, 3, 4]",
    "4"
   ],
   "a": 3,
   "e": "b = a không sao chép list; a và b cùng trỏ một đối tượng, nên append qua b cũng làm a có 4 phần tử."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "x = [1, 2, 3, 4, 5, 6]\nprint(x[1:5:2])",
   "o": [
    "[1, 3, 5]",
    "[2, 4]",
    "[2, 4, 6]",
    "[2, 3, 4, 5]"
   ],
   "a": 1,
   "e": "Lấy từ chỉ số 1 đến trước 5, bước 2: chỉ số 1 và 3 → [2, 4]. Chỉ số 5 không được lấy (cận trên bị loại)."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "print(7 // 2, 7 % 2, 7 / 2)",
   "o": [
    "3 1 3.5",
    "3.5 1 3",
    "3 1 3",
    "3.5 0.5 3.5"
   ],
   "a": 0,
   "e": "// là chia lấy phần nguyên (3), % là số dư (1), / luôn trả số thực (3.5)."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "s = \"machine learning\"\nprint(s.split()[1][::-1])",
   "o": [
    "enihcam",
    "gninrael",
    "learning",
    "gninrael enihcam"
   ],
   "a": 1,
   "e": "split() tách theo khoảng trắng → ['machine', 'learning']; [1] lấy 'learning'; [::-1] đảo ngược chuỗi."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "d = {\"a\": 1, \"b\": 2}\nd[\"c\"] = d.get(\"a\", 0) + d.get(\"z\", 10)\nprint(d[\"c\"])",
   "o": [
    "1",
    "Lỗi KeyError",
    "10",
    "11"
   ],
   "a": 3,
   "e": "get trả giá trị nếu có khóa, ngược lại trả giá trị mặc định: 1 + 10 = 11. get không gây KeyError."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "print([i**2 for i in range(5) if i % 2 == 0])",
   "o": [
    "[4, 16]",
    "[0, 4, 16]",
    "[1, 9]",
    "[0, 1, 4, 9, 16]"
   ],
   "a": 1,
   "e": "range(5) = 0..4; giữ số chẵn 0, 2, 4 rồi bình phương → [0, 4, 16]. Bẫy: quên 0 là số chẵn."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "def f(x, lst=[]):\n    lst.append(x)\n    return lst\n\nf(1)\nf(2)\nprint(f(3))",
   "o": [
    "[3]",
    "[1, 3]",
    "Lỗi",
    "[1, 2, 3]"
   ],
   "a": 3,
   "e": "Giá trị mặc định lst=[] chỉ được tạo một lần khi định nghĩa hàm và dùng chung giữa các lần gọi."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "import numpy as np\na = np.array([[1, 2], [3, 4]])\nprint(a.sum(axis=0))",
   "o": [
    "[3 7]",
    "10",
    "[[4 6]]",
    "[4 6]"
   ],
   "a": 3,
   "e": "axis=0 gộp các hàng lại, cho tổng từng cột: [1+3, 2+4] = [4 6]. axis=1 mới cho tổng từng hàng [3 7]."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "import numpy as np\na = np.array([1, 2, 3])\nb = np.array([[10], [20]])\nprint((a + b).shape)",
   "o": [
    "(3,)",
    "(3, 2)",
    "(2, 3)",
    "Lỗi vì khác kích thước"
   ],
   "a": 2,
   "e": "Broadcasting: (3,) được coi là (1, 3), cộng với (2, 1) → (2, 3)."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?\n(NumPy in ma trận 2×2 trên hai dòng; ở đây viết gộp một dòng.)",
   "c": "import numpy as np\nA = np.array([[1, 2], [3, 4]])\nprint(A @ A)",
   "o": [
    "[[ 7 10]  [15 22]]",
    "[[ 1  4]  [ 9 16]]",
    "[[ 2  4]  [ 6  8]]",
    "[[ 7 15]  [10 22]]"
   ],
   "a": 0,
   "e": "@ là nhân ma trận: hàng 1 = [1·1 + 2·3, 1·2 + 2·4] = [7, 10]; hàng 2 = [15, 22]. A * A mới là bình phương từng phần tử."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "t = (1, 2, 3)\ntry:\n    t[0] = 10\n    print(\"ok\")\nexcept TypeError:\n    print(\"lỗi\")",
   "o": [
    "ok",
    "lỗi",
    "(10, 2, 3)",
    "Không in gì"
   ],
   "a": 1,
   "e": "Tuple là bất biến; gán t[0] gây TypeError nên chạy vào nhánh except."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "x = 5\n\ndef g():\n    x = 10\n    return x\n\ng()\nprint(x)",
   "o": [
    "5",
    "10",
    "Lỗi",
    "None"
   ],
   "a": 0,
   "e": "x = 10 trong hàm tạo biến cục bộ mới, không đổi biến x toàn cục."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "print(sorted([\"banana\", \"apple\", \"Cherry\"]))",
   "o": [
    "['Cherry', 'apple', 'banana']",
    "['apple', 'banana', 'Cherry']",
    "['apple', 'Cherry', 'banana']",
    "['banana', 'apple', 'Cherry']"
   ],
   "a": 0,
   "e": "So sánh chuỗi theo mã ký tự: chữ hoa (C = 67) đứng trước chữ thường (a = 97), nên 'Cherry' lên đầu."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "nums = [3, 1, 2]\nresult = nums.sort()\nprint(result)",
   "o": [
    "[1, 2, 3]",
    "[3, 1, 2]",
    "None",
    "Lỗi"
   ],
   "a": 2,
   "e": "list.sort() sắp xếp tại chỗ và trả về None. Muốn nhận list mới phải dùng sorted(nums)."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "import pandas as pd\ndf = pd.DataFrame({\"x\": [1, 2, None, 4]})\nprint(df[\"x\"].mean())",
   "o": [
    "2.3333333333333335",
    "1.75",
    "nan",
    "2.5"
   ],
   "a": 0,
   "e": "pandas bỏ qua giá trị thiếu khi tính mean: (1 + 2 + 4)/3 ≈ 2.333. 1.75 là chia 4, coi giá trị thiếu là 0."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "print(0.1 + 0.2 == 0.3)",
   "o": [
    "True",
    "Lỗi",
    "0.3",
    "False"
   ],
   "a": 3,
   "e": "Số thực dấu phẩy động không biểu diễn chính xác 0,1 và 0,2; tổng là 0.30000000000000004. So sánh số thực nên dùng math.isclose."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "a = [[0] * 2] * 3\na[0][0] = 1\nprint(a)",
   "o": [
    "[[1, 0], [0, 0], [0, 0]]",
    "[[1, 1], [0, 0], [0, 0]]",
    "Lỗi",
    "[[1, 0], [1, 0], [1, 0]]"
   ],
   "a": 3,
   "e": "* 3 nhân bản tham chiếu tới cùng một list con, nên sửa một hàng thì cả ba hàng đổi. Cách đúng: [[0] * 2 for _ in range(3)]."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "count = 0\nfor i in range(3):\n    for j in range(i):\n        count += 1\nprint(count)",
   "o": [
    "9",
    "6",
    "3",
    "0"
   ],
   "a": 2,
   "e": "i = 0 → 0 lần, i = 1 → 1 lần, i = 2 → 2 lần; tổng 3."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "print(list(zip([1, 2, 3], \"ab\")))",
   "o": [
    "[(1, 'a'), (2, 'b'), (3, None)]",
    "[(1, 'ab'), (2, 'ab'), (3, 'ab')]",
    "Lỗi vì khác độ dài",
    "[(1, 'a'), (2, 'b')]"
   ],
   "a": 3,
   "e": "zip dừng ở chuỗi ngắn nhất (2 phần tử), không báo lỗi và không điền None."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "import numpy as np\nx = np.array([1, 2, 3, 4])\nprint(x[x > 2] * 2)",
   "o": [
    "[False False  True  True]",
    "[2 4 6 8]",
    "[6 8]",
    "[3 4]"
   ],
   "a": 2,
   "e": "x > 2 tạo mặt nạ boolean; x[mask] lấy [3, 4]; nhân 2 → [6 8]."
  },
  {
   "s": "D",
   "t": "Mô hình đạt accuracy 99% trên tập train nhưng 60% trên tập test. Hiện tượng này là:",
   "c": null,
   "o": [
    "Underfitting (chưa khớp)",
    "Overfitting (quá khớp)",
    "Data drift",
    "Mô hình đã tối ưu"
   ],
   "a": 1,
   "e": "Học thuộc dữ liệu train nhưng không tổng quát hóa. Underfitting là khi cả train lẫn test đều thấp."
  },
  {
   "s": "D",
   "t": "Hàm kích hoạt nào phù hợp nhất cho lớp đầu ra của bài toán phân loại nhị phân, khi cần xác suất trong khoảng (0, 1)?",
   "c": null,
   "o": [
    "ReLU",
    "Tanh",
    "Không dùng hàm kích hoạt",
    "Sigmoid"
   ],
   "a": 3,
   "e": "Sigmoid đưa mọi số thực về (0, 1). ReLU không giới hạn trên; tanh cho (−1, 1)."
  },
  {
   "s": "D",
   "t": "softmax([0, ln 2]) bằng:",
   "c": null,
   "o": [
    "[0, 1]",
    "[1/2, 1/2]",
    "[1/3, 2/3]",
    "[0, ln 2]"
   ],
   "a": 2,
   "e": "e⁰ = 1, e^(ln 2) = 2; chia tổng 3 → [1/3, 2/3]."
  },
  {
   "s": "D",
   "t": "Khi huấn luyện bằng gradient descent, loss tăng vọt và dao động mạnh ngay từ các bước đầu. Nguyên nhân có khả năng nhất là:",
   "c": null,
   "o": [
    "Learning rate quá nhỏ",
    "Dữ liệu quá nhiều",
    "Learning rate quá lớn",
    "Số epoch quá ít"
   ],
   "a": 2,
   "e": "Bước nhảy quá lớn vượt qua điểm cực tiểu và văng ra xa. Learning rate quá nhỏ thì loss giảm chậm chứ không tăng vọt."
  },
  {
   "s": "D",
   "t": "Lớp fully-connected (Dense) nhận vector 100 chiều, cho ra 10 chiều, có bias. Số tham số là:",
   "c": null,
   "o": [
    "1000",
    "110",
    "1100",
    "1010"
   ],
   "a": 3,
   "e": "Trọng số 100 × 10 = 1000, cộng 10 bias = 1010."
  },
  {
   "s": "D",
   "t": "Lớp Conv2D: kernel 3×3, ảnh vào 3 kênh (RGB), 16 bộ lọc, có bias. Số tham số là:",
   "c": null,
   "o": [
    "432",
    "448",
    "144",
    "160"
   ],
   "a": 1,
   "e": "Mỗi bộ lọc có 3·3·3 = 27 trọng số + 1 bias = 28; nhân 16 bộ lọc = 448. 432 là quên bias; 144 là quên số kênh đầu vào."
  },
  {
   "s": "D",
   "t": "Dữ liệu có 95% mẫu âm tính. Mô hình luôn dự đoán 'âm tính'. Accuracy và recall (lớp dương) lần lượt là:",
   "c": null,
   "o": [
    "95% và 95%",
    "5% và 100%",
    "95% và 0%",
    "50% và 0%"
   ],
   "a": 2,
   "e": "Đúng hết 95% mẫu âm → accuracy 95%, nhưng không bắt được mẫu dương nào → recall 0%. Đây là lý do accuracy gây hiểu lầm khi dữ liệu mất cân bằng."
  },
  {
   "s": "D",
   "t": "Dùng 5-fold cross-validation trên 1.000 mẫu. Mỗi lần đánh giá dùng bao nhiêu mẫu cho validation?",
   "c": null,
   "o": [
    "800",
    "500",
    "200",
    "1.000"
   ],
   "a": 2,
   "e": "Chia 1.000 mẫu thành 5 phần, mỗi phần 200; mỗi vòng dùng 1 phần làm validation và 4 phần (800) để huấn luyện."
  },
  {
   "s": "D",
   "t": "ReLU(−3) + sigmoid(0) bằng:",
   "c": null,
   "o": [
    "−2,5",
    "1",
    "−3",
    "0,5"
   ],
   "a": 3,
   "e": "ReLU(−3) = max(0, −3) = 0; sigmoid(0) = 1/(1 + e⁰) = 0,5."
  },
  {
   "s": "D",
   "t": "Trong Transformer chuẩn, chi phí tính self-attention tăng theo độ dài chuỗi n như thế nào?",
   "c": null,
   "o": [
    "Tuyến tính, O(n)",
    "Bậc hai, O(n²)",
    "Bậc ba, O(n³)",
    "Không phụ thuộc n"
   ],
   "a": 1,
   "e": "Mỗi token tính điểm với mọi token khác → ma trận n × n."
  },
  {
   "s": "D",
   "t": "Số tiếp theo của dãy 2, 6, 12, 20, 30, … là:",
   "c": null,
   "o": [
    "42",
    "40",
    "36",
    "44"
   ],
   "a": 0,
   "e": "Hiệu liên tiếp là 4, 6, 8, 10, nên tiếp theo cộng 12 → 42. Hoặc: số thứ n là n(n + 1)."
  },
  {
   "s": "D",
   "t": "Biết: \"Mọi mô hình X đều là mô hình học sâu\" và \"Một số mô hình học sâu chạy được trên điện thoại\". Kết luận nào chắc chắn đúng?",
   "c": null,
   "o": [
    "Một số mô hình X chạy được trên điện thoại",
    "Không mô hình X nào chạy được trên điện thoại",
    "Mọi mô hình X đều chạy được trên điện thoại",
    "Không kết luận chắc chắn được mô hình X nào chạy được trên điện thoại"
   ],
   "a": 3,
   "e": "Các mô hình học sâu chạy được trên điện thoại có thể hoàn toàn nằm ngoài nhóm X, nên không suy ra được gì chắc chắn về X."
  },
  {
   "s": "D",
   "t": "5 máy sản xuất 5 sản phẩm trong 5 phút. Hỏi 100 máy sản xuất 100 sản phẩm trong bao lâu?",
   "c": null,
   "o": [
    "100 phút",
    "1 phút",
    "20 phút",
    "5 phút"
   ],
   "a": 3,
   "e": "Mỗi máy làm 1 sản phẩm trong 5 phút. 100 máy làm song song 100 sản phẩm vẫn mất 5 phút."
  },
  {
   "s": "D",
   "t": "Prompt injection trong ứng dụng LLM là:",
   "c": null,
   "o": [
    "Đưa quá nhiều token vào prompt khiến mô hình chạy chậm",
    "Lỗi cú pháp khi lập trình viên viết prompt sai định dạng",
    "Chèn chỉ dẫn vào dữ liệu đầu vào (tin nhắn, tài liệu, trang web) để mô hình làm theo ý kẻ tấn công",
    "Kỹ thuật tối ưu prompt để tăng độ chính xác của mô hình"
   ],
   "a": 2,
   "e": "Là rủi ro số 1 trong OWASP Top 10 cho ứng dụng LLM; có thể đến trực tiếp từ người dùng hoặc gián tiếp qua nội dung mô hình đọc."
  },
  {
   "s": "D",
   "t": "Mô hình nhận diện giọng nói được huấn luyện với 90% dữ liệu giọng miền Bắc và nhận diện giọng miền Trung kém hẳn. Đây là loại thiên kiến nào?",
   "c": null,
   "o": [
    "Thiên kiến lấy mẫu (dữ liệu không đại diện)",
    "Thiên kiến xác nhận của người dùng",
    "Overfitting do mô hình quá nhỏ",
    "Thiên kiến do learning rate"
   ],
   "a": 0,
   "e": "Dữ liệu huấn luyện không đại diện cho mọi nhóm người dùng, nên mô hình kém trên nhóm thiếu dữ liệu."
  }
 ]
});
