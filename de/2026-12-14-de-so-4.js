// Đề số 4 – Mức cực khó (60 câu)
DE_THI.push({
 "id": "2026-12-14-de-so-4",
 "title": "Đề số 4 · 60 câu cực khó",
 "date": "2026-12-14",
 "minutes": 90,
 "source": "https://claude.ai/artifact/VEEjyGWzMV1r3zNzjScKPA",
 "sections": {
  "A": "Python core",
  "B": "NumPy và chỉ số",
  "C": "Pandas",
  "D": "Ma trận",
  "E": "Machine learning",
  "F": "Mạng nơ-ron",
  "G": "RAG, chi phí token, MVP"
 },
 "questions": [
  {
   "s": "A",
   "t": "Đoạn code sau in ra gì?",
   "c": "a = [1, [2, 3], 4]\nb = a.copy()\nb[1].append(5)\nb[0] = 100\nprint(a)",
   "o": [
    "[100, [2, 3, 5], 4]",
    "[1, [2, 3], 4]",
    "[100, [2, 3], 4]",
    "[1, [2, 3, 5], 4]"
   ],
   "a": 3,
   "e": "copy() là sao chép nông: list ngoài mới, nhưng phần tử [2, 3] vẫn là cùng một đối tượng. Gán b[0] chỉ đổi b; append vào b[1] làm đổi cả a. Muốn tách hẳn phải dùng copy.deepcopy."
  },
  {
   "s": "A",
   "t": "Đoạn code sau in ra gì?",
   "c": "def f(n, memo={}):\n    if n in memo:\n        return memo[n]\n    if n < 2:\n        return n\n    memo[n] = f(n - 1) + f(n - 2)\n    return memo[n]\n\nprint(f(10), len(f.__defaults__[0]))",
   "o": [
    "55 10",
    "55 0",
    "89 9",
    "55 9"
   ],
   "a": 3,
   "e": "f(10) là số Fibonacci thứ 10 = 55. Dict mặc định memo dùng chung giữa các lần gọi và lưu khóa 2..10 (n < 2 không lưu) → 9 phần tử."
  },
  {
   "s": "A",
   "t": "Đoạn code sau in ra gì?",
   "c": "x = [i * j for i in range(1, 4) for j in range(i)]\nprint(x)",
   "o": [
    "[0, 1, 2, 0, 2, 4, 0, 3, 6]",
    "[1, 2, 3]",
    "[0, 2, 6]",
    "[0, 0, 2, 0, 3, 6]"
   ],
   "a": 3,
   "e": "Vòng ngoài i = 1, 2, 3; vòng trong j chạy 0..i−1. i=1: 0; i=2: 0, 2; i=3: 0, 3, 6."
  },
  {
   "s": "A",
   "t": "Đoạn code sau in ra gì?",
   "c": "s = \"abracadabra\"\nd = {}\nfor ch in s:\n    d[ch] = d.get(ch, 0) + 1\nprint(sorted(d.items(), key=lambda kv: (-kv[1], kv[0]))[:3])",
   "o": [
    "[('a', 5), ('r', 2), ('b', 2)]",
    "[('c', 1), ('d', 1), ('b', 2)]",
    "[('a', 5), ('b', 2), ('r', 2)]",
    "[('a', 5), ('b', 2), ('c', 1)]"
   ],
   "a": 2,
   "e": "Đếm: a=5, b=2, r=2, c=1, d=1. Sắp theo số lần giảm dần (dấu trừ), hòa thì theo chữ cái tăng dần nên b đứng trước r."
  },
  {
   "s": "A",
   "t": "Đoạn code sau in ra gì?",
   "c": "funcs = [lambda x: x + i for i in range(3)]\nprint([f(10) for f in funcs])",
   "o": [
    "[10, 11, 12]",
    "[10, 10, 10]",
    "[12, 12, 12]",
    "Lỗi NameError"
   ],
   "a": 2,
   "e": "Lambda bắt biến i theo tên, không theo giá trị (late binding). Khi gọi, vòng lặp đã xong và i = 2 → mọi hàm trả 10 + 2. Sửa: lambda x, i=i: x + i."
  },
  {
   "s": "A",
   "t": "Đoạn code sau in ra gì?",
   "c": "a = (1, 2, [3])\ntry:\n    a[2] += [4]\nexcept TypeError:\n    pass\nprint(a)",
   "o": [
    "(1, 2, [3])",
    "(1, 2, [3], 4)",
    "(1, 2, [3, 4])",
    "Lỗi TypeError dừng chương trình"
   ],
   "a": 2,
   "e": "a[2] += [4] làm hai việc: mở rộng list tại chỗ (thành công), rồi gán lại vào tuple (gây TypeError, bị except bắt). List đã bị sửa trước khi lỗi xảy ra."
  },
  {
   "s": "A",
   "t": "Đoạn code sau in ra gì?",
   "c": "def g(*args, **kwargs):\n    return len(args) + sum(kwargs.values())\n\nprint(g(1, 2, 3, x=4, y=5))",
   "o": [
    "15",
    "5",
    "9",
    "12"
   ],
   "a": 3,
   "e": "args = (1, 2, 3) → len = 3; kwargs = {'x': 4, 'y': 5} → tổng 9; 3 + 9 = 12."
  },
  {
   "s": "A",
   "t": "Đoạn code sau in ra gì?",
   "c": "nums = [5, 3, 8, 1]\nit = iter(nums)\ntotal = 0\nfor n in it:\n    total += n\n    next(it, None)\nprint(total)",
   "o": [
    "17",
    "8",
    "4",
    "13"
   ],
   "a": 3,
   "e": "Vòng for và next() dùng chung một iterator: n = 5 rồi next bỏ qua 3; n = 8 rồi next bỏ qua 1 → 5 + 8 = 13."
  },
  {
   "s": "B",
   "t": "y_true = [1, 0, 1, 1, 0, 1, 0, 0, 1, 1] và y_pred = [1, 0, 0, 1, 1, 1, 0, 1, 1, 1]. F1-score của lớp 1 xấp xỉ:",
   "c": null,
   "o": [
    "0,77",
    "0,70",
    "0,71",
    "0,83"
   ],
   "a": 0,
   "e": "TP = 5, FP = 2, FN = 1, TN = 2. Precision = 5/7 ≈ 0,714; Recall = 5/6 ≈ 0,833; F1 = 2·P·R/(P + R) ≈ 0,769. 0,70 là accuracy (7/10), 0,71 là precision, 0,83 là recall."
  },
  {
   "s": "B",
   "t": "Đoạn code sau in ra gì?",
   "c": "import numpy as np\na = np.arange(12).reshape(3, 4)\nprint(a[1:, ::2].sum())",
   "o": [
    "18",
    "24",
    "36",
    "28"
   ],
   "a": 3,
   "e": "a = [[0..3], [4..7], [8..11]]. a[1:, ::2] lấy hàng 1–2, cột 0 và 2: 4, 6, 8, 10 → tổng 28."
  },
  {
   "s": "B",
   "t": "Đoạn code sau in ra gì?",
   "c": "import numpy as np\nx = np.array([[1, 2], [3, 4]])\ny = x\nz = x.copy()\ny[0, 0] = 100\nz[1, 1] = -1\nprint(x.sum())",
   "o": [
    "109",
    "10",
    "104",
    "105"
   ],
   "a": 0,
   "e": "y = x là cùng một mảng nên sửa y làm đổi x; z là bản sao độc lập. x = [[100, 2], [3, 4]] → 109."
  },
  {
   "s": "B",
   "t": "Đoạn code sau in ra gì?",
   "c": "import numpy as np\nX = np.array([[1., 2.], [3., 6.], [5., 10.]])\nZ = (X - X.mean(axis=0)) / X.std(axis=0)\nprint(np.round(Z[:, 1], 3))",
   "o": [
    "[-1.  0.  1.]",
    "[-1.225  0.     1.225]",
    "[-4.  0.  4.]",
    "[-0.5  0.   0.5]"
   ],
   "a": 1,
   "e": "Cột 1 = [2, 6, 10], trung bình 6. np.std mặc định chia n (ddof = 0): √(32/3) ≈ 3,266 → ±4/3,266 ≈ ±1,225. [-1, 0, 1] là kết quả nếu chia n − 1 (độ lệch chuẩn 4)."
  },
  {
   "s": "B",
   "t": "Ma trận nhầm lẫn 3 lớp (hàng = nhãn thật, cột = dự đoán): [[50, 5, 5], [10, 30, 10], [0, 2, 18]]. Recall trung bình macro (macro-averaged recall) xấp xỉ:",
   "c": null,
   "o": [
    "0,78",
    "0,75",
    "0,60",
    "0,83"
   ],
   "a": 0,
   "e": "Recall từng lớp = đường chéo / tổng hàng: 50/60 ≈ 0,833; 30/50 = 0,6; 18/20 = 0,9. Macro = trung bình cộng ≈ 0,778. 0,75 là accuracy (98/130 ≈ 0,754)."
  },
  {
   "s": "B",
   "t": "Đoạn code sau in ra gì?",
   "c": "import numpy as np\np = np.array([0.9, 0.2, 0.6, 0.4])\ny = np.array([1, 0, 0, 1])\nloss = -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))\nprint(round(loss, 3))",
   "o": [
    "0.316",
    "2.161",
    "0.4",
    "0.54"
   ],
   "a": 3,
   "e": "Từng mẫu: −ln 0,9 ≈ 0,105; −ln 0,8 ≈ 0,223; −ln 0,4 ≈ 0,916; −ln 0,4 ≈ 0,916. Tổng ≈ 2,161, trung bình ≈ 0,540. Python in round(…, 3) thành 0.54."
  },
  {
   "s": "B",
   "t": "Đoạn code sau in ra gì?",
   "c": "import numpy as np\na = np.array([3, 1, 2])\nb = a.argsort()\nprint(a[b[::-1]], b)",
   "o": [
    "[1 2 3] [1 2 0]",
    "[3 2 1] [1 2 0]",
    "[3 2 1] [0 2 1]",
    "[2 1 3] [2 0 1]"
   ],
   "a": 1,
   "e": "argsort trả về chỉ số theo thứ tự tăng dần của giá trị: giá trị 1 ở chỉ số 1, 2 ở chỉ số 2, 3 ở chỉ số 0 → [1 2 0]. Đảo ngược rồi lấy phần tử → sắp giảm dần [3 2 1]."
  },
  {
   "s": "B",
   "t": "Đoạn code sau in ra gì?",
   "c": "import numpy as np\na = np.array([1, 2, 3])\na[0] = 2.9\nb = a / 2\nprint(a, b.dtype)",
   "o": [
    "[2.9 2.  3. ] float64",
    "[3 2 3] int64",
    "[2 2 3] float64",
    "[2 2 3] int64"
   ],
   "a": 2,
   "e": "Mảng kiểu số nguyên nên 2.9 bị cắt (không làm tròn) thành 2. Phép chia / luôn cho float64."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "import pandas as pd\nA = pd.DataFrame({\"id\": [1, 2, 3, 4], \"x\": [10, 20, 30, 40]})\nB = pd.DataFrame({\"id\": [2, 2, 3, 5], \"y\": [\"a\", \"b\", \"c\", \"d\"]})\nprint(len(A.merge(B, on=\"id\", how=\"left\")), len(A.merge(B, on=\"id\", how=\"outer\")))",
   "o": [
    "4 5",
    "5 6",
    "4 6",
    "5 5"
   ],
   "a": 1,
   "e": "Left: giữ mọi dòng của A; id 2 khớp 2 dòng của B nên nhân đôi → 1 + 2 + 1 + 1 = 5. Outer: thêm id 5 chỉ có ở B → 6."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "import pandas as pd\nA = pd.DataFrame({\"id\": [1, 2, 3, 4], \"x\": [10, 20, 30, 40]})\nB = pd.DataFrame({\"id\": [2, 2, 3, 5], \"y\": [\"a\", \"b\", \"c\", \"d\"]})\nprint(len(A.merge(B, on=\"id\", how=\"inner\")), len(A.merge(B, on=\"id\", how=\"right\")))",
   "o": [
    "2 4",
    "3 3",
    "3 4",
    "2 3"
   ],
   "a": 2,
   "e": "Inner: chỉ id có ở cả hai bảng: id 2 (2 dòng) + id 3 (1 dòng) = 3. Right: giữ mọi dòng của B (4 dòng), id 5 không khớp thì x là NaN."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "import pandas as pd\ndf = pd.DataFrame({\"team\": [\"A\", \"B\", \"A\", \"B\", \"A\"], \"score\": [10, 20, 30, None, 50]})\nprint(df.groupby(\"team\")[\"score\"].agg([\"mean\", \"count\"]).loc[\"B\"].tolist())",
   "o": [
    "[10.0, 2.0]",
    "[20.0, 1.0]",
    "[20.0, 2.0]",
    "[nan, 1.0]"
   ],
   "a": 1,
   "e": "Nhóm B có [20, NaN]. mean bỏ qua NaN → 20; count chỉ đếm giá trị không thiếu → 1 (size() mới đếm cả NaN = 2)."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "import pandas as pd\norders = pd.DataFrame({\"cid\": [1, 1, 2, 3], \"amount\": [100, 200, 300, 400]})\ncust = pd.DataFrame({\"cid\": [1, 1, 2], \"city\": [\"HN\", \"HCM\", \"DN\"]})\nm = orders.merge(cust, on=\"cid\", how=\"left\")\nprint(m[\"amount\"].sum(), m[\"city\"].isna().sum())",
   "o": [
    "1000 1",
    "1300 0",
    "1000 0",
    "1300 1"
   ],
   "a": 3,
   "e": "cid 1 có 2 đơn × 2 dòng khách = 4 dòng (100, 100, 200, 200); cid 2: 300; cid 3: 400 không khớp (city NaN). Tổng 1.300 thay vì 1.000 đúng: đây là lỗi thổi phồng doanh thu khi khóa bị trùng."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "import pandas as pd\ndf = pd.DataFrame({\"a\": [1, 2, 3, 4, 5], \"b\": [5, 4, 3, 2, 1]})\nprint(df[(df.a > 2) | (df.b > 3)].shape[0], df.query(\"a > b\").a.sum())",
   "o": [
    "3 9",
    "5 12",
    "5 9",
    "2 9"
   ],
   "a": 2,
   "e": "a > 2 đúng ở 3 dòng cuối, b > 3 đúng ở 2 dòng đầu; | (hoặc) → cả 5 dòng. a > b ở (4, 2) và (5, 1) → 4 + 5 = 9."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "import pandas as pd\ndf = pd.DataFrame({\"k\": [1, 1, 2, 2, 2], \"v\": [1, 1, 1, 2, 2]})\nprint(len(df.drop_duplicates()), len(df.drop_duplicates(subset=\"k\", keep=False)))",
   "o": [
    "3 2",
    "2 0",
    "3 0",
    "4 2"
   ],
   "a": 2,
   "e": "Dòng không trùng: (1,1), (2,1), (2,2) → 3. subset='k', keep=False xóa mọi dòng có k bị trùng; cả k = 1 và k = 2 đều trùng → 0."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "import pandas as pd\ndf = pd.DataFrame({\"d\": [\"x\", \"x\", \"y\", \"y\"], \"m\": [\"a\", \"b\", \"a\", \"a\"], \"v\": [1, 2, 3, 4]})\np = df.pivot_table(index=\"d\", columns=\"m\", values=\"v\", aggfunc=\"sum\", fill_value=0)\nprint(p.values.tolist())",
   "o": [
    "[[1, 2], [3, 4]]",
    "[[1, 2], [7, nan]]",
    "[[1, 2], [7, 0]]",
    "[[1, 3], [2, 4]]"
   ],
   "a": 2,
   "e": "Hàng x: a = 1, b = 2. Hàng y: a = 3 + 4 = 7, b không có → fill_value = 0."
  },
  {
   "s": "C",
   "t": "Đoạn code sau in ra gì?",
   "c": "import pandas as pd\ns = pd.Series([1, None, 3, None])\nprint(s.mean(), s.fillna(0).mean(), s.ffill().sum())",
   "o": [
    "1.0 1.0 4.0",
    "2.0 1.0 8.0",
    "2.0 2.0 8.0",
    "nan 1.0 4.0"
   ],
   "a": 1,
   "e": "mean bỏ NaN → (1 + 3)/2 = 2. fillna(0) → [1, 0, 3, 0], trung bình 1. ffill điền giá trị trước đó → [1, 1, 3, 3], tổng 8. Cách xử lý giá trị thiếu làm kết quả khác hẳn nhau."
  },
  {
   "s": "D",
   "t": "Cho A = [[1, 2], [0, 1]]. A⁵ bằng:",
   "c": null,
   "o": [
    "[[1, 32], [0, 1]]",
    "[[1, 10], [0, 1]]",
    "[[1, 32], [0, 32]]",
    "[[5, 10], [0, 5]]"
   ],
   "a": 1,
   "e": "A² = [[1, 4], [0, 1]], A³ = [[1, 6], [0, 1]]… mỗi lần nhân phần tử góc trên phải cộng thêm 2 → A⁵ = [[1, 10], [0, 1]]. Bẫy: lũy thừa từng phần tử (2⁵ = 32)."
  },
  {
   "s": "D",
   "t": "Với giá trị nào của k thì ma trận [[1, 2, 3], [2, k, 6], [1, 1, 1]] không khả nghịch?",
   "c": null,
   "o": [
    "k = 2",
    "k = 4",
    "k = −4",
    "k = 6"
   ],
   "a": 1,
   "e": "det = 1·(k − 6) − 2·(2 − 6) + 3·(2 − k) = −2k + 8 = 0 → k = 4. Kiểm tra: k = 4 thì hàng 2 = 2 × hàng 1."
  },
  {
   "s": "D",
   "t": "Cho A = [[2, 1], [1, 2]] và v = (1, 1). A³v bằng:",
   "c": null,
   "o": [
    "(9, 9)",
    "(8, 8)",
    "(27, 27)",
    "(14, 13)"
   ],
   "a": 2,
   "e": "v là vector riêng của A với λ = 3 (Av = (3, 3)). Nên A³v = 3³v = (27, 27), không cần nhân ma trận 3 lần."
  },
  {
   "s": "D",
   "t": "Nghiệm của hệ: x + y + z = 6; 2x − y + z = 3; x + 2y − z = 2 là:",
   "c": null,
   "o": [
    "(1, 2, 3)",
    "(2, 1, 3)",
    "(3, 2, 1)",
    "(1, 3, 2)"
   ],
   "a": 0,
   "e": "Từ phương trình 1: z = 6 − x − y. Thế vào hai phương trình còn lại: x − 2y = −3 và 2x + 3y = 8 → y = 2, x = 1, z = 3. Mẹo: thay ngược đáp án vào cả 3 phương trình."
  },
  {
   "s": "D",
   "t": "Hạng (rank) của ma trận [[1, 2, 3, 4], [2, 4, 6, 8], [3, 6, 10, 12]] là:",
   "c": null,
   "o": [
    "3",
    "1",
    "4",
    "2"
   ],
   "a": 3,
   "e": "Hàng 2 = 2 × hàng 1. Hàng 3 = 3 × hàng 1 + (0, 0, 1, 0), không tỉ lệ với hàng 1. Còn 2 hàng độc lập → hạng 2."
  },
  {
   "s": "D",
   "t": "Khớp mô hình y = w·x (không có hệ số chặn) bằng bình phương tối thiểu cho các điểm (1, 2), (2, 3), (3, 7). Giá trị w là:",
   "c": null,
   "o": [
    "2",
    "7/3 ≈ 2,33",
    "29/14 ≈ 2,07",
    "4/3 ≈ 1,33"
   ],
   "a": 2,
   "e": "Cực tiểu Σ(y − wx)² → w = Σxy / Σx² = (2 + 6 + 21)/(1 + 4 + 9) = 29/14. 2 là ȳ/x̄ = 4/2, không phải nghiệm bình phương tối thiểu."
  },
  {
   "s": "D",
   "t": "Một lớp nơ-ron có W = [[1, 0, −1], [2, 1, 0]], x = (3, 1, 2), b = (−3, −1). Đầu ra ReLU(Wx + b) là:",
   "c": null,
   "o": [
    "(0, 6)",
    "(−2, 6)",
    "(1, 7)",
    "(4, 8)"
   ],
   "a": 0,
   "e": "Wx = (3 − 2, 6 + 1) = (1, 7); cộng b → (−2, 6); ReLU biến số âm thành 0 → (0, 6). (1, 7) là quên cộng bias; (−2, 6) là quên ReLU."
  },
  {
   "s": "D",
   "t": "Giá trị k để vector (1, 2, k) vuông góc với (3, −1, 2) là:",
   "c": null,
   "o": [
    "k = 0,5",
    "k = −1",
    "k = 2",
    "k = −0,5"
   ],
   "a": 3,
   "e": "Vuông góc ⇔ tích vô hướng = 0: 3 − 2 + 2k = 0 → k = −0,5."
  },
  {
   "s": "E",
   "t": "Hồi quy tuyến tính y = a + bx (bình phương tối thiểu) trên 3 điểm (0, 1), (1, 3), (2, 4). Dự đoán tại x = 4 xấp xỉ:",
   "c": null,
   "o": [
    "7,17",
    "7,00",
    "6,67",
    "7,50"
   ],
   "a": 0,
   "e": "x̄ = 1, ȳ = 8/3. b = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)² = (5/3 + 4/3)/2 = 1,5; a = ȳ − b·x̄ ≈ 1,167. ŷ(4) = 1,167 + 6 ≈ 7,17. Bẫy: lấy a = 1 (giá trị y tại x = 0) thay vì a = ȳ − b·x̄ → 1 + 6 = 7,00."
  },
  {
   "s": "E",
   "t": "Hồi quy logistic có w = (2, −1), b = −1. Xác suất dự đoán lớp 1 cho x = (2, 0) xấp xỉ:",
   "c": null,
   "o": [
    "0,95",
    "0,73",
    "0,88",
    "3"
   ],
   "a": 0,
   "e": "z = 2·2 + (−1)·0 − 1 = 3; σ(3) = 1/(1 + e⁻³) ≈ 0,953. 0,73 là σ(1), 0,88 là σ(2) (quên bias hoặc tính sai z); 3 là quên áp sigmoid."
  },
  {
   "s": "E",
   "t": "Dữ liệu: A(1, 1) Đỏ, B(2, 2) Đỏ, C(4, 4) Xanh, D(5, 5) Xanh, E(3, 1) Xanh. Phân lớp điểm Q(2, 1) bằng kNN khoảng cách Euclid với k = 3 và k = 5, kết quả lần lượt là:",
   "c": null,
   "o": [
    "Đỏ và Đỏ",
    "Xanh và Xanh",
    "Đỏ và Xanh",
    "Xanh và Đỏ"
   ],
   "a": 2,
   "e": "Khoảng cách tới Q: A = 1, B = 1, E = 1, C = √13, D = 5. k = 3: A, B, E → 2 Đỏ, 1 Xanh → Đỏ. k = 5: 2 Đỏ, 3 Xanh → Xanh. Chọn k khác nhau có thể đổi kết quả."
  },
  {
   "s": "E",
   "t": "Nút cây quyết định có 10 mẫu (6 lớp A, 4 lớp B). Một phép chia tạo nút trái (4A, 0B) và nút phải (2A, 4B). Mức giảm Gini (Gini gain) xấp xỉ:",
   "c": null,
   "o": [
    "0,48",
    "0,27",
    "0,44",
    "0,21"
   ],
   "a": 3,
   "e": "Gini cha = 1 − 0,6² − 0,4² = 0,48. Gini trái = 0; Gini phải = 1 − (1/3)² − (2/3)² ≈ 0,444. Trung bình có trọng số = 0,4·0 + 0,6·0,444 ≈ 0,267. Gain = 0,48 − 0,267 ≈ 0,213."
  },
  {
   "s": "E",
   "t": "Tăng hệ số λ của Ridge regression từ 0,01 lên 100. Nhận định nào đúng nhất?",
   "c": null,
   "o": [
    "Hệ số tăng lên, sai số train giảm và sai số test luôn giảm",
    "Một số hệ số trở về đúng 0 tuyệt đối như Lasso, mô hình tự chọn feature",
    "Không ảnh hưởng gì vì λ chỉ thay đổi tốc độ hội tụ của thuật toán",
    "Hệ số co về 0, sai số train tăng; sai số test thường giảm rồi tăng lại khi λ quá lớn (underfit)"
   ],
   "a": 3,
   "e": "λ lớn phạt mạnh độ lớn hệ số: bias tăng, variance giảm. Từ overfit có thể sang vừa khớp rồi underfit. Ridge (L2) co hệ số nhỏ dần nhưng hiếm khi bằng đúng 0; đưa về đúng 0 là đặc trưng của Lasso (L1)."
  },
  {
   "s": "E",
   "t": "Điểm dự đoán: [0,9; 0,8; 0,7; 0,6; 0,55; 0,4; 0,35; 0,2], nhãn thật tương ứng: [1, 1, 0, 1, 0, 1, 0, 0]. Hạ ngưỡng từ 0,5 xuống 0,3 thì precision và recall tại ngưỡng 0,3 là:",
   "c": null,
   "o": [
    "0,57 và 1,0",
    "0,6 và 0,75",
    "0,5 và 1,0",
    "0,57 và 0,75"
   ],
   "a": 0,
   "e": "Ngưỡng 0,3: 7 mẫu được dự đoán dương, trong đó 4 đúng → precision = 4/7 ≈ 0,57; bắt đủ 4/4 mẫu dương → recall = 1,0. Ở ngưỡng 0,5: precision = 3/5 = 0,6, recall = 3/4 = 0,75. Hạ ngưỡng làm recall tăng, precision giảm."
  },
  {
   "s": "E",
   "t": "Đường học (learning curve): khi tăng dữ liệu huấn luyện, sai số train tăng nhẹ từ 2% lên 5%, sai số validation giảm từ 30% xuống 12% và vẫn đang giảm. Kết luận đúng là:",
   "c": null,
   "o": [
    "Mô hình đang có variance cao (overfit); thêm dữ liệu vẫn còn giúp ích",
    "Mô hình có bias cao (underfit); cần mô hình phức tạp hơn",
    "Mô hình đã tối ưu; thêm dữ liệu không còn tác dụng",
    "Có rò rỉ dữ liệu vì sai số train tăng khi thêm dữ liệu"
   ],
   "a": 0,
   "e": "Khoảng cách lớn giữa train và validation, và khoảng cách đang thu hẹp khi thêm dữ liệu, là dấu hiệu variance cao; thêm dữ liệu là cách xử lý hợp lý. Underfit thì cả hai sai số đều cao và sát nhau."
  },
  {
   "s": "E",
   "t": "Điểm của 2 mẫu dương: 0,9 và 0,6; của 2 mẫu âm: 0,7 và 0,3. ROC-AUC bằng:",
   "c": null,
   "o": [
    "0,5",
    "0,75",
    "1,0",
    "0,67"
   ],
   "a": 1,
   "e": "AUC = tỷ lệ cặp (dương, âm) mà mẫu dương có điểm cao hơn. 4 cặp: 0,9 > 0,7 ✓; 0,9 > 0,3 ✓; 0,6 > 0,7 ✗; 0,6 > 0,3 ✓ → 3/4 = 0,75."
  },
  {
   "s": "F",
   "t": "Mạng 2 lớp: x = (1, 2). Lớp ẩn: W₁ = [[1, −1], [2, 0]], b₁ = (0, −1), kích hoạt ReLU. Lớp ra: w₂ = (3, −2), b₂ = 0,5, kích hoạt sigmoid. Đầu ra xấp xỉ:",
   "c": null,
   "o": [
    "0,18",
    "0,82",
    "−1,5",
    "0,5"
   ],
   "a": 0,
   "e": "W₁x + b₁ = (1 − 2 + 0, 2 + 0 − 1) = (−1, 1); ReLU → (0, 1). Lớp ra: 3·0 − 2·1 + 0,5 = −1,5; σ(−1,5) ≈ 0,182. 0,82 là σ(+1,5) (sai dấu)."
  },
  {
   "s": "F",
   "t": "Nơ-ron sigmoid với loss binary cross-entropy: ŷ = σ(wx + b). Gradient là ∂L/∂w = (ŷ − y)·x. Ban đầu w = 0, b = 0; mẫu x = 2, y = 1; learning rate 0,1. Sau một bước gradient descent, w bằng:",
   "c": null,
   "o": [
    "−0,1",
    "0,05",
    "0,1",
    "0,2"
   ],
   "a": 2,
   "e": "ŷ = σ(0) = 0,5. ∂L/∂w = (0,5 − 1)·2 = −1. w mới = 0 − 0,1·(−1) = 0,1. Bẫy: cộng gradient thay vì trừ (−0,1) hoặc quên nhân x (0,05)."
  },
  {
   "s": "F",
   "t": "MLP 784 → 128 → 64 → 10, mọi lớp có bias. Tổng số tham số là:",
   "c": null,
   "o": [
    "109.184",
    "109.386",
    "100.480",
    "110.000"
   ],
   "a": 1,
   "e": "784·128 + 128 = 100.480; 128·64 + 64 = 8.256; 64·10 + 10 = 650. Tổng = 109.386. 109.184 là quên bias; 100.480 chỉ là lớp đầu."
  },
  {
   "s": "F",
   "t": "Ảnh vào 32×32×3 qua Conv2D (10 bộ lọc 5×5, stride 1, không padding), rồi MaxPool 2×2 (stride 2). Kích thước đầu ra là:",
   "c": null,
   "o": [
    "28×28×10",
    "16×16×10",
    "14×14×3",
    "14×14×10"
   ],
   "a": 3,
   "e": "Conv: (32 − 5)/1 + 1 = 28 → 28×28×10 (số kênh ra = số bộ lọc). MaxPool 2×2 stride 2 → 14×14×10."
  },
  {
   "s": "F",
   "t": "Logits của 3 lớp là (2, 1, 0), nhãn đúng là lớp đầu tiên. Cross-entropy loss xấp xỉ:",
   "c": null,
   "o": [
    "0,67",
    "0,41",
    "1,41",
    "0,09"
   ],
   "a": 1,
   "e": "softmax lớp 1 = e² / (e² + e + 1) ≈ 7,389 / 11,107 ≈ 0,665. Loss = −ln 0,665 ≈ 0,408. 0,67 là xác suất, chưa lấy −ln."
  },
  {
   "s": "F",
   "t": "Đạo hàm sigmoid tối đa bằng 0,25. Khi lan truyền ngược qua 5 lớp sigmoid, tích các đạo hàm kích hoạt có giá trị lớn nhất khoảng:",
   "c": null,
   "o": [
    "1,25",
    "0,25",
    "0,05",
    "0,001"
   ],
   "a": 3,
   "e": "0,25⁵ ≈ 0,00098: gradient tới lớp đầu nhỏ đi khoảng 1.000 lần. Đây là vanishing gradient; ReLU, khởi tạo tốt và residual connection giúp khắc phục. 1,25 là cộng thay vì nhân."
  },
  {
   "s": "F",
   "t": "Dùng inverted dropout với p = 0,5 (xác suất bỏ). Một kích hoạt có giá trị 4 được giữ lại khi huấn luyện. Giá trị của nó lúc huấn luyện và lúc suy luận là:",
   "c": null,
   "o": [
    "8 khi huấn luyện, 4 khi suy luận",
    "4 khi huấn luyện, 2 khi suy luận",
    "2 khi huấn luyện, 4 khi suy luận",
    "4 khi huấn luyện, 4 khi suy luận"
   ],
   "a": 0,
   "e": "Inverted dropout chia giá trị được giữ cho (1 − p) lúc huấn luyện: 4/0,5 = 8, để kỳ vọng không đổi. Lúc suy luận tắt dropout, dùng nguyên 4."
  },
  {
   "s": "F",
   "t": "Huấn luyện 10.000 mẫu, batch size 64, 5 epoch (batch cuối không đủ 64 vẫn được dùng). Tổng số lần cập nhật trọng số là:",
   "c": null,
   "o": [
    "781",
    "50.000",
    "785",
    "157"
   ],
   "a": 2,
   "e": "Mỗi epoch: ⌈10.000/64⌉ = 157 batch. 5 epoch → 785 lần cập nhật. 781 là 50.000/64 làm tròn xuống (gộp 5 epoch làm một, bỏ qua batch lẻ của từng epoch); 157 chỉ là một epoch."
  },
  {
   "s": "F",
   "t": "Bài toán gắn nhãn ảnh trong đó một ảnh có thể đồng thời thuộc nhiều nhãn (ví dụ \"bãi biển\" và \"hoàng hôn\"). Cấu hình lớp ra và loss phù hợp là:",
   "c": null,
   "o": [
    "Mỗi nhãn một nơ-ron sigmoid, loss binary cross-entropy",
    "Softmax trên tất cả nhãn, loss categorical cross-entropy",
    "Một nơ-ron ReLU, loss MSE",
    "Softmax trên tất cả nhãn, chọn nhãn có xác suất cao nhất"
   ],
   "a": 0,
   "e": "Softmax ép tổng xác suất bằng 1 nên các nhãn cạnh tranh nhau, chỉ hợp khi mỗi ảnh có đúng một nhãn. Đa nhãn cần mỗi nhãn một xác suất độc lập (sigmoid)."
  },
  {
   "s": "F",
   "t": "Khởi tạo mọi trọng số của một mạng nhiều lớp bằng 0 rồi huấn luyện. Điều gì xảy ra?",
   "c": null,
   "o": [
    "Các nơ-ron trong cùng một lớp luôn nhận gradient giống nhau nên học giống hệt nhau; mạng không tận dụng được nhiều nơ-ron",
    "Mạng học nhanh hơn vì bắt đầu từ điểm trung tính, không bị lệch về phía nào",
    "Mạng không chạy được vì phép nhân với ma trận 0 gây lỗi chia cho 0",
    "Không ảnh hưởng vì optimizer Adam tự khởi tạo lại trọng số khi bắt đầu"
   ],
   "a": 0,
   "e": "Trọng số giống nhau thì đầu ra và gradient của các nơ-ron cùng lớp giống nhau; sau mỗi bước chúng vẫn giống nhau (đối xứng không bị phá). Vì vậy cần khởi tạo ngẫu nhiên (Xavier, He)."
  },
  {
   "s": "G",
   "t": "Chia tài liệu dài 10.000 token thành các đoạn (chunk) 500 token, chồng lấn (overlap) 100 token giữa hai đoạn liên tiếp. Số đoạn cần để phủ hết tài liệu là:",
   "c": null,
   "o": [
    "20",
    "25",
    "24",
    "30"
   ],
   "a": 1,
   "e": "Mỗi đoạn mới bắt đầu sau đoạn trước 500 − 100 = 400 token. Các điểm bắt đầu: 0, 400, …, 9.600 (đoạn cuối phủ tới hết) → 9.600/400 + 1 = 25. 20 là quên overlap (10.000/500)."
  },
  {
   "s": "G",
   "t": "Chatbot RAG: mỗi câu hỏi gồm system prompt 300 token, 5 đoạn × 500 token, câu hỏi 50 token; câu trả lời 250 token. 20.000 câu/ngày, 30 ngày/tháng. Giá: đầu vào 2 USD, đầu ra 8 USD cho mỗi 1 triệu token. Chi phí mỗi tháng là:",
   "c": null,
   "o": [
    "3.420 USD",
    "4.620 USD",
    "154 USD",
    "2.310 USD"
   ],
   "a": 1,
   "e": "Token vào mỗi câu = 300 + 2.500 + 50 = 2.850. Tháng: 600.000 câu × 2.850 = 1.710 triệu token × 2 = 3.420 USD. Token ra: 600.000 × 250 = 150 triệu × 8 = 1.200 USD. Tổng 4.620 USD. 3.420 là quên token ra; 154 là chi phí một ngày."
  },
  {
   "s": "G",
   "t": "Tiếp câu trên: giảm số đoạn truy xuất từ 5 xuống 3 (giữ nguyên mọi thứ khác). Chi phí mới mỗi tháng là:",
   "c": null,
   "o": [
    "2.772 USD",
    "4.140 USD",
    "3.420 USD",
    "2.220 USD"
   ],
   "a": 2,
   "e": "Token vào còn 300 + 1.500 + 50 = 1.850 → 600.000 × 1.850 × 2/10⁶ = 2.220 USD; cộng token ra 1.200 USD = 3.420 USD. 2.772 là nhân cả hóa đơn với 3/5 (sai, vì system prompt, câu hỏi và token ra không đổi)."
  },
  {
   "s": "G",
   "t": "Tiếp câu trên (3.420 USD/tháng): thêm semantic cache, 40% câu hỏi được trả từ cache, không gọi LLM. Bỏ qua chi phí của cache. Chi phí mỗi tháng còn:",
   "c": null,
   "o": [
    "1.368 USD",
    "3.420 USD",
    "2.736 USD",
    "2.052 USD"
   ],
   "a": 3,
   "e": "Chỉ 60% câu hỏi còn gọi LLM: 3.420 × 0,6 = 2.052 USD. 1.368 là nhân 0,4 (nhầm phần được cache với phần còn lại)."
  },
  {
   "s": "G",
   "t": "Tiếp câu trên (2.052 USD/tháng): chuyển 70% câu hỏi còn lại sang mô hình nhỏ có giá bằng 1/10 mô hình hiện tại. Chi phí mỗi tháng xấp xỉ:",
   "c": null,
   "o": [
    "759 USD",
    "616 USD",
    "1.436 USD",
    "205 USD"
   ],
   "a": 0,
   "e": "2.052 × (0,3 × 1 + 0,7 × 0,1) = 2.052 × 0,37 ≈ 759 USD. 616 là bỏ hẳn 70% (chỉ còn 30%); 205 là nhân cả hóa đơn với 1/10."
  },
  {
   "s": "G",
   "t": "Đánh giá truy xuất trên 4 câu hỏi. Đoạn đúng nằm ở vị trí: câu 1 hạng 1, câu 2 hạng 4, câu 3 không có trong top 10, câu 4 hạng 2. Recall@3 và MRR lần lượt là:",
   "c": null,
   "o": [
    "0,75 và 0,44",
    "0,5 và 0,44",
    "0,5 và 0,58",
    "0,75 và 0,58"
   ],
   "a": 1,
   "e": "Recall@3: chỉ câu 1 và câu 4 có đoạn đúng trong top 3 → 2/4 = 0,5. MRR = trung bình 1/hạng = (1 + 1/4 + 0 + 1/2)/4 = 0,4375. 0,58 là chia cho 3 (bỏ câu không tìm thấy)."
  },
  {
   "s": "G",
   "t": "Vector câu hỏi q = (1, 0, 1). Ba tài liệu: d1 = (1, 1, 0), d2 = (0, 0, 5), d3 = (2, 0, 1). Xếp hạng theo cosine similarity từ cao xuống thấp là:",
   "c": null,
   "o": [
    "d3, d2, d1",
    "d2, d3, d1",
    "d1, d3, d2",
    "d3, d1, d2"
   ],
   "a": 0,
   "e": "cos(q, d1) = 1/(√2·√2) = 0,5; cos(q, d2) = 5/(√2·5) ≈ 0,707; cos(q, d3) = 3/(√2·√5) ≈ 0,949. Nếu dùng tích vô hướng thô thì d2 (= 5) xếp đầu vì vector dài, đó là bẫy."
  },
  {
   "s": "G",
   "t": "Công ty bảo hiểm cần trợ lý trả lời theo 3.000 trang điều khoản, cập nhật hằng tuần, bắt buộc trích dẫn điều khoản gốc và chỉ cho mỗi đại lý xem sản phẩm họ được bán. Thiết kế phù hợp nhất là:",
   "c": null,
   "o": [
    "Fine-tune mô hình hằng tuần trên toàn bộ điều khoản để mô hình ghi nhớ nội dung mới nhất",
    "Đưa toàn bộ 3.000 trang vào context mỗi lần hỏi và dặn mô hình chỉ trả lời phần đại lý được phép xem",
    "RAG có metadata (sản phẩm, phiên bản), lọc theo quyền đại lý khi truy xuất, cập nhật chỉ mục theo từng tài liệu thay đổi, trả lời kèm trích dẫn",
    "Huấn luyện LoRA riêng cho từng đại lý để mỗi người có một mô hình chỉ biết sản phẩm của mình"
   ],
   "a": 2,
   "e": "Kiến thức thay đổi hằng tuần và cần trích dẫn → RAG. Phân quyền phải thực thi ở bước truy xuất, không dựa vào lời dặn trong prompt. Fine-tune không trích dẫn được và tốn kém khi cập nhật liên tục; 3.000 trang mỗi lần hỏi thì quá đắt."
  },
  {
   "s": "G",
   "t": "So sánh: API tốn 0,004 USD/câu hỏi. Hệ thống tự host tốn cố định 2.400 USD/tháng cộng 0,0004 USD/câu (điện). Hai phương án bằng chi phí khi mỗi ngày (30 ngày/tháng) có khoảng:",
   "c": null,
   "o": [
    "20.000 câu",
    "22.200 câu",
    "666.700 câu",
    "18.000 câu"
   ],
   "a": 1,
   "e": "Hòa vốn khi 2.400 + 0,0004n = 0,004n → n = 2.400/0,0036 ≈ 666.667 câu/tháng ≈ 22.222 câu/ngày. 20.000 là quên chi phí biến đổi của tự host; 666.700 là số theo tháng, không phải theo ngày."
  },
  {
   "s": "G",
   "t": "MVP trợ lý nhân sự nội bộ dùng RAG trên tài liệu chính sách, lương thưởng và hồ sơ nhân viên. Chỉ được làm 1 việc trước khi cho 200 nhân viên dùng thử. Việc quan trọng nhất là:",
   "c": null,
   "o": [
    "Chuyển sang mô hình lớn nhất có thể để câu trả lời chính xác hơn",
    "Thực thi phân quyền ở bước truy xuất để mỗi người chỉ lấy được tài liệu mình được phép xem",
    "Thêm semantic cache để giảm chi phí vận hành ngay từ đầu",
    "Thiết kế lại giao diện cho đẹp để tăng tỷ lệ nhân viên sử dụng"
   ],
   "a": 1,
   "e": "Dữ liệu lương và hồ sơ cá nhân là rủi ro lớn nhất: chỉ cần một lần lộ là sự cố nghiêm trọng, không sửa lại được. Chi phí, chất lượng và giao diện đều tối ưu dần được sau MVP; lộ dữ liệu thì không."
  }
 ]
});
