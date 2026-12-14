// Đề số 6 – Tổng hợp nâng cao 60 câu đủ 4 Module (AI Thực chiến SFIA L3–L4)
DE_THI.push({
 "id": "2026-12-14-de-so-6",
 "title": "Đề số 6 · 60 câu nâng cao đủ 4 Module",
 "date": "2026-12-14",
 "minutes": 90,
 "sections": {
  "1": "Module 1: Toán học & Tư duy Định lượng",
  "2": "Module 2: Lập trình Python, NumPy & Pandas",
  "3": "Module 3: Machine Learning, Deep Learning & RAG/MVP",
  "4": "Module 4: Tư duy Logic, Đạo đức, Bảo mật & Tình huống"
 },
 "questions": [
  {
   "s": "1",
   "t": "Cho ma trận A kích thước 3 × 4, ma trận B kích thước 4 × 2 và ma trận C kích thước 2 × 5. Tích (A × B) × C có kích thước bao nhiêu và tổng số phép nhân vô hướng tối thiểu khi nhân theo thứ tự (A × B) trước rồi nhân C là bao nhiêu?",
   "c": null,
   "o": [
    "Kích thước 3 × 5; 54 phép nhân",
    "Kích thước 3 × 5; 70 phép nhân",
    "Kích thước 4 × 5; 54 phép nhân",
    "Kích thước 3 × 5; 64 phép nhân"
   ],
   "a": 0,
   "e": "A(3×4) × B(4×2) cho ma trận (3×2) tốn 3×4×2 = 24 phép nhân.\nTiếp theo (3×2) × C(2×5) cho ma trận (3×5) tốn 3×2×5 = 30 phép nhân.\nTổng = 24 + 30 = 54 phép nhân."
  },
  {
   "s": "1",
   "t": "Cho ma trận A = [[3, 6], [2, k]]. Giá trị nào của k làm ma trận A KHÔNG khả nghịch (suy biến)?",
   "c": null,
   "o": [
    "k = 3",
    "k = 4",
    "k = −4",
    "k = 0"
   ],
   "a": 1,
   "e": "Ma trận không khả nghịch khi định thức det(A) = 0.\ndet(A) = 3k − 6×2 = 3k − 12 = 0 ⇔ k = 4."
  },
  {
   "s": "1",
   "t": "Tính khoảng cách Euclidean (L2) và khoảng cách Manhattan (L1) giữa hai điểm p = (1, −2, 5) và q = (4, 2, 5).",
   "c": null,
   "o": [
    "L2 = 7; L1 = 5",
    "L2 = 25; L1 = 7",
    "L2 = 5; L1 = 7",
    "L2 = 5; L1 = 1"
   ],
   "a": 2,
   "e": "Hiệu tọa độ: |1−4| = 3, |−2−2| = 4, |5−5| = 0.\n- L1 (Manhattan) = 3 + 4 + 0 = 7.\n- L2 (Euclidean) = √(3² + 4² + 0²) = √25 = 5."
  },
  {
   "s": "1",
   "t": "Chiếu trực giao (orthogonal projection) của vector u = (4, 3) lên vector đơn vị e = (1, 0) có độ dài bằng bao nhiêu, và thành phần vuông góc với e là vector nào?",
   "c": null,
   "o": [
    "Độ dài 3; thành phần vuông góc (4, 0)",
    "Độ dài 5; thành phần vuông góc (0, 3)",
    "Độ dài 4; thành phần vuông góc (4, 0)",
    "Độ dài 4; thành phần vuông góc (0, 3)"
   ],
   "a": 3,
   "e": "Hình chiếu của u lên e: proj_e(u) = (u · e) e = 4 × (1, 0) = (4, 0), độ dài = 4.\nThành phần vuông góc = u − proj_e(u) = (4, 3) − (4, 0) = (0, 3)."
  },
  {
   "s": "1",
   "t": "Nếu một ma trận vuông A (3 × 3) có định thức det(A) = 5, thì định thức của ma trận 2A bằng bao nhiêu?",
   "c": null,
   "o": [
    "40",
    "10",
    "30",
    "25"
   ],
   "a": 0,
   "e": "Với ma trận vuông cỡ n × n, det(cA) = cⁿ · det(A).\nỞ đây n = 3, c = 2 → det(2A) = 2³ × 5 = 8 × 5 = 40.\nBẫy: nhân thẳng 2 × 5 = 10."
  },
  {
   "s": "1",
   "t": "Trong phép phân rã giá trị kỳ dị (SVD) của ma trận X kích thước m × n: X = U Σ Vᵀ. Nếu X có hạng (rank) r, khẳng định nào sau đây ĐÚNG?",
   "c": null,
   "o": [
    "Σ chỉ chứa các giá trị âm hoặc bằng 0.",
    "Số giá trị kỳ dị khác 0 trên đường chéo của Σ bằng đúng r.",
    "U và V bắt buộc phải là cùng một ma trận.",
    "SVD chỉ áp dụng được cho ma trận vuông đối xứng."
   ],
   "a": 1,
   "e": "SVD áp dụng cho MỌI ma trận m × n (không cần vuông). Các giá trị kỳ dị σᵢ ≥ 0, và số giá trị σᵢ > 0 chính bằng rank(X) = r."
  },
  {
   "s": "1",
   "t": "Một dây chuyền sản xuất có 2 máy: Máy I sản xuất 60% sản phẩm với tỷ lệ lỗi 2%; Máy II sản xuất 40% sản phẩm với tỷ lệ lỗi 5%. Chọn ngẫu nhiên 1 sản phẩm thấy bị lỗi. Xác suất sản phẩm đó do Máy II sản xuất là bao nhiêu?",
   "c": null,
   "o": [
    "37.5%",
    "50.0%",
    "62.5%",
    "40.0%"
   ],
   "a": 2,
   "e": "P(Lỗi) = 0.6×0.02 + 0.4×0.05 = 0.012 + 0.020 = 0.032.\nP(Máy II | Lỗi) = 0.020 / 0.032 = 20 / 32 = 0.625 (62.5%)."
  },
  {
   "s": "1",
   "t": "Tung một đồng xu cân đối 4 lần độc lập. Xác suất để mặt ngửa xuất hiện ĐÚNG 2 lần là bao nhiêu?",
   "c": null,
   "o": [
    "1/2",
    "1/4",
    "5/16",
    "3/8"
   ],
   "a": 3,
   "e": "Phân phối nhị thức Bin(n=4, p=0.5):\nP(X = 2) = C(4, 2) × (0.5)² × (0.5)² = 6 × (1/16) = 6/16 = 3/8."
  },
  {
   "s": "1",
   "t": "Hai biến ngẫu nhiên độc lập X và Y có Var(X) = 4 và Var(Y) = 9. Giá trị của Var(2X − Y + 5) bằng bao nhiêu?",
   "c": null,
   "o": [
    "25",
    "7",
    "17",
    "30"
   ],
   "a": 0,
   "e": "Với X, Y độc lập: Var(aX + bY + c) = a²Var(X) + b²Var(Y) (hằng số c không ảnh hưởng phương sai, dấu trừ bị bình phương thành dương).\nVar(2X − Y + 5) = 2²×4 + (−1)²×9 = 16 + 9 = 25."
  },
  {
   "s": "1",
   "t": "Cho dãy số đã sắp xếp: [10, 12, 14, 16, 18, 100]. Trung bình (mean) và trung vị (median) của dãy lần lượt là bao nhiêu?",
   "c": null,
   "o": [
    "Mean = 15; Median = 28.33",
    "Mean ≈ 28.33; Median = 15",
    "Mean ≈ 28.33; Median = 16",
    "Mean = 28; Median = 14"
   ],
   "a": 1,
   "e": "- Mean = (10 + 12 + 14 + 16 + 18 + 100) / 6 = 170 / 6 ≈ 28.33 (bị kéo mạnh bởi outlier 100).\n- Median (n = 6 chẵn) = trung bình 2 phần tử giữa = (14 + 16) / 2 = 15 (bền vững trước outlier)."
  },
  {
   "s": "1",
   "t": "Một mô hình phân lớp nhị phân trên 1.000 mẫu có Specificity (TNR) = 96%, Recall (TPR) = 80%, và có 100 mẫu dương tính thật. Số lượng False Positives (FP) là bao nhiêu?",
   "c": null,
   "o": [
    "20",
    "4",
    "36",
    "40"
   ],
   "a": 2,
   "e": "Số mẫu dương thật = 100 → Số mẫu âm thật = 1.000 − 100 = 900.\nFPR = 1 − Specificity = 1 − 0.96 = 0.04.\nFP = FPR × (số mẫu âm thật) = 0.04 × 900 = 36."
  },
  {
   "s": "1",
   "t": "Khi hạ ngưỡng phân loại (decision threshold) của một mô hình logistic regression từ 0.5 xuống 0.25 trên tập dữ liệu mất cân bằng, xu hướng nào sau đây ĐÚNG?",
   "c": null,
   "o": [
    "Recall giảm và Precision tăng",
    "Cả Recall và Specificity đều tăng",
    "ROC-AUC thay đổi tăng lên đáng kể",
    "Recall tăng (hoặc giữ nguyên) và số lượng False Positive tăng (hoặc giữ nguyên)"
   ],
   "a": 3,
   "e": "Hạ ngưỡng khiến mô hình gán nhãn dương (1) nhiều hơn → bắt được nhiều dương thật hơn (Recall không giảm), nhưng đồng thời báo nhầm nhiều âm thật hơn (FP không giảm, Specificity giảm). Lưu ý: ROC-AUC tính trên mọi ngưỡng nên KHÔNG đổi khi chỉ đổi ngưỡng."
  },
  {
   "s": "1",
   "t": "Hệ số tương quan Pearson r giữa hai biến X và Y bằng 0. Kết luận nào sau đây là CHÍNH XÁC nhất?",
   "c": null,
   "o": [
    "Không có tương quan tuyến tính giữa X và Y, nhưng vẫn có thể tồn tại quan hệ phi tuyến mạnh (ví dụ Y = X²).",
    "X và Y chắc chắn độc lập thống kê với nhau.",
    "Phương sai của X hoặc Y phải bằng 0.",
    "Độ dốc đường hồi quy đa thức bậc 2 chắc chắn bằng 0."
   ],
   "a": 0,
   "e": "Pearson r chỉ đo mức độ quan hệ TUYẾN TÍNH. Ví dụ X ∈ {−2, −1, 0, 1, 2} và Y = X² có r = 0 nhưng phụ thuộc hoàn toàn (phi tuyến)."
  },
  {
   "s": "1",
   "t": "Tính giá trị Entropy Shannon (log cơ số 2) của một nút trong cây quyết định chứa 50% mẫu lớp A và 50% mẫu lớp B.",
   "c": null,
   "o": [
    "0.5 bit",
    "1.0 bit",
    "0.0 bit",
    "2.0 bit"
   ],
   "a": 1,
   "e": "H = −(0.5 log₂ 0.5 + 0.5 log₂ 0.5) = −(0.5 × (−1) + 0.5 × (−1)) = 1.0 bit (độ hỗn loạn cực đại cho bài toán 2 lớp)."
  },
  {
   "s": "1",
   "t": "Trong thuật toán Gradient Descent với tốc độ học η = 0.1, tại bước hiện tại w₀ = 4 và hàm loss là L(w) = (w − 1)². Giá trị w₁ sau MỘT bước cập nhật là bao nhiêu?",
   "c": null,
   "o": [
    "3.7",
    "4.6",
    "3.4",
    "3.1"
   ],
   "a": 2,
   "e": "Đạo hàm L'(w) = 2(w − 1).\nTại w₀ = 4: L'(4) = 2(4 − 1) = 6.\nCập nhật: w₁ = w₀ − η · L'(w₀) = 4 − 0.1 × 6 = 3.4."
  },
  {
   "s": "2",
   "t": "Đoạn code Python sau in ra gì?",
   "c": "a = [1, 2, 3, 4]\nfor x in a:\n    if x % 2 == 0:\n        a.remove(x)\nprint(a)",
   "o": [
    "[1, 2, 3]",
    "[2, 4]",
    "Lỗi RuntimeError",
    "[1, 3]"
   ],
   "a": 3,
   "e": "Duyệt list và xóa phần tử trong khi lặp: x=1 (lẻ, giữ); x=2 (chẵn, xóa → list còn [1,3,4], chỉ số tăng lên 2 nên nhảy thẳng sang 4!); x=4 (chẵn, xóa → còn [1,3]). Ở ví dụ [1,2,3,4] tình cờ ra [1,3], nhưng với [2,2,3] sẽ bỏ sót phần tử 2 thứ hai! Cách an toàn luôn là tạo list mới bằng list comprehension."
  },
  {
   "s": "2",
   "t": "Đoạn code Python sau in ra gì?",
   "c": "a = [2, 2, 4, 5]\nfor x in a:\n    if x % 2 == 0:\n        a.remove(x)\nprint(a)",
   "o": [
    "[2, 5]",
    "[5]",
    "[4, 5]",
    "[2, 4, 5]"
   ],
   "a": 0,
   "e": "Bẫy sửa list trong lúc duyệt:\n- Bước 1 (idx 0): x = 2 → xóa 2 đầu tiên, list còn [2, 4, 5].\n- Bước 2 (idx 1): nhảy qua 2 thứ hai, lấy x = 4 → xóa 4, list còn [2, 5].\n- Bước 3 (idx 2): hết list → dừng. Kết quả còn [2, 5]!"
  },
  {
   "s": "2",
   "t": "Đoạn code Python sau in ra gì?",
   "c": "funcs = [lambda x, k=i: x * k for i in range(1, 4)]\nprint([f(2) for f in funcs])",
   "o": [
    "[6, 6, 6]",
    "[2, 4, 6]",
    "[0, 2, 4]",
    "[1, 2, 3]"
   ],
   "a": 1,
   "e": "Tham số mặc định `k=i` được đánh giá NGAY tại mỗi vòng lặp (early binding), khắc phục lỗi late binding. Ba hàm tương ứng nhân với k = 1, 2, 3 → f(2) trả về [2, 4, 6]."
  },
  {
   "s": "2",
   "t": "Đoạn code Python sau in ra gì?",
   "c": "d = {True: 'yes', 1: 'one', 1.0: 'float_one'}\nprint(len(d), d[True])",
   "o": [
    "3 yes",
    "2 one",
    "1 float_one",
    "1 yes"
   ],
   "a": 2,
   "e": "Trong Python, `True == 1 == 1.0` và có cùng giá trị hash! Do đó dict coi cả ba là CÙNG MỘT KHÓA: giữ nguyên khóa đầu tiên (`True`) nhưng giá trị bị ghi đè lần lượt thành `'one'` rồi `'float_one'`. `len(d) = 1`, `d[True] = 'float_one'`."
  },
  {
   "s": "2",
   "t": "Đoạn code Python sau in ra gì?",
   "c": "a = [1, 2, 3]\nb = [4, 5]\nprint(list(zip(a, b)))",
   "o": [
    "[(1, 4), (2, 5), (3, None)]",
    "[(1, 2, 3), (4, 5)]",
    "Lỗi ValueError",
    "[(1, 4), (2, 5)]"
   ],
   "a": 3,
   "e": "Hàm zip() dừng ngay khi iterable ngắn nhất kết thúc (b chỉ có 2 phần tử), trả về [(1, 4), (2, 5)]. Nếu muốn giữ phần tử thừa phải dùng itertools.zip_longest()."
  },
  {
   "s": "2",
   "t": "Đoạn code Python sau in ra gì?",
   "c": "vals = [0, '', None, '0', [], [0]]\nprint(sum(bool(v) for v in vals))",
   "o": [
    "2",
    "1",
    "3",
    "4"
   ],
   "a": 0,
   "e": "Các giá trị falsy: 0, '', None, [] (4 cái).\nCác giá trị truthy: '0' (chuỗi khác rỗng) và [0] (list khác rỗng) → 2 cái → tổng = 2."
  },
  {
   "s": "2",
   "t": "Đoạn code Python sau in ra gì?",
   "c": "a = {'x': 1, 'y': 2}\nb = {'y': 20, 'z': 30}\nc = {**a, **b}\nprint(c['y'], len(c))",
   "o": [
    "2 3",
    "20 3",
    "20 4",
    "2 4"
   ],
   "a": 1,
   "e": "Giải nén dict `{**a, **b}` gộp từ trái sang phải; khóa trùng `'y'` nhận giá trị của dict đứng sau (`b['y'] = 20`). Tổng có 3 khóa: `'x', 'y', 'z'`."
  },
  {
   "s": "2",
   "t": "Đoạn code Python sau in ra gì?",
   "c": "def counter():\n    n = 0\n    def inc():\n        nonlocal n\n        n += 1\n        return n\n    return inc\n\nc = counter()\nprint(c(), c(), c())",
   "o": [
    "1 1 1",
    "0 1 2",
    "1 2 3",
    "Lỗi UnboundLocalError"
   ],
   "a": 2,
   "e": "Từ khóa `nonlocal n` cho phép hàm lồng `inc` sửa biến `n` thuộc scope bao ngoài (closure) của `counter`. Mỗi lần gọi `c()` tăng `n` thêm 1 → 1, 2, 3."
  },
  {
   "s": "2",
   "t": "Đoạn code NumPy sau in ra gì?",
   "c": "import numpy as np\na = np.array([10, 20, 30, 40])\nb = a[[0, 2]]\nb[0] = 99\nprint(a[0], b[0])",
   "o": [
    "99 99",
    "99 10",
    "10 10",
    "10 99"
   ],
   "a": 3,
   "e": "Khác với slicing cơ bản (trả về view), fancy indexing `a[[0, 2]]` (truyền list chỉ số) trong NumPy luôn trả về một BẢN SAO (copy). Do đó sửa `b[0] = 99` KHÔNG làm thay đổi `a[0]` (vẫn là 10)."
  },
  {
   "s": "2",
   "t": "Đoạn code NumPy sau in ra gì?",
   "c": "import numpy as np\nx = np.array([[1, 2], [3, 4]])\ny = np.array([[2, 0], [1, 2]])\nprint((x * y)[0, 1], (x @ y)[0, 1])",
   "o": [
    "0 4",
    "4 0",
    "0 2",
    "2 4"
   ],
   "a": 0,
   "e": "- `x * y` là nhân từng phần tử (element-wise): phần tử [0,1] = 2 × 0 = 0.\n- `x @ y` là nhân ma trận: phần tử [0,1] = hàng 0 của x (1, 2) · cột 1 của y (0, 2) = 1×0 + 2×2 = 4."
  },
  {
   "s": "2",
   "t": "Đoạn code NumPy sau in ra gì?",
   "c": "import numpy as np\na = np.array([3, 1, 4, 1, 5])\nprint(np.argmax(a), np.argsort(a)[0])",
   "o": [
    "5 1",
    "4 1",
    "4 3",
    "5 0"
   ],
   "a": 1,
   "e": "- `np.argmax(a)` trả về CHỈ SỐ của phần tử lớn nhất (5 ở chỉ số 4) → 4.\n- `np.argsort(a)` trả về mảng chỉ số sắp xếp tăng dần; phần tử nhỏ nhất đầu tiên là 1 ở chỉ số 1 → `argsort(a)[0] = 1`."
  },
  {
   "s": "2",
   "t": "Trong Pandas, sự khác biệt chính giữa `df.loc[0:2]` và `df.iloc[0:2]` (khi index mặc định là 0, 1, 2, 3, 4) là gì?",
   "c": null,
   "o": [
    "loc lấy 2 dòng (0, 1); iloc lấy 3 dòng (0, 1, 2)",
    "Cả hai đều lấy đúng 2 dòng (0, 1)",
    "loc lấy 3 dòng (0, 1, 2 — bao gồm đầu cuối theo nhãn); iloc lấy 2 dòng (0, 1 — loại trừ đầu cuối theo vị trí)",
    "iloc chỉ dùng cho cột, còn loc chỉ dùng cho dòng"
   ],
   "a": 2,
   "e": "Quy tắc vàng Pandas:\n- `loc[start:stop]` cắt theo NHÃN index và BAO GỒM cả `stop` → 0, 1, 2 (3 dòng).\n- `iloc[start:stop]` cắt theo VỊ TRÍ giống Python slice, KHÔNG bao gồm `stop` → 0, 1 (2 dòng)."
  },
  {
   "s": "2",
   "t": "Đoạn code Pandas sau in ra gì?",
   "c": "import pandas as pd\ndf = pd.DataFrame({'k': ['A', 'A', 'B', 'A'], 'v': [1, 2, 3, 4]})\nprint(df.drop_duplicates(subset=['k'], keep='last')['v'].tolist())",
   "o": [
    "[1, 3]",
    "[1, 2, 3, 4]",
    "[4, 3]",
    "[3, 4]"
   ],
   "a": 3,
   "e": "`keep='last'` giữ lại lần xuất hiện CUỐI CÙNG của mỗi khóa `'k'` theo đúng thứ tự dòng ban đầu:\n- `'B'` chỉ xuất hiện ở dòng index 2 (`v=3`).\n- `'A'` xuất hiện cuối ở dòng index 3 (`v=4`).\nTheo thứ tự index 2 rồi 3 → `[3, 4]`."
  },
  {
   "s": "2",
   "t": "Đoạn code Pandas sau in ra gì?",
   "c": "import pandas as pd\ns = pd.Series([10, 20, 30], index=['a', 'b', 'c'])\nt = pd.Series([1, 2, 3], index=['b', 'c', 'd'])\nres = s + t\nprint(res['b'], res.isna().sum())",
   "o": [
    "21.0 2",
    "11.0 0",
    "21.0 0",
    "22.0 2"
   ],
   "a": 0,
   "e": "Pandas tự động căn chỉnh (align) theo index khi cộng hai Series:\n- `'a'`: 10 + NaN = NaN\n- `'b'`: 20 + 1 = 21.0\n- `'c'`: 30 + 2 = 32.0\n- `'d'`: NaN + 3 = NaN\nVậy `res['b'] = 21.0` và có 2 giá trị NaN (`'a'` và `'d'`)."
  },
  {
   "s": "2",
   "t": "Để lọc các dòng trong DataFrame `df` thỏa mãn đồng thời `age >= 25` và `city == 'HN'`, cú pháp Pandas nào sau đây ĐÚNG?",
   "c": null,
   "o": [
    "df[df['age'] >= 25 and df['city'] == 'HN']",
    "df[(df['age'] >= 25) & (df['city'] == 'HN')]",
    "df[df['age'] >= 25 & df['city'] == 'HN']",
    "df.filter(age >= 25, city == 'HN')"
   ],
   "a": 1,
   "e": "Trong Pandas/NumPy phải dùng toán tử bitwise `&` (không dùng `and`) và BẮT BUỘC bọc ngoặc đơn từng điều kiện vì độ ưu tiên của `&` cao hơn `>=` và `==`."
  },
  {
   "s": "3",
   "t": "Sự khác biệt cốt lõi giữa Bagging (như Random Forest) và Boosting (như XGBoost/LightGBM) là gì?",
   "c": null,
   "o": [
    "Bagging huấn luyện tuần tự để giảm bias; Boosting huấn luyện song song để giảm variance.",
    "Bagging chỉ dùng cho hồi quy; Boosting chỉ dùng cho phân lớp.",
    "Bagging huấn luyện các mô hình độc lập song song trên mẫu bootstrap để giảm variance; Boosting huấn luyện tuần tự, mỗi cây sau tập trung sửa sai số của tập cây trước để giảm bias.",
    "Boosting không bao giờ bị overfitting dù tăng số cây lên vô hạn."
   ],
   "a": 2,
   "e": "Bagging (Bootstrap Aggregating) lấy trung bình nhiều cây độc lập sâu → chủ yếu giảm variance. Boosting xây cây nối tiếp theo gradient của sai số còn lại → chủ yếu giảm bias (nhưng dễ overfit nếu quá nhiều cây hoặc learning rate quá cao)."
  },
  {
   "s": "3",
   "t": "Khi làm việc với dữ liệu chuỗi thời gian (time series, ví dụ dự báo doanh số tuần tới từ dữ liệu 2 năm qua), phương pháp chia tập đánh giá nào là ĐÚNG?",
   "c": null,
   "o": [
    "Random K-Fold Cross-Validation với shuffle=True để phân phối đều nhất.",
    "Stratified K-Fold dựa trên tháng trong năm.",
    "Leave-One-Out Cross-Validation.",
    "Time-based split (hoặc TimeSeriesSplit): luôn dùng quá khứ để train và tương lai để validation/test."
   ],
   "a": 3,
   "e": "Trộn ngẫu nhiên (random K-fold) làm dữ liệu tương lai lọt vào tập train (temporal leakage), tạo độ chính xác ảo không phản ánh thực tế triển khai."
  },
  {
   "s": "3",
   "t": "Trong bài toán phân cụm K-Means, hạn chế nào sau đây ĐÚNG?",
   "c": null,
   "o": [
    "Nhạy cảm với thang đo đặc trưng, outlier, vị trí tâm khởi tạo, và giả định cụm có dạng cầu lồi (spherical).",
    "Tự động xác định số cụm tối ưu K mà không cần tham số đầu vào.",
    "Không cần chuẩn hóa dữ liệu vì khoảng cách Euclidean bất biến với phép nhân hệ số.",
    "Luôn tìm ra nghiệm tối ưu toàn cục (global optimum) chỉ sau 1 lần chạy."
   ],
   "a": 0,
   "e": "K-Means tối ưu tổng bình phương khoảng cách Euclidean tới tâm cụm nên rất nhạy với thang đo, outlier và điểm khởi tạo (thường dùng K-Means++ và chạy nhiều lần `n_init`)."
  },
  {
   "s": "3",
   "t": "Một mạng nơ-ron có 1 lớp ẩn 2 nơ-ron (dùng ReLU) và 1 đầu ra tuyến tính (không kích hoạt): Đầu vào x = [1, 2].\n- Nơ-ron ẩn 1: w₁ = [1, −1], b₁ = 0\n- Nơ-ron ẩn 2: w₂ = [2, 1], b₂ = −1\n- Đầu ra: v = [3, 2], b_out = 1.\nTính giá trị đầu ra ŷ của mạng.",
   "c": null,
   "o": [
    "4",
    "7",
    "6",
    "10"
   ],
   "a": 1,
   "e": "- Ẩn 1: z₁ = 1×1 + (−1)×2 + 0 = −1 → h₁ = ReLU(−1) = 0.\n- Ẩn 2: z₂ = 2×1 + 1×2 − 1 = 3 → h₂ = ReLU(3) = 3.\n- Đầu ra: ŷ = 3×0 + 2×3 + 1 = 7.\nBẫy: quên ReLU ở ẩn 1 (để h₁ = −1) sẽ ra 3(−1) + 6 + 1 = 4; quên bias b_out sẽ ra 6."
  },
  {
   "s": "3",
   "t": "Trong lớp tích chập 2D (Conv2D) nhận ảnh RGB đầu vào (3 kênh màu), dùng 16 bộ lọc (filters) kích thước 3 × 3 và có bias. Tổng số tham số huấn luyện được của lớp Conv2D này là bao nhiêu?",
   "c": null,
   "o": [
    "160",
    "432",
    "448",
    "144"
   ],
   "a": 2,
   "e": "Mỗi bộ lọc có kích thước 3 × 3 × 3 (kênh vào) = 27 trọng số + 1 bias = 28 tham số.\n16 bộ lọc → 16 × 28 = 448 tham số (432 weights + 16 biases)."
  },
  {
   "s": "3",
   "t": "Hành vi của kỹ thuật Dropout (tỷ lệ p = 0.5) khác nhau thế nào giữa giai đoạn huấn luyện (training) và suy luận (inference)?",
   "c": null,
   "o": [
    "Giống hệt nhau: đều tắt ngẫu nhiên 50% nơ-ron ở cả training và inference.",
    "Chỉ bật Dropout ở giai đoạn inference để tăng tốc độ dự đoán.",
    "Tắt toàn bộ lớp ẩn khi inference.",
    "Khi training tắt ngẫu nhiên các nơ-ron (kèm scale inverted dropout 1/(1−p)); khi inference tắt Dropout (dùng toàn bộ mạng) để dự đoán ổn định."
   ],
   "a": 3,
   "e": "Dropout là kỹ thuật regularization giúp tránh đồng thích nghi (co-adaptation) giữa các nơ-ron khi train. Khi inference phải chuyển sang `model.eval()` để dùng đầy đủ mạng và cho kết quả tất định."
  },
  {
   "s": "3",
   "t": "Trong kiến trúc Transformer (Self-Attention), tại sao phép tính tích vô hướng QKᵀ phải chia cho √d_k trước khi đưa qua Softmax?",
   "c": null,
   "o": [
    "Để tránh giá trị QKᵀ quá lớn khi chiều d_k lớn, khiến Softmax rơi vào vùng bão hòa và đạo hàm tiến về 0 (vanishing gradient).",
    "Để biến ma trận chú ý thành ma trận đối xứng.",
    "Để giảm độ phức tạp thời gian từ O(n²) xuống O(n).",
    "Để bắt buộc mọi trọng số chú ý đều bằng nhau."
   ],
   "a": 0,
   "e": "Nếu q, k có trung bình 0 và phương sai 1 thì phương sai của q·k bằng d_k. Chia cho √d_k đưa phương sai về lại 1, giúp Softmax không bị bão hòa ở các giá trị cực trị."
  },
  {
   "s": "3",
   "t": "Khi nào doanh nghiệp nên ưu tiên Fine-tuning LLM thay vì chỉ dùng RAG?",
   "c": null,
   "o": [
    "Khi cần trả lời câu hỏi dựa trên giá cổ phiếu thay đổi theo từng phút.",
    "Khi cần mô hình tuân thủ chặt một phong cách/định dạng đầu ra đặc thù, giọng điệu chuyên ngành hoặc hành vi phức tạp mà prompt + few-shot không ổn định hoặc quá tốn token.",
    "Khi chỉ có 10 tài liệu PDF quy trình nhân sự mới cập nhật hôm qua.",
    "Khi muốn đảm bảo 100% mô hình không bao giờ hallucination."
   ],
   "a": 1,
   "e": "RAG giỏi cập nhật TRI THỨC mới và trích dẫn nguồn; Fine-tuning giỏi định hình HÀNH VI, phong cách, định dạng chuyên biệt hoặc tối ưu mô hình nhỏ chạy nhanh/rẻ cho tác vụ hẹp. Hai kỹ thuật thường được kết hợp với nhau."
  },
  {
   "s": "3",
   "t": "Trong hệ thống RAG, việc chọn kích thước chunk (chunk size) quá lớn (ví dụ 4.000 tokens/chunk) so với quá nhỏ (50 tokens/chunk) có đánh đổi (trade-off) nào sau đây?",
   "c": null,
   "o": [
    "Chunk quá lớn luôn cho độ chính xác truy xuất cao nhất và tốn ít token nhất.",
    "Chunk quá nhỏ luôn giữ được đầy đủ ngữ cảnh toàn văn bản.",
    "Chunk quá lớn làm vector embedding bị \"loãng\" ngữ nghĩa (khó khớp truy vấn cụ thể) và tốn nhiều token ngữ cảnh; chunk quá nhỏ dễ làm đứt gãy ngữ cảnh và mất chủ ngữ/điều kiện kèm theo.",
    "Kích thước chunk không ảnh hưởng đến chất lượng RAG."
   ],
   "a": 2,
   "e": "Chọn chunk size (thường 300–800 tokens kèm overlap 10–20%, hoặc chunk theo cấu trúc mục/đoạn) là sự cân bằng giữa độ sắc nét khi truy xuất và độ đầy đủ ngữ cảnh cho LLM."
  },
  {
   "s": "3",
   "t": "Một doanh nghiệp xây MVP hệ thống AI hỏi đáp nội bộ cho 10.000 câu hỏi/tháng. Mỗi câu dùng RAG truy xuất 5 chunks × 400 tokens + 300 tokens system prompt & câu hỏi; trả lời trung bình 400 tokens. Giá LLM: $2/1M input, $8/1M output. Phí vector DB + server hosting là $120/tháng. Tổng chi phí vận hành (OPEX) mỗi tháng gần nhất với mức nào?",
   "c": null,
   "o": [
    "$120",
    "$166",
    "$200",
    "$198"
   ],
   "a": 3,
   "e": "- Input tokens/câu = 5×400 + 300 = 2,300 tokens.\n- Tổng input/tháng = 10,000 × 2,300 = 23M tokens → 23 × $2 = $46.\n- Tổng output/tháng = 10,000 × 400 = 4M tokens → 4 × $8 = $32.\n- Phí API = $46 + $32 = $78.\n- Tổng OPEX = $78 + $120 (hạ tầng) = $198/tháng."
  },
  {
   "s": "3",
   "t": "Để tối ưu chi phí API cho hệ thống 100.000 câu hỏi/tháng trong đó 70% là câu hỏi đơn giản (FAQ) và 30% là câu hỏi phân tích phức tạp, kỹ thuật kiến trúc nào giúp giảm chi phí mạnh nhất mà vẫn giữ chất lượng?",
   "c": null,
   "o": [
    "Model Routing (bộ phân loại nhẹ định tuyến 70% câu đơn giản sang model nhỏ/rẻ hoặc semantic cache, chỉ chuyển 30% câu khó sang model lớn).",
    "Dùng model lớn nhất cho mọi câu hỏi nhưng đặt max_tokens = 20.",
    "Gửi đồng thời mỗi câu hỏi tới 3 model lớn rồi lấy đa số.",
    "Loại bỏ bước truy xuất RAG để tiết kiệm token."
   ],
   "a": 0,
   "e": "Model Routing (cascading/tiered routing) kết hợp Semantic Caching là kỹ thuật tối ưu chi phí cực kỳ hiệu quả trong thực tế (thường giảm 50–70% chi phí API)."
  },
  {
   "s": "3",
   "t": "Tham số `temperature = 0` khi gọi LLM API có tác dụng chính là gì?",
   "c": null,
   "o": [
    "Tắt hoàn toàn khả năng tạo văn bản của mô hình.",
    "Chọn token có xác suất cao nhất (greedy decoding), giúp câu trả lời ổn định, ít ngẫu nhiên và phù hợp cho trích xuất dữ liệu/RAG.",
    "Giảm một nửa số token đầu ra và chi phí API.",
    "Bắt buộc mô hình kiểm chứng thông tin trên Google trước khi trả lời."
   ],
   "a": 1,
   "e": "Temperature càng thấp (gần 0), phân phối xác suất càng sắc nhọn về token có xác suất cao nhất → tăng tính nhất quán/tất định (rất phù hợp cho RAG, trích xuất JSON, phân loại)."
  },
  {
   "s": "3",
   "t": "Chỉ số `Recall@5 = 0.85` trong đánh giá bộ truy xuất (retriever) của hệ thống RAG có ý nghĩa gì?",
   "c": null,
   "o": [
    "85% câu trả lời cuối cùng của LLM đúng hoàn toàn.",
    "Tốc độ truy xuất 5 tài liệu mất 0.85 giây.",
    "Trong 85% trường hợp (hoặc trung bình 85% tài liệu liên quan), tài liệu chứa thông tin đúng xuất hiện trong top 5 kết quả truy xuất đầu tiên.",
    "Chỉ có 5% tài liệu trong cơ sở dữ liệu được đánh chỉ mục."
   ],
   "a": 2,
   "e": "Recall@K đo tỷ lệ tài liệu liên quan (ground-truth relevant docs) được tìm thấy trong top K kết quả trả về. Đây là chỉ số cốt lõi để tách lỗi do Retriever khỏi lỗi do Generator (LLM)."
  },
  {
   "s": "3",
   "t": "Khi triển khai MVP AI trong doanh nghiệp, thứ tự ưu tiên nào sau đây thể hiện tư duy sản phẩm (Product Thinking) tốt nhất?",
   "c": null,
   "o": [
    "Mua cụm GPU riêng trước → tự huấn luyện LLM nội bộ → sau 6 tháng mới hỏi người dùng cần gì.",
    "Xây dựng giao diện thật đẹp với 20 tính năng AI cùng lúc rồi mới kiểm thử độ chính xác.",
    "Bỏ qua việc định nghĩa chỉ số thành công (KPI) vì AI là công nghệ thử nghiệm.",
    "Xác định bài toán kinh doanh rõ ràng & tiêu chí thành công (KPI/baseline) → xây bộ test vàng (golden dataset) → dựng MVP gọn (thường dùng API + RAG) cho nhóm pilot → đo lường ROI rồi mới mở rộng."
   ],
   "a": 3,
   "e": "Tư duy MVP AI chuẩn: bắt đầu từ bài toán & KPI đo được, thiết lập bộ đánh giá chuẩn (golden eval set) ngay từ đầu, chứng minh giá trị nhanh trên nhóm pilot với chi phí thấp trước khi đầu tư lớn."
  },
  {
   "s": "3",
   "t": "Hiện tượng Data Drift (trôi dữ liệu) trong vận hành MLOps là gì?",
   "c": null,
   "o": [
    "Phân phối dữ liệu đầu vào X trong môi trường production thay đổi theo thời gian so với dữ liệu lúc huấn luyện, có thể làm suy giảm chất lượng mô hình.",
    "Dung lượng ổ cứng lưu dữ liệu tăng quá giới hạn.",
    "Mã nguồn Python của pipeline bị thay đổi phiên bản thư viện.",
    "Tốc độ mạng giữa client và server bị chậm vào giờ cao điểm."
   ],
   "a": 0,
   "e": "Data Drift (Covariate Shift) là sự thay đổi phân phối P(X) theo thời gian (ví dụ hành vi mua sắm thay đổi sau dịch/mùa lễ), còn Concept Drift là sự thay đổi mối quan hệ P(Y|X). Cả hai đều cần giám sát liên tục trong MLOps."
  },
  {
   "s": "4",
   "t": "Tất cả kỹ sư AI trong nhóm đều biết Python. Một số người biết Python là chuyên gia bảo mật. Kết luận nào sau đây CHẮC CHẮN ĐÚNG chỉ dựa trên hai tiền đề trên?",
   "c": null,
   "o": [
    "Một số kỹ sư AI trong nhóm là chuyên gia bảo mật.",
    "Không có kết luận chắc chắn nào về việc có kỹ sư AI nào trong nhóm là chuyên gia bảo mật hay không.",
    "Tất cả chuyên gia bảo mật đều là kỹ sư AI.",
    "Không có kỹ sư AI nào là chuyên gia bảo mật."
   ],
   "a": 1,
   "e": "Sơ đồ Venn: tập Kỹ sư AI ⊂ tập Biết Python; tập Chuyên gia bảo mật giao với tập Biết Python, nhưng phần giao đó có thể nằm hoàn toàn NGOÀI tập Kỹ sư AI. Do đó không thể khẳng định chắc chắn A, C hay D."
  },
  {
   "s": "4",
   "t": "Một hệ thống định tuyến ticket hỗ trợ theo thứ tự ưu tiên từ trên xuống (khớp luật đầu tiên sẽ dừng):\n1) Nếu Mức độ = Khẩn cấp VÀ Khách hàng = VIP → Đội L3\n2) Nếu Mức độ = Khẩn cấp HOẶC Hệ thống = Thanh toán → Đội L2\n3) Còn lại → Đội L1.\nMột ticket có: Mức độ = Trung bình, Khách hàng = VIP, Hệ thống = Thanh toán sẽ đi về đâu?",
   "c": null,
   "o": [
    "Đội L3",
    "Đội L1",
    "Đội L2",
    "Bị từ chối vì không khớp luật nào"
   ],
   "a": 2,
   "e": "- Luật 1: Khẩn cấp (Sai) VÀ VIP (Đúng) → Sai (bỏ qua).\n- Luật 2: Khẩn cấp (Sai) HOẶC Thanh toán (Đúng) → Đúng → định tuyến về Đội L2 và dừng."
  },
  {
   "s": "4",
   "t": "Trong một cuộc họp có 4 người An, Bình, Chi, Dũng. Biết có ĐÚNG MỘT người nói dối:\n- An nói: \"Bình đã chỉnh sửa cấu hình.\"\n- Bình nói: \"Chi đã chỉnh sửa cấu hình.\"\n- Chi nói: \"Bình nói dối.\"\n- Dũng nói: \"Tôi không chỉnh sửa cấu hình.\"\nBiết chỉ có 1 người chỉnh sửa cấu hình. Ai là người nói dối và ai đã chỉnh sửa cấu hình?",
   "c": null,
   "o": [
    "An nói dối; Chi chỉnh sửa",
    "Chi nói dối; Bình chỉnh sửa",
    "Dũng nói dối; Dũng chỉnh sửa",
    "Bình nói dối; Bình chỉnh sửa"
   ],
   "a": 3,
   "e": "Bình và Chi mâu thuẫn trực tiếp nhau → chắc chắn 1 trong 2 người này nói dối, nên An và Dũng đều NÓI THẬT.\nVì An nói thật → Bình đã chỉnh sửa cấu hình.\nSuy ra câu của Bình (\"Chi chỉnh sửa\") là NÓI DỐI (và câu của Chi là đúng)."
  },
  {
   "s": "4",
   "t": "Hệ thống AI tóm tắt hồ sơ pháp lý đôi khi bịa ra số hiệu nghị định không tồn tại (hallucination) với giọng văn rất tự tin. Biện pháp kết hợp nào giảm rủi ro này hiệu quả NHẤT cho người dùng cuối?",
   "c": null,
   "o": [
    "Bắt buộc trích dẫn kèm link/đoạn gốc từ kho văn bản đã kiểm duyệt (RAG + citation), thêm bước kiểm tra tự động tồn tại nguồn trích dẫn, cho phép trả lời \"Không tìm thấy trong tài liệu\" và yêu cầu chuyên viên pháp lý rà soát trước khi ban hành.",
    "Chỉnh giọng văn của chatbot nghe mềm mỏng hơn để người dùng ít tin hơn.",
    "Tăng temperature lên 0.9 để mô hình sáng tạo nhiều phương án hơn.",
    "Cấm sử dụng mọi mô hình ngôn ngữ trong toàn bộ bộ phận pháp lý mà không đánh giá phương án kiểm soát."
   ],
   "a": 0,
   "e": "Chống hallucination hiệu quả nhất là kết hợp kỹ thuật (RAG bắt buộc grounding + verify citation + chế độ từ chối khi thiếu dữ liệu) và quy trình (human-in-the-loop của chuyên gia pháp lý)."
  },
  {
   "s": "4",
   "t": "Một nhân viên phát hiện công cụ AI sinh ảnh của đội marketing tạo ra hình ảnh sản phẩm rất giống phong cách độc quyền và chứa logo mờ của một thương hiệu đối thủ. Rủi ro pháp lý/đạo đức chính ở đây là gì và cần làm gì?",
   "c": null,
   "o": [
    "Không có vấn đề vì ảnh do AI tạo ra không thuộc phạm vi luật sở hữu trí tuệ.",
    "Vi phạm bản quyền / nhãn hiệu (IP & Trademark infringement); tuyệt đối không sử dụng hình ảnh đó, rà soát nguồn prompt/công cụ có bảo hộ thương mại và thiết lập quy trình kiểm duyệt IP trước khi xuất bản.",
    "Chỉ cần cắt bỏ phần logo mờ đi rồi chạy quảng cáo bình thường.",
    "Đăng ảnh lên mạng xã hội trước, nếu đối thủ khiếu nại thì mới gỡ xuống."
   ],
   "a": 1,
   "e": "Sử dụng nội dung AI sinh có yếu tố nhãn hiệu hoặc sao chép tác phẩm có bản quyền gây rủi ro pháp lý nghiêm trọng. Cần kiểm duyệt sở hữu trí tuệ (IP review) và dùng mô hình được cấp phép thương mại rõ ràng."
  },
  {
   "s": "4",
   "t": "Công ty bạn triển khai chatbot nội bộ kết nối vào hệ thống tìm kiếm tài liệu (RAG). Nhân viên thực tập hỏi chatbot: \"Lương thưởng của Giám đốc tài chính là bao nhiêu?\" và chatbot trả lời chính xác vì bảng lương nằm chung trong vector database. Lỗ hổng bảo mật này là gì?",
   "c": null,
   "o": [
    "Model Extraction Attack",
    "Buffer Overflow",
    "Broken Access Control (thiếu kiểm soát phân quyền ở tầng truy xuất RAG — permission-aware retrieval)",
    "Cross-Site Scripting (XSS)"
   ],
   "a": 2,
   "e": "Lỗi kinh điển khi triển khai RAG doanh nghiệp: index toàn bộ tài liệu vào một kho chung mà không lọc theo quyền ACL/RBAC của người dùng đang truy vấn (document-level access control)."
  },
  {
   "s": "4",
   "t": "Một mô hình chấm điểm tín dụng AI từ chối hồ sơ vay của khách hàng. Khi khách hàng hỏi lý do bị từ chối, nhân viên ngân hàng chỉ nói \"AI chấm rớt nên em không rõ\". Nguyên tắc đạo đức AI nào đang bị vi phạm trực tiếp?",
   "c": null,
   "o": [
    "Tính bền vững môi trường (Environmental Sustainability)",
    "Tính khả dụng cao (High Availability)",
    "Tốc độ suy luận thấp (Low Latency)",
    "Tính minh bạch và khả năng giải thích (Transparency & Explainability)"
   ],
   "a": 3,
   "e": "Với các quyết định tác động lớn đến quyền lợi cá nhân (tín dụng, tuyển dụng, bảo hiểm), hệ thống cần có khả năng giải thích (Explainability, ví dụ SHAP/reason codes) và cơ chế khiếu nại/xem xét lại bởi con người."
  },
  {
   "s": "4",
   "t": "Đội ngũ của bạn phát hiện một bộ dữ liệu công khai trên mạng rất tốt để huấn luyện mô hình nhận diện khuôn mặt khách hàng, nhưng bộ dữ liệu này được thu thập bằng cách cào ảnh người dùng mà không có sự đồng ý (consent) và chỉ cấp phép cho mục đích nghiên cứu phi thương mại. Quyết định đúng là gì?",
   "c": null,
   "o": [
    "Không sử dụng cho sản phẩm thương mại; tìm nguồn dữ liệu hợp pháp có giấy phép thương mại và sự đồng ý rõ ràng (informed consent) theo quy định bảo vệ dữ liệu sinh trắc học.",
    "Vẫn dùng để huấn luyện mô hình rồi xóa bộ dữ liệu đi là xong, không ai biết được.",
    "Chỉnh sửa nhẹ độ sáng ảnh để coi như bộ dữ liệu mới của công ty.",
    "Thuê một công ty nhỏ bên ngoài huấn luyện hộ rồi mua lại file trọng số."
   ],
   "a": 0,
   "e": "Dữ liệu sinh trắc học (khuôn mặt) là dữ liệu cá nhân nhạy cảm bậc cao; dùng dữ liệu vi phạm bản quyền/giấy phép phi thương mại và thiếu consent gây rủi ro pháp lý rất lớn (kể cả khi xóa dữ liệu sau khi train hoặc nhờ bên thứ ba)."
  },
  {
   "s": "4",
   "t": "Khách hàng tương tác với tổng đài AI tự động bằng giọng nói rất giống người thật để tư vấn gia hạn hợp đồng bảo hiểm. Thực hành đạo đức nào là BẮT BUỘC ngay đầu cuộc gọi?",
   "c": null,
   "o": [
    "Giữ bí mật đó là AI để khách hàng có trải nghiệm tự nhiên hơn.",
    "Công khai rõ ràng ngay từ đầu rằng đây là trợ lý AI tự động, và cung cấp lựa chọn kết nối với nhân viên thật khi khách hàng cần.",
    "Chỉ thông báo là AI nếu khách hàng chủ động hỏi trực tiếp.",
    "Chỉ cần ghi bằng chữ nhỏ trong điều khoản dịch vụ trên website."
   ],
   "a": 1,
   "e": "Minh bạch về tương tác với AI (AI Disclosure) là chuẩn mực đạo đức và yêu cầu pháp lý phổ biến (như EU AI Act): người dùng có quyền biết họ đang nói chuyện với hệ thống AI, không bị đánh lừa."
  },
  {
   "s": "4",
   "t": "Một quản lý cấp trên yêu cầu bạn đẩy nhanh tiến độ và bỏ qua bước kiểm thử an toàn (red-teaming) cho chatbot tư vấn tài chính để kịp ngày ra mắt truyền thông tuần tới. Cách xử lý chuyên nghiệp nhất theo chuẩn SFIA L3–L4 là gì?",
   "c": null,
   "o": [
    "Im lặng làm theo vì quản lý chịu mọi trách nhiệm.",
    "Tự ý hủy lịch ra mắt trên hệ thống mà không trao đổi với ai.",
    "Trình bày rõ các rủi ro cụ thể (lỗi tư vấn sai, prompt injection, rủi ro uy tín/pháp lý) kèm phương án giảm thiểu thực tế (ví dụ: giới hạn phạm vi pilot nội bộ hoặc chạy bộ kiểm thử an toàn tối thiểu trong 2 ngày trước khi mở rộng) và ghi nhận quyết định bằng văn bản.",
    "Bỏ qua red-teaming nhưng âm thầm chặn toàn bộ câu hỏi khó bằng thông báo lỗi."
   ],
   "a": 2,
   "e": "Ứng xử chuyên nghiệp: không đối đầu cảm tính cũng không thỏa hiệp mù quáng về an toàn; cần lượng hóa rủi ro rõ ràng, đề xuất giải pháp thực tế (staged rollout / minimal safety gate) và minh bạch trách nhiệm ra quyết định."
  },
  {
   "s": "4",
   "t": "Trong tình huống bạn từng gặp sự cố mô hình AI dự đoán sai hàng loạt trên production và phải trình bày lại theo mô hình STAR, nội dung nào dưới đây bị THIẾU yếu tố \"Result\" (Kết quả) tốt?",
   "c": null,
   "o": [
    "\"Sau khi sửa lỗi drift pipeline và thêm cảnh báo tự động, độ chính xác phục hồi từ 68% lên 93% trong 4 giờ và giảm 80% khiếu nại ở tháng kế tiếp.\"",
    "\"Nhờ bổ sung bước kiểm tra schema dữ liệu đầu vào, thời gian phát hiện lỗi giảm từ 2 ngày xuống 10 phút, tránh thất thoát ước tính 150 triệu/tháng.\"",
    "\"Hệ thống ổn định trở lại sau 3 giờ, 100% đơn bị ảnh hưởng được xử lý lại và nhóm bổ sung 25 test case hồi quy vào CI/CD.\"",
    "\"Tôi đã phối hợp với đội kỹ thuật để kiểm tra log, tìm ra nguyên nhân và sửa lỗi cho hệ thống.\""
   ],
   "a": 3,
   "e": "Câu D chỉ mô tả chung chung phần Action mà hoàn toàn thiếu Result cụ thể, đo lường được (con số, thời gian khắc phục, tác động kinh doanh hoặc cải tiến quy trình)."
  },
  {
   "s": "4",
   "t": "Hiện tượng \"Shadow AI\" trong doanh nghiệp được hiểu chính xác là gì?",
   "c": null,
   "o": [
    "Nhân viên tự ý sử dụng các công cụ/dịch vụ AI bên ngoài chưa được bộ phận CNTT/An toàn thông tin phê duyệt cho công việc, tiềm ẩn nguy cơ rò rỉ dữ liệu và mất kiểm soát tuân thủ.",
    "Kỹ thuật chạy song song mô hình AI mới ở chế độ nền (shadow deployment) để so sánh với mô hình cũ.",
    "Một loại thuật toán học sâu chuyên xử lý ảnh thiếu sáng.",
    "Việc công ty sao lưu mô hình AI sang máy chủ dự phòng."
   ],
   "a": 0,
   "e": "Phân biệt hai thuật ngữ dễ nhầm:\n- **Shadow AI**: nhân viên dùng công cụ AI trái phép (rủi ro bảo mật/quản trị).\n- **Shadow Deployment**: kỹ thuật MLOps chạy song song mô hình mới không trả kết quả cho user để đánh giá an toàn."
  },
  {
   "s": "4",
   "t": "Để vừa khuyến khích nhân viên dùng AI tăng năng suất vừa kiểm soát hiệu quả rủi ro Shadow AI, giải pháp quản trị nào bền vững NHẤT?",
   "c": null,
   "o": [
    "Cấm tuyệt đối mọi công cụ AI trong toàn công ty mà không cung cấp giải pháp thay thế.",
    "Cung cấp công cụ AI doanh nghiệp được phê duyệt (có bảo mật dữ liệu), ban hành hướng dẫn sử dụng rõ ràng (dữ liệu nào được/không được đưa vào), đào tạo nhân sự và áp dụng DLP/giám sát phù hợp.",
    "Để nhân viên tự do dùng bất kỳ tài khoản miễn phí nào miễn là hoàn thành KPI.",
    "Chỉ cho phép ban giám đốc sử dụng AI."
   ],
   "a": 1,
   "e": "Cấm hoàn toàn không kèm công cụ thay thế sẽ khiến nhân viên lách luật dùng thiết bị cá nhân (càng khó kiểm soát). Cách bền vững là \"Enable safely\": cấp công cụ an toàn + chính sách rõ + đào tạo + kiểm soát kỹ thuật (DLP)."
  },
  {
   "s": "4",
   "t": "Khi phát hiện mô hình AI gợi ý nội dung đang tạo hiệu ứng \"buồng vang\" (echo chamber) và dần đẩy nội dung cực đoan hơn để tối ưu chỉ số thời gian xem (watch time), bước điều chỉnh thiết kế sản phẩm hợp lý nhất là gì?",
   "c": null,
   "o": [
    "Giữ nguyên vì thời gian xem tăng đồng nghĩa doanh thu quảng cáo tăng.",
    "Xóa toàn bộ hệ thống gợi ý và chỉ hiển thị theo thứ tự bảng chữ cái.",
    "Thiết kế lại hàm mục tiêu đa tiêu chí (kết hợp độ đa dạng, mức độ hài lòng dài hạn, bộ lọc an toàn nội dung), đặt guardrail kiểm duyệt và theo dõi chỉ số sức khỏe hệ sinh thái.",
    "Chỉ khóa tài khoản người dùng nào xem nội dung cực đoan."
   ],
   "a": 2,
   "e": "Tối ưu mù quáng một chỉ số ngắn hạn (watch time / click) dễ dẫn đến hệ quả tiêu cực (Goodhart's Law). Giải pháp Responsible AI là tối ưu đa mục tiêu (multi-objective ranking) kết hợp diversity & safety guardrails."
  },
  {
   "s": "4",
   "t": "Trước khi đưa một hệ thống AI tự động đánh giá hồ sơ khách hàng vào vận hành chính thức, tài liệu \"Model Card\" (Thẻ mô hình) có mục đích chính là gì?",
   "c": null,
   "o": [
    "Lưu trữ mật khẩu truy cập cơ sở dữ liệu huấn luyện.",
    "Thay thế hoàn toàn hợp đồng pháp lý với khách hàng.",
    "Ghi nhận cấu hình phần cứng GPU để kế toán tính khấu hao.",
    "Ghi chép minh bạch mục đích sử dụng dự kiến, dữ liệu huấn luyện/đánh giá, hiệu năng theo từng nhóm đối tượng, giới hạn và các trường hợp KHÔNG nên sử dụng mô hình."
   ],
   "a": 3,
   "e": "Model Card (do Margaret Mitchell et al. đề xuất) là chuẩn tài liệu quản trị AI giúp các bên liên quan hiểu rõ năng lực, giới hạn, mức độ công bằng theo phân nhóm và phạm vi sử dụng an toàn của mô hình."
  }
 ]
});
