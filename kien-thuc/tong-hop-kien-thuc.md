# Tổng hợp kiến thức ôn thi AI Thực chiến – Vòng Đánh giá năng lực

Dec 14, 2026 · @May dap nam dinh

## 1. Tổng quan kỳ thi và chiến lược

**Kết luận ngắn:** vòng Đánh giá năng lực chủ yếu là tính toán và đọc code. Điểm nằm ở việc tính đúng, nhanh, không mắc bẫy. Phần tự luận thường là viết MVP có tính chi phí, và một câu tình huống theo mô hình STAR. Lý thuyết đạo đức và bảo mật là phần dễ lấy điểm nhất nhưng chiếm ít điểm.

### Cấu trúc đề theo những gì đã biết

- **Hình thức thật (theo trải nghiệm của bạn):** hơn 60 câu ngắn, nặng toán tính ra số (đại số tuyến tính, xác suất thống kê), có câu Python "đoạn code in ra gì", cộng phần tự luận.
- **Tự luận đã gặp:** một câu viết theo mô hình STAR (4 bước), và một câu tính tiền xây dựng hệ thống AI nội bộ cho khoảng 10.000 câu hỏi, có 4 ý (một ý là tính chi phí đầu tư và vận hành).
- **Đề ôn luyện vòng 2 trên Studocu** (tham khảo, không phải đề chính thức): 90 phút, 100 điểm, 4 module. Module A toán (tích vô hướng, tích có hướng, nhân ma trận, vector vuông góc, bốc bi không hoàn lại, kỳ vọng và phương sai, chỉ số từ ma trận nhầm lẫn). Module B Python và dữ liệu (tham chiếu và sao chép, lọc và join bằng pandas như SQL, groupby, thống kê bằng Python thuần, vẽ biểu đồ cột, xóa trùng). Module C AI (RAG hay fine-tune, LoRA, Adam, vanishing gradient). Module D tình huống (chatbot ngân hàng báo sai phí, quy trình chặn tài liệu tham khảo sai, công khai việc dùng AI, bài toán chấm điểm theo quy tắc).
- **Thông tin chính thức** (trang vinuni.edu.vn/aithucchien): bài đánh giá gồm tư duy logic, lập trình và dữ liệu cơ bản, xử lý tình huống. Chi tiết chỉ gửi cho thí sinh qua vòng hồ sơ. Email hỏi thêm: aithucchien@vinuni.edu.vn.

### Trọng tâm ôn (theo lời khuyên bạn của bạn)

1. Machine learning: phân lớp, hồi quy.
2. Deep learning: weight, bias, loss, số node cho bài toán phân lớp; mạng nơ-ron.
3. Python cơ bản (core).
4. NumPy: accuracy, precision, recall, F1.
5. Pandas: merge left, right, outer, inner.
6. Đại số tuyến tính: cộng, trừ, nhân ma trận, nghịch đảo.
7. Viết MVP cho một doanh nghiệp dùng AI; học RAG.

### Chiến lược trong phòng thi

- Câu tính toán: đọc kỹ đơn vị (ngày hay tháng, token hay triệu token, phần trăm hay tỉ lệ). Đa số đáp án sai trong đề là kết quả của một lỗi quen thuộc: quên bias, quên ReLU, chia n thay vì n − 1, quên token ra.
- Câu "in ra gì": chạy tay từng dòng, ghi giá trị biến ra nháp. Cẩn thận với tham chiếu (alias), sao chép nông, biến bị bắt muộn trong lambda.
- Câu trắc nghiệm có số: thay ngược đáp án vào đề khi giải xuôi lâu (hệ phương trình, vector vuông góc).
- Tự luận: luôn ghi giả định trước, tính theo từng bước, có đơn vị, kết luận bằng một con số.

### Tài liệu đã làm trong buổi này

| Tài liệu | Nội dung | Kết quả của bạn |
| --- | --- | --- |
| [Đề số 1](https://claude.ai/artifact/P6tD5QMiUQJAfUuvPfALBe) | 40 câu tình huống, 4 module, kèm 20 câu Module 4 bổ sung | 15/20 câu Module 4 |
| [Đề Module 4 (30 câu)](https://claude.ai/artifact/3HTQBUUpMWdQ5CfJxN9yJo) | Đạo đức, bảo mật | 27/30 (sai câu 6, 11, 24) |
| [Đề số 2](https://claude.ai/artifact/ASUu4z7rb6quSK9bJ192B6) | 40 câu tình huống | Không sát đề thật |
| [Đề số 3](https://claude.ai/artifact/F2DFQYvd6KpjNvwc5vCzNc) | 70 câu ngắn, toán và Python | Quá dễ so với đề thật |
| [Cẩm nang chi phí token và MVP](https://claude.ai/artifact/4YHhaZvcHQ5AFKqVymyxCg) | Công thức, kỹ thuật tối ưu, bài mẫu MVP | — |
| [Đề số 4 (60 câu cực khó)](https://claude.ai/artifact/VEEjyGWzMV1r3zNzjScKPA) | Theo trọng tâm, có lời giải từng bước | Chưa làm |
| [Trang web ôn đề số 4](https://claude.ai/artifact/S2n8do1TLUdQ51k9yXGdK5) | Làm trực tiếp, bấm giờ, chấm điểm | Chưa làm |

## 2. Python core: các bẫy "in ra gì"

**Quy tắc chung:** trong Python, phép gán `b = a` không tạo bản sao. Nó chỉ cho thêm một cái tên trỏ vào cùng một đối tượng. Đa số câu khó đều xoay quanh việc hai biến có trỏ vào cùng một đối tượng hay không.

### Tham chiếu, sao chép nông, sao chép sâu

| Cách làm | Kết quả | Sửa phần tử lồng bên trong |
| --- | --- | --- |
| `b = a` | Cùng một đối tượng | Đổi cả `a` |
| `b = a.copy()`, `a[:]`, `list(a)` | List ngoài mới, phần tử bên trong dùng chung | Đổi cả `a` |
| `b = copy.deepcopy(a)` | Tách hoàn toàn | Không ảnh hưởng `a` |

```python
a = [1, [2, 3], 4]
b = a.copy()
b[1].append(5)   # a cũng thành [1, [2, 3, 5], 4]
b[0] = 100       # chỉ đổi b
```

- Kiểu **bất biến** (int, float, str, tuple) không sửa tại chỗ được: `x += 1` tạo đối tượng mới.
- Kiểu **khả biến** (list, dict, set) sửa tại chỗ được: `lst += [4]` và `lst.append(4)` sửa luôn list gốc, còn `lst = lst + [4]` tạo list mới.
- `[[0] * 3] * 3` tạo 3 hàng **dùng chung một list**: sửa một ô thì cả cột đổi theo. Phải viết `[[0] * 3 for _ in range(3)]`.

### Các bẫy hay gặp

- **Giá trị mặc định khả biến:** `def f(x, lst=[])` thì `lst` được tạo một lần và dùng chung cho mọi lần gọi, nên giá trị bị dồn lại qua các lần gọi.
- **Late binding trong lambda:** `[lambda x: x + i for i in range(3)]` khi gọi đều dùng `i = 2` (giá trị cuối). Sửa bằng `lambda x, i=i: x + i`.
- **Tuple chứa list:** `t = (1, [2]); t[1] += [3]` vừa báo `TypeError` vừa sửa list thành `[2, 3]`, vì list được mở rộng trước rồi phép gán lại vào tuple mới lỗi.
- **Iterator dùng chung:** trong `for n in it:` mà gọi thêm `next(it)` thì mỗi vòng bỏ qua một phần tử.
- **List comprehension lồng:** `[i*j for i in A for j in B]` đọc như hai vòng for lồng, vòng ngoài viết trước.
- **`*args`, `**kwargs`:** `args` là tuple các tham số vị trí, `kwargs` là dict các tham số có tên.
- **Sắp xếp nhiều tiêu chí:** `sorted(d.items(), key=lambda kv: (-kv[1], kv[0]))` nghĩa là giảm dần theo giá trị, hòa thì tăng dần theo khóa.
- **Chia và làm tròn:** `7 / 2 = 3.5`, `7 // 2 = 3`, `-7 // 2 = -4` (làm tròn xuống), `-7 % 2 = 1`, `round(2.5) = 2`, `round(3.5) = 4` (làm tròn về số chẵn).
- **Slicing:** `s[::-1]` đảo ngược; `s[1:5:2]` lấy chỉ số 1, 3; cắt quá độ dài không báo lỗi.
- **So sánh:** `==` so giá trị, `is` so cùng đối tượng. `[] == []` là True, `[] is []` là False.
- **Giá trị "falsy":** `0`, `0.0`, `''`, `[]`, `{}`, `None` đều là False khi xét điều kiện.
- **Đếm phần tử bằng dict:** `d[k] = d.get(k, 0) + 1`, hoặc dùng `collections.Counter`.
- **Phạm vi biến:** hàm gán vào biến toàn cục mà không khai `global` thì tạo biến cục bộ mới; đọc trước khi gán sẽ báo `UnboundLocalError`.

### Thống kê bằng Python thuần (không dùng thư viện)

```python
x = [2, 4, 4, 4, 5, 5, 7, 9]
n = len(x)
mean = sum(x) / n                                   # 5.0
var_pop = sum((v - mean) ** 2 for v in x) / n       # 4.0  (chia n)
var_sample = sum((v - mean) ** 2 for v in x) / (n - 1)  # 4.571... (chia n − 1)
std_pop = var_pop ** 0.5                            # 2.0
s = sorted(x)
median = (s[n//2 - 1] + s[n//2]) / 2 if n % 2 == 0 else s[n//2]   # 4.5
```

## 3. NumPy và chỉ số đánh giá

**Kết luận ngắn:** mọi chỉ số phân lớp đều tính từ 4 ô TP, FP, FN, TN. Lập bảng 4 ô trước rồi mới tính, đừng tính thẳng trong đầu.

### Ma trận nhầm lẫn (bài toán 2 lớp)

|  | Dự đoán dương (1) | Dự đoán âm (0) |
| --- | --- | --- |
| Thật dương (1) | TP | FN |
| Thật âm (0) | FP | TN |

| Chỉ số | Công thức | Ý nghĩa |
| --- | --- | --- |
| Accuracy | (TP + TN) / tổng | Tỷ lệ đoán đúng chung; dễ đánh lừa khi dữ liệu lệch lớp |
| Precision | TP / (TP + FP) | Trong số báo dương, bao nhiêu đúng |
| Recall (Sensitivity, TPR) | TP / (TP + FN) | Trong số dương thật, bắt được bao nhiêu |
| Specificity (TNR) | TN / (TN + FP) | Trong số âm thật, loại đúng bao nhiêu |
| FPR | FP / (FP + TN) = 1 − Specificity | Tỷ lệ báo nhầm |
| F1 | 2·P·R / (P + R) | Trung bình điều hòa của P và R |

**Ví dụ (câu 9, đề 4):** y\_true = \[1,0,1,1,0,1,0,0,1,1\], y\_pred = \[1,0,0,1,1,1,0,1,1,1\] → TP 5, FP 2, FN 1, TN 2. Accuracy 0,70; P = 5/7 ≈ 0,714; R = 5/6 ≈ 0,833; F1 ≈ 0,77.

- **Khi nào ưu tiên recall:** bỏ sót rất đắt (sàng lọc bệnh, phát hiện gian lận). **Khi nào ưu tiên precision:** báo nhầm rất đắt (lọc thư rác, chặn giao dịch).
- **Hạ ngưỡng** phân lớp (ví dụ 0,5 → 0,3): báo dương nhiều hơn → recall tăng, precision thường giảm.
- **Nhiều lớp:** recall lớp k = ô đường chéo / tổng hàng k; precision lớp k = ô đường chéo / tổng cột k (hàng là nhãn thật). **Macro** = trung bình cộng các lớp (mỗi lớp như nhau); **micro** = gộp tất cả TP, FP, FN rồi tính (với phân lớp đơn nhãn, micro F1 = accuracy); **weighted** = trung bình có trọng số theo số mẫu mỗi lớp.
- **Nghịch lý tỷ lệ nền (base rate):** bệnh hiếm 1%, xét nghiệm nhạy 99%, đặc hiệu 95% → người có kết quả dương chỉ có khoảng 0,0099 / (0,0099 + 0,0495) ≈ 17% khả năng mắc bệnh. Precision thấp vì số âm thật quá đông.

### ROC và AUC

- Đường ROC vẽ TPR theo FPR khi thay đổi ngưỡng. AUC = 0,5 là đoán ngẫu nhiên, 1 là hoàn hảo.
- **Cách tính nhanh trong đề:** AUC = tỷ lệ cặp (mẫu dương, mẫu âm) mà mẫu dương có điểm cao hơn (bằng nhau tính 0,5). Ví dụ dương {0,9; 0,6}, âm {0,7; 0,3} → 3/4 cặp đúng → AUC = 0,75.
- Dữ liệu lệch lớp nặng: xem thêm PR-AUC (precision–recall), vì ROC-AUC có thể vẫn cao dù precision rất thấp.

### Hàm loss

| Loss | Công thức | Dùng cho |
| --- | --- | --- |
| MSE | trung bình (y − ŷ)² | Hồi quy |
| MAE | trung bình \|y − ŷ\| | Hồi quy, ít nhạy với ngoại lai |
| Binary cross-entropy | −trung bình \[y·ln p + (1 − y)·ln(1 − p)\] | Phân lớp 2 lớp, đa nhãn |
| Categorical cross-entropy | −ln(xác suất của lớp đúng) | Phân lớp nhiều lớp (softmax) |

Giá trị cần nhớ: ln 0,5 ≈ −0,693; ln 0,9 ≈ −0,105; ln 0,8 ≈ −0,223; ln 0,4 ≈ −0,916; ln 0,1 ≈ −2,303; e ≈ 2,718; e² ≈ 7,389; e³ ≈ 20,09.

### NumPy: bẫy thường gặp

- **`y = x` là cùng mảng; `x.copy()` mới là bản sao.** Slicing cơ bản `x[1:3]` trả về **view**: sửa view thì sửa luôn mảng gốc. Fancy indexing `x[[0, 2]]` và boolean mask `x[x > 0]` trả về **bản sao**.
- **Kiểu dữ liệu:** gán 2.9 vào mảng int thì bị cắt thành 2 (không làm tròn). Phép `/` luôn ra float64; `//` giữ int.
- **`axis`:** `axis=0` gộp theo hàng (ra kết quả cho từng cột), `axis=1` gộp theo cột (ra kết quả cho từng hàng).
- **`np.std`, `np.var` mặc định chia n (ddof = 0)**; pandas `.std()` mặc định chia n − 1 (ddof = 1). Đây là bẫy kinh điển.
- **`argsort`** trả về chỉ số sắp tăng dần, không phải giá trị. `a[a.argsort()[::-1]]` = sắp giảm dần.
- **Broadcasting:** mảng (3, 1) cộng mảng (1, 4) ra (3, 4). Kích thước phải bằng nhau hoặc bằng 1 ở mỗi chiều, tính từ chiều cuối.
- **`*` là nhân từng phần tử; `@` hoặc `np.dot` là nhân ma trận.**
- **reshape:** `np.arange(12).reshape(3, 4)` xếp theo hàng: \[\[0..3\], \[4..7\], \[8..11\]\]. `reshape(-1, 2)` tự tính số hàng.

### Tính chỉ số bằng NumPy

```python
import numpy as np
yt = np.array([1,0,1,1,0,1,0,0,1,1]); yp = np.array([1,0,0,1,1,1,0,1,1,1])
TP = ((yt == 1) & (yp == 1)).sum(); FP = ((yt == 0) & (yp == 1)).sum()
FN = ((yt == 1) & (yp == 0)).sum(); TN = ((yt == 0) & (yp == 0)).sum()
acc = (yt == yp).mean()
P = TP / (TP + FP); R = TP / (TP + FN); F1 = 2 * P * R / (P + R)
Z = (X - X.mean(axis=0)) / X.std(axis=0)   # chuẩn hóa z-score theo cột
```

## 4. Pandas

**Kết luận ngắn:** câu merge hầu như luôn hỏi số dòng. Khóa bị trùng ở cả hai bảng sẽ nhân số dòng lên (m dòng × n dòng). Đây là bẫy hay gặp nhất.

### Merge: 4 kiểu nối

| how | Giữ dòng nào | Tương đương SQL |
| --- | --- | --- |
| inner (mặc định) | Chỉ khóa có ở cả hai bảng | INNER JOIN |
| left | Mọi dòng bảng trái; không khớp thì cột bảng phải là NaN | LEFT JOIN |
| right | Mọi dòng bảng phải | RIGHT JOIN |
| outer | Mọi khóa của cả hai bảng | FULL OUTER JOIN |

**Cách đếm số dòng:** với mỗi giá trị khóa, số dòng = (số dòng bên trái có khóa đó) × (số dòng bên phải có khóa đó). Khóa không khớp: inner bỏ; left giữ nếu ở bảng trái (1 dòng mỗi lần xuất hiện); right giữ nếu ở bảng phải; outer giữ cả hai.

Ví dụ: A.id = \[1, 2, 3, 4\], B.id = \[2, 2, 3, 5\].

| Kiểu | Đếm | Số dòng |
| --- | --- | --- |
| inner | id 2: 1×2; id 3: 1×1 | 3 |
| left | 1 (id 1) + 2 + 1 + 1 (id 4) | 5 |
| right | 2 + 1 + 1 (id 5) | 4 |
| outer | 1 + 2 + 1 + 1 + 1 | 6 |

**Bẫy thổi phồng doanh thu:** bảng khách hàng có 2 dòng cùng cid (khách có 2 địa chỉ). Merge đơn hàng với bảng này làm mỗi đơn của khách đó bị nhân đôi, tổng tiền sai. Kiểm tra trước: `cust['cid'].duplicated().any()`, hoặc dùng `merge(..., validate='many_to_one')` để pandas báo lỗi.

Các tham số khác: `on='id'` khi cùng tên cột; `left_on='a', right_on='b'` khi khác tên; `suffixes=('_x', '_y')` cho cột trùng tên; `indicator=True` thêm cột `_merge` cho biết dòng đến từ bảng nào.

### Lọc dữ liệu

- Nhiều điều kiện dùng `&` (và), `|` (hoặc), `~` (phủ định), **mỗi điều kiện phải nằm trong ngoặc**: `df[(df.a > 2) | (df.b > 3)]`. Dùng `and`/`or` sẽ báo lỗi.
- `df.query('a > b and c == 1')` viết như câu lệnh, đọc dễ hơn.
- `df[df['city'].isin(['HN', 'HCM'])]`, `df[df['name'].str.contains('Nguyen')]`.
- `df.loc[hàng, cột]` theo nhãn (lát cắt bao gồm cả đầu cuối); `df.iloc[hàng, cột]` theo vị trí (không bao gồm đầu cuối).

### Groupby và các hàm tổng hợp

```python
df.groupby('team')['score'].agg(['mean', 'count', 'size', 'sum'])
```

| Hàm | Xử lý NaN |
| --- | --- |
| mean, sum, std, min, max | Bỏ qua NaN (sum của toàn NaN là 0) |
| count | Chỉ đếm giá trị **không** thiếu |
| size | Đếm **tất cả** dòng, kể cả NaN |
| nunique | Đếm số giá trị khác nhau, bỏ NaN |

Ví dụ: nhóm B có điểm \[20, NaN\] → mean 20, count 1, size 2.

- `groupby(...).transform('mean')` trả về cùng số dòng với bảng gốc (gắn trung bình nhóm vào từng dòng); `agg` trả về một dòng mỗi nhóm.
- `value_counts()` đếm tần suất, sắp giảm dần, bỏ NaN (thêm `dropna=False` để đếm NaN).

### Giá trị thiếu (NaN)

| Cách | Kết quả với \[1, NaN, 3, NaN\] |
| --- | --- |
| `s.mean()` | 2.0 (bỏ NaN) |
| `s.fillna(0).mean()` | 1.0 |
| `s.ffill()` (điền giá trị trước) | \[1, 1, 3, 3\], tổng 8 |
| `s.bfill()` (điền giá trị sau) | \[1, 3, 3, NaN\] |
| `s.dropna()` | \[1, 3\] |
| `s.isna().sum()` | 2 |

Lưu ý: `NaN == NaN` là False, nên phải dùng `isna()` để kiểm tra. Cột số nguyên có NaN bị chuyển sang float.

### Xóa trùng

- `df.drop_duplicates()` xét toàn bộ cột, giữ lần xuất hiện đầu tiên.
- `subset='k'` chỉ xét cột k. `keep='last'` giữ lần cuối. `keep=False` **xóa hết** mọi dòng bị trùng, không giữ dòng nào.
- `df.duplicated()` trả về True/False cho từng dòng (dòng đầu tiên là False).

### Pivot và sắp xếp

- `df.pivot_table(index='d', columns='m', values='v', aggfunc='sum', fill_value=0)`: gộp trùng bằng aggfunc (mặc định là mean), ô trống điền fill\_value.
- `df.pivot(...)` không gộp được, báo lỗi khi có cặp (index, columns) trùng.
- `df.sort_values(['a', 'b'], ascending=[False, True])`; `df.nlargest(3, 'col')`.
- `pd.concat([df1, df2])` nối theo hàng (chồng lên nhau), `axis=1` nối theo cột.

### Vẽ biểu đồ cột (matplotlib)

```python
import matplotlib.pyplot as plt
s = df.groupby('city')['revenue'].sum().sort_values(ascending=False)
plt.bar(s.index, s.values)
plt.xlabel('Thành phố'); plt.ylabel('Doanh thu'); plt.title('Doanh thu theo thành phố')
plt.show()
```

## 5. Toán: đại số tuyến tính và xác suất thống kê

**Kết luận ngắn:** đây là phần chiếm nhiều điểm nhất trong đề thật. Các câu thường không khó về ý tưởng mà khó vì phải tính tay nhanh và không sai. Học thuộc công thức trong mục này và luyện tính tay.

### Vector

- **Tích vô hướng:** a·b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b|cos θ. Bằng 0 ⇔ hai vector vuông góc.
- **Độ dài:** |a| = √(a₁² + a₂² + a₃²).
- **Cosine similarity:** cos θ = a·b / (|a||b|), nằm trong \[−1, 1\]. Khác tích vô hướng ở chỗ không phụ thuộc độ dài vector. Ví dụ q = (1, 0, 1), d = (0, 0, 5): tích vô hướng 5 rất lớn nhưng cosine chỉ ≈ 0,707.
- **Tích có hướng (3 chiều):** a × b = (a₂b₃ − a₃b₂, a₃b₁ − a₁b₃, a₁b₂ − a₂b₁). Kết quả vuông góc với cả a và b. Ví dụ (1, 0, 0) × (0, 1, 0) = (0, 0, 1).
- **Khoảng cách Euclid:** √Σ(aᵢ − bᵢ)². Khoảng cách Manhattan: Σ|aᵢ − bᵢ|.

### Ma trận

- **Cộng, trừ:** từng phần tử, hai ma trận cùng kích thước.
- **Nhân A (m×n) × B (n×p) = C (m×p):** phần tử cᵢⱼ = hàng i của A nhân vô hướng cột j của B. Số cột A phải bằng số hàng B. AB thường khác BA.
- **Chuyển vị:** (Aᵀ)ᵢⱼ = Aⱼᵢ; (AB)ᵀ = BᵀAᵀ.
- **Định thức 2×2:** det \[\[a, b\], \[c, d\]\] = ad − bc.
- **Định thức 3×3 (khai triển hàng 1):** a(ei − fh) − b(di − fg) + c(dh − eg) với ma trận \[\[a, b, c\], \[d, e, f\], \[g, h, i\]\].
- **Nghịch đảo 2×2:** A⁻¹ = (1 / det) · \[\[d, −b\], \[−c, a\]\]. Chỉ tồn tại khi det ≠ 0. Ví dụ \[\[4, 7\], \[2, 6\]\]: det = 10, nghịch đảo = \[\[0,6; −0,7\], \[−0,2; 0,4\]\].
- **Không khả nghịch (suy biến)** ⇔ det = 0 ⇔ các hàng (hoặc cột) phụ thuộc tuyến tính.
- **Hạng (rank):** số hàng độc lập tuyến tính. Đưa về dạng bậc thang rồi đếm số hàng khác 0.
- **Lũy thừa ma trận:** tính A², A³ rồi tìm quy luật. Ví dụ \[\[1, 2\], \[0, 1\]\]ⁿ = \[\[1, 2n\], \[0, 1\]\]. Bẫy: lũy thừa từng phần tử là sai.
- **Vector riêng, trị riêng:** Av = λv. Khi đó Aᵏv = λᵏv, khỏi phải nhân ma trận nhiều lần. Trị riêng tìm từ det(A − λI) = 0. Ví dụ \[\[2, 1\], \[1, 2\]\] có λ = 3 (vector (1, 1)) và λ = 1 (vector (1, −1)). Tổng trị riêng = vết (tổng đường chéo), tích trị riêng = det.
- **Ma trận đơn vị I:** AI = IA = A. AA⁻¹ = I.

### Hệ phương trình và bình phương tối thiểu

- Giải hệ 3 ẩn: rút một ẩn từ phương trình đơn giản nhất, thế vào hai phương trình còn lại. Hoặc thay ngược từng đáp án vào cả 3 phương trình (thường nhanh hơn trong trắc nghiệm).
- Ax = b có nghiệm duy nhất ⇔ det A ≠ 0.
- **Bình phương tối thiểu** (normal equation): w = (XᵀX)⁻¹Xᵀy.
- **Mô hình y = w·x không có hệ số chặn:** w = Σxy / Σx².
- **Mô hình y = a + bx:** b = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)², a = ȳ − b·x̄. Đường hồi quy luôn đi qua điểm (x̄, ȳ).

### Xác suất

- **Quy tắc cộng:** P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
- **Độc lập:** P(A ∩ B) = P(A)·P(B).
- **Có điều kiện:** P(A | B) = P(A ∩ B) / P(B).
- **Bayes:** P(A | B) = P(B | A)·P(A) / P(B), với P(B) = P(B | A)P(A) + P(B | không A)P(không A).
- **Tổ hợp:** C(n, k) = n! / (k!(n − k)!). C(5, 2) = 10, C(6, 3) = 20, C(10, 3) = 120. **Chỉnh hợp** (có thứ tự): A(n, k) = n! / (n − k)!.
- **Bốc bi không hoàn lại:** hộp 5 đỏ, 3 xanh, bốc 2 viên. P(2 đỏ) = C(5, 2)/C(8, 2) = 10/28 = 5/14. Hoặc tính tuần tự: 5/8 × 4/7 = 20/56 = 5/14. **Có hoàn lại:** (5/8)² = 25/64.
- **Ít nhất một:** P(ít nhất 1) = 1 − P(không có cái nào).
- **Siêu bội (không hoàn lại):** P(X = k) = C(K, k)·C(N − K, n − k) / C(N, n).

### Kỳ vọng, phương sai và phân phối

- **Kỳ vọng:** E\[X\] = Σ xᵢ·pᵢ. Tuyến tính: E\[aX + b\] = aE\[X\] + b; E\[X + Y\] = E\[X\] + E\[Y\].
- **Phương sai:** Var(X) = E\[X²\] − (E\[X\])². Var(aX + b) = a²Var(X). X, Y độc lập: Var(X + Y) = Var(X) + Var(Y).
- **Độ lệch chuẩn** = √Var.
- **Phương sai mẫu** chia n − 1; phương sai tổng thể chia n.
- Ví dụ xúc xắc: E = 3,5; E\[X²\] = 91/6; Var = 91/6 − 12,25 = 35/12 ≈ 2,92.

| Phân phối | Kỳ vọng | Phương sai | Khi nào gặp |
| --- | --- | --- | --- |
| Bernoulli(p) | p | p(1 − p) | Một lần thử thành công/thất bại |
| Nhị thức B(n, p) | np | np(1 − p) | Số lần thành công trong n lần độc lập; P(X = k) = C(n, k)pᵏ(1 − p)ⁿ⁻ᵏ |
| Đều rời rạc 1..n | (n + 1)/2 | (n² − 1)/12 | Xúc xắc |
| Poisson(λ) | λ | λ | Số sự kiện trong một khoảng thời gian |
| Chuẩn N(μ, σ²) | μ | σ² | Khoảng 68% trong μ ± σ, 95% trong μ ± 2σ, 99,7% trong μ ± 3σ |

### Thống kê mô tả

- **Trung bình** nhạy với ngoại lai; **trung vị** thì không. **Mode** là giá trị xuất hiện nhiều nhất.
- **Z-score:** z = (x − μ) / σ, cho biết x cách trung bình bao nhiêu độ lệch chuẩn.
- **Hiệp phương sai:** Cov(X, Y) = E\[XY\] − E\[X\]E\[Y\]. **Hệ số tương quan:** r = Cov / (σₓσᵧ), trong \[−1, 1\]. Tương quan không có nghĩa là nhân quả.
- **Tứ phân vị và IQR:** IQR = Q3 − Q1; ngoại lai khi nằm ngoài \[Q1 − 1,5·IQR, Q3 + 1,5·IQR\].

## 6. Machine learning

**Kết luận ngắn:** cần biết tính tay hồi quy tuyến tính, logistic, kNN, Gini; và đọc được dấu hiệu overfit, underfit từ số liệu train và validation.

### Học có giám sát: hồi quy và phân lớp

- **Hồi quy** dự đoán số liên tục (giá nhà, doanh thu); đo bằng MSE, RMSE, MAE, R².
- **Phân lớp** dự đoán nhãn (spam hay không); đo bằng accuracy, precision, recall, F1, AUC.
- **Học không giám sát:** phân cụm (k-means), giảm chiều (PCA) — không có nhãn.
- **R²** = 1 − SS\_res / SS\_tot. R² = 1 là khớp hoàn hảo; R² = 0 là bằng đoán trung bình; có thể âm nếu tệ hơn trung bình.

### Hồi quy tuyến tính (tính tay)

Ví dụ các điểm (0, 1), (1, 3), (2, 4): x̄ = 1, ȳ = 8/3.

1. b = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)² = (−1)(−5/3) + 0 + (1)(4/3) chia cho 2 = 1,5.
2. a = ȳ − b·x̄ = 8/3 − 1,5 ≈ 1,167.
3. Dự đoán x = 4: 1,167 + 1,5×4 ≈ 7,17.

### Hồi quy logistic

- z = w·x + b, xác suất p = σ(z) = 1 / (1 + e⁻ᶻ). Dự đoán lớp 1 khi p ≥ ngưỡng (thường 0,5, tức z ≥ 0).
- Giá trị cần nhớ: σ(0) = 0,5; σ(1) ≈ 0,73; σ(2) ≈ 0,88; σ(3) ≈ 0,95; σ(−z) = 1 − σ(z).
- Loss là binary cross-entropy. Gradient: ∂L/∂w = (p − y)·x; ∂L/∂b = p − y.
- Dù có chữ "hồi quy", đây là mô hình **phân lớp**.

### kNN, cây quyết định, các mô hình khác

- **kNN:** tính khoảng cách tới mọi điểm, lấy k điểm gần nhất, bỏ phiếu đa số. k nhỏ dễ overfit, k lớn dễ underfit. Phải chuẩn hóa dữ liệu vì nhạy với thang đo. Đổi k có thể đổi kết quả.
- **Gini của một nút:** 1 − Σpᵢ². Nút thuần (một lớp) có Gini = 0; 2 lớp 50/50 có Gini = 0,5.
- **Entropy:** −Σpᵢ log₂ pᵢ. 2 lớp 50/50 có entropy = 1.
- **Gini gain (hoặc information gain)** = độ hỗn loạn nút cha − trung bình có trọng số của các nút con (trọng số = tỷ lệ số mẫu). Ví dụ cha (6A, 4B) có Gini 0,48; con (4A, 0B) và (2A, 4B) → 0,4×0 + 0,6×0,444 = 0,267 → gain ≈ 0,21. Cây chọn phép chia có gain lớn nhất.
- **Random Forest:** nhiều cây trên mẫu bốc ngẫu nhiên (bagging), giảm variance. **Gradient Boosting** (XGBoost, LightGBM): cây sau sửa lỗi cây trước, giảm bias.
- **Naive Bayes:** dùng Bayes với giả định các đặc trưng độc lập; nhanh, hợp phân loại văn bản.
- **SVM:** tìm siêu phẳng phân chia với lề lớn nhất. **k-means:** gán điểm vào tâm gần nhất rồi cập nhật tâm = trung bình cụm, lặp lại.

### Bias, variance và điều chuẩn hóa

| Tình trạng | Dấu hiệu | Cách xử lý |
| --- | --- | --- |
| Underfit (bias cao) | Sai số train và validation đều cao, sát nhau | Mô hình phức tạp hơn, thêm đặc trưng, giảm điều chuẩn hóa |
| Overfit (variance cao) | Train thấp, validation cao, khoảng cách lớn | Thêm dữ liệu, điều chuẩn hóa (L1, L2, dropout), early stopping, mô hình đơn giản hơn |
| Vừa khớp | Cả hai thấp, sát nhau | — |

- **Learning curve:** thêm dữ liệu mà khoảng cách train–validation đang thu hẹp → variance cao, thêm dữ liệu còn có ích. Hai đường đã gặp nhau ở mức cao → bias cao, thêm dữ liệu vô ích.
- **Ridge (L2):** phạt λΣw², co hệ số nhỏ dần nhưng hiếm khi bằng 0. **Lasso (L1):** phạt λΣ|w|, đưa nhiều hệ số về đúng 0 (tự chọn đặc trưng). λ tăng: bias tăng, variance giảm; λ quá lớn gây underfit.

### Quy trình và dữ liệu

- **Chia dữ liệu:** train / validation / test (ví dụ 70/15/15). Test chỉ dùng một lần cuối. **K-fold cross-validation:** chia k phần, lần lượt lấy 1 phần làm validation.
- **Rò rỉ dữ liệu (data leakage):** thông tin của tập test lọt vào quá trình huấn luyện, ví dụ chuẩn hóa trên toàn bộ dữ liệu trước khi chia, hoặc dùng đặc trưng chỉ có sau khi biết kết quả. Kết quả đánh giá đẹp bất thường là dấu hiệu.
- **Dữ liệu chuỗi thời gian:** chia theo thời gian (train quá khứ, test tương lai), không xáo trộn ngẫu nhiên.
- **Dữ liệu lệch lớp:** dùng stratified split, class weight, oversampling (SMOTE); đánh giá bằng F1, PR-AUC thay vì accuracy.
- **Chuẩn hóa:** min-max (x − min)/(max − min) về \[0, 1\]; standardization (x − μ)/σ. Fit trên tập train rồi áp dụng cho validation/test.
- **Mã hóa biến phân loại:** one-hot cho biến không thứ tự (thành phố); label/ordinal cho biến có thứ tự (thấp, vừa, cao).
- **Data drift:** phân phối dữ liệu thật thay đổi so với lúc huấn luyện → mô hình xuống cấp; cần giám sát và huấn luyện lại.

## 7. Deep learning và mạng nơ-ron

**Kết luận ngắn:** một nơ-ron = tổng có trọng số cộng bias, rồi qua hàm kích hoạt. Các câu tính toán thường là: lan truyền xuôi một mạng nhỏ, một bước gradient descent, đếm tham số, kích thước đầu ra CNN.

### Nơ-ron và lan truyền xuôi

- **Một lớp:** h = f(Wx + b). W là trọng số (weight), b là độ lệch (bias), f là hàm kích hoạt.
- **Thứ tự tính:** nhân Wx → cộng b → áp hàm kích hoạt. Bẫy trong đề: quên cộng bias, hoặc quên áp ReLU.
- **Ví dụ:** x = (1, 2); W₁ = \[\[1, −1\], \[2, 0\]\], b₁ = (0, −1) → W₁x + b₁ = (−1, 1) → ReLU → (0, 1). Lớp ra w₂ = (3, −2), b₂ = 0,5 → −2 + 0,5 = −1,5 → σ(−1,5) ≈ 0,18.
- Không có hàm kích hoạt phi tuyến thì nhiều lớp chồng nhau vẫn chỉ tương đương một lớp tuyến tính.

### Hàm kích hoạt

| Hàm | Công thức | Miền giá trị | Đạo hàm | Dùng ở đâu |
| --- | --- | --- | --- | --- |
| Sigmoid | 1 / (1 + e⁻ˣ) | (0, 1) | σ(1 − σ), tối đa 0,25 | Lớp ra phân lớp 2 lớp, đa nhãn |
| Tanh | (eˣ − e⁻ˣ)/(eˣ + e⁻ˣ) | (−1, 1) | 1 − tanh², tối đa 1 | Lớp ẩn (RNN) |
| ReLU | max(0, x) | \[0, ∞) | 1 nếu x > 0, 0 nếu x < 0 | Lớp ẩn (mặc định) |
| Softmax | e^zᵢ / Σe^zⱼ | (0, 1), tổng = 1 | — | Lớp ra nhiều lớp |

### Lớp ra và loss theo loại bài toán

| Bài toán | Số node lớp ra | Kích hoạt | Loss |
| --- | --- | --- | --- |
| Hồi quy | 1 (mỗi giá trị cần dự đoán) | Không (tuyến tính) | MSE |
| Phân lớp 2 lớp | 1 | Sigmoid | Binary cross-entropy |
| Phân lớp K lớp (mỗi mẫu 1 nhãn) | K | Softmax | Categorical cross-entropy |
| Đa nhãn (một mẫu nhiều nhãn) | K | Sigmoid từng node | Binary cross-entropy |

**Softmax ví dụ:** logits (2, 1, 0) → e² : e : 1 = 7,389 : 2,718 : 1 → xác suất ≈ (0,665; 0,245; 0,090). Nếu nhãn đúng là lớp đầu: loss = −ln 0,665 ≈ 0,41.

### Huấn luyện: gradient descent và backpropagation

- **Cập nhật:** w\_mới = w − learning\_rate × ∂L/∂w. Dấu trừ vì đi ngược hướng gradient để loss giảm.
- **Ví dụ sigmoid + BCE:** w = 0, b = 0, x = 2, y = 1, lr = 0,1 → ŷ = 0,5 → ∂L/∂w = (0,5 − 1)×2 = −1 → w = 0 − 0,1×(−1) = 0,1.
- **Backpropagation:** tính gradient từ lớp ra ngược về lớp vào bằng quy tắc dây chuyền.
- **Learning rate** quá lớn: loss dao động hoặc phân kỳ; quá nhỏ: học rất chậm.
- **Epoch, batch, iteration:** 1 epoch = mô hình xem hết dữ liệu một lần. Số lần cập nhật mỗi epoch = ⌈N / batch\_size⌉. Ví dụ 10.000 mẫu, batch 64, 5 epoch → 157 × 5 = 785.
- **Optimizer:** SGD (cơ bản); Momentum (cộng dồn vận tốc, bớt dao động); RMSProp (chia gradient cho trung bình bình phương gần đây); **Adam** = Momentum + RMSProp, có hiệu chỉnh bias, là lựa chọn mặc định phổ biến.

### Các vấn đề thường gặp

- **Vanishing gradient:** đạo hàm sigmoid tối đa 0,25, qua 5 lớp còn tối đa 0,25⁵ ≈ 0,001, lớp đầu gần như không học. Khắc phục: ReLU, khởi tạo He/Xavier, batch normalization, residual connection, LSTM/GRU cho chuỗi.
- **Exploding gradient:** gradient lớn dần qua các lớp. Khắc phục: gradient clipping, giảm learning rate.
- **Khởi tạo toàn số 0:** các nơ-ron cùng lớp nhận gradient giống nhau nên học giống hệt nhau (đối xứng không bị phá). Phải khởi tạo ngẫu nhiên.
- **Dead ReLU:** nơ-ron luôn ra 0 nên gradient bằng 0 mãi. Dùng Leaky ReLU hoặc giảm learning rate.
- **Dropout (inverted):** khi huấn luyện, tắt ngẫu nhiên tỉ lệ p nơ-ron và chia giá trị giữ lại cho (1 − p); khi suy luận tắt dropout. Ví dụ p = 0,5, giá trị 4 → 8 khi huấn luyện, 4 khi suy luận.
- **Batch normalization:** chuẩn hóa đầu vào mỗi lớp theo batch, giúp học nhanh và ổn định hơn. **Early stopping:** dừng khi loss validation không giảm nữa.

### Đếm tham số

- **Lớp Dense (fully connected):** số tham số = n\_vào × n\_ra + n\_ra (bias).
- **Ví dụ MLP 784 → 128 → 64 → 10:** 784×128 + 128 = 100.480; 128×64 + 64 = 8.256; 64×10 + 10 = 650; tổng 109.386 (không tính bias là 109.184).
- **Lớp Conv2D:** (k × k × số kênh vào + 1) × số bộ lọc. Ví dụ 10 bộ lọc 5×5 trên ảnh 3 kênh: (75 + 1) × 10 = 760.
- Lớp pooling và ReLU không có tham số.

### CNN và các kiến trúc khác

- **Kích thước đầu ra Conv hoặc Pool:** (W − K + 2P) / S + 1, với W kích thước vào, K kích thước lọc, P padding, S stride. Số kênh ra = số bộ lọc.
- **Ví dụ:** 32×32×3 → Conv 10 bộ lọc 5×5, stride 1, không padding → 28×28×10 → MaxPool 2×2 stride 2 → 14×14×10.
- **Padding "same"** với stride 1 giữ nguyên kích thước (P = (K − 1)/2).
- **RNN, LSTM:** xử lý chuỗi theo từng bước; LSTM có cổng nhớ/quên để giảm vanishing gradient.
- **Transformer:** dùng self-attention, Attention(Q, K, V) = softmax(QKᵀ / √dₖ)·V; xử lý song song cả chuỗi; nền tảng của LLM. Chia cho √dₖ để softmax không bị bão hòa.
- **Transfer learning:** lấy mô hình đã huấn luyện sẵn, đóng băng các lớp đầu, huấn luyện lại lớp cuối cho bài toán mới; cần ít dữ liệu hơn.
- **LoRA:** fine-tune mô hình lớn bằng cách đóng băng trọng số gốc W và học thêm hai ma trận nhỏ A (d×r), B (r×d) với r rất nhỏ, W' = W + AB. Số tham số cần học giảm từ d² xuống 2dr; ví dụ d = 4.096, r = 8: từ khoảng 16,8 triệu xuống 65.536 tham số mỗi ma trận.

## 8. LLM và RAG

**Kết luận ngắn:** kiến thức hay thay đổi, cần trích dẫn nguồn, cần phân quyền → dùng RAG. Cần thay đổi cách mô hình trả lời (văn phong, định dạng, một kỹ năng hẹp) → fine-tune. Phân quyền phải thực thi ở bước truy xuất, không phải bằng lời dặn trong prompt.

### Khái niệm LLM cơ bản

- **Token:** đơn vị văn bản mà mô hình xử lý (một phần từ). Tiếng Việt thường tốn nhiều token hơn tiếng Anh cho cùng nội dung.
- **Context window:** số token tối đa mô hình đọc được trong một lần gọi (gồm prompt, tài liệu, lịch sử và câu trả lời).
- **Temperature:** độ ngẫu nhiên khi sinh. Thấp (0–0,3) cho câu trả lời ổn định, chính xác; cao hơn cho viết sáng tạo.
- **Hallucination (bịa thông tin):** mô hình trả lời trôi chảy nhưng sai. Giảm bằng RAG, bắt buộc trích dẫn, cho phép trả lời "không biết", kiểm tra lại với nguồn.
- **Prompt engineering:** vai trò rõ, chỉ dẫn cụ thể, ví dụ mẫu (few-shot), định dạng đầu ra, yêu cầu suy luận từng bước cho câu khó.
- **AI agent:** LLM tự lập kế hoạch và gọi công cụ (tìm kiếm, chạy code, gọi API) qua nhiều bước. Rủi ro cao hơn chatbot vì có thể hành động; cần giới hạn quyền và xác nhận của con người với thao tác quan trọng.

### Quy trình RAG

**Lúc nạp dữ liệu (offline):** tài liệu → làm sạch → chia đoạn (chunking) → tạo embedding → lưu vào vector database kèm metadata (nguồn, phiên bản, quyền truy cập).

**Lúc trả lời (online):** câu hỏi → kiểm tra quyền người dùng → embedding câu hỏi → tìm top-k đoạn gần nhất (lọc theo quyền) → rerank (tùy chọn) → ghép vào prompt → LLM trả lời kèm trích dẫn → ghi log để đánh giá.

- **Chunking:** đoạn quá nhỏ mất ngữ cảnh; quá lớn tốn token và nhiễu. Overlap giúp không cắt đứt ý ở ranh giới. **Số đoạn** = ⌈(L − overlap) / (size − overlap)⌉. Ví dụ 10.000 token, size 500, overlap 100 → ⌈9.900 / 400⌉ = 25.
- **Embedding:** vector biểu diễn ý nghĩa; câu gần nghĩa thì vector gần nhau. So sánh bằng cosine similarity.
- **Tìm kiếm kết hợp (hybrid):** vector (theo nghĩa) + từ khóa BM25 (theo từ chính xác, tốt cho mã sản phẩm, tên riêng).
- **Reranker:** mô hình chấm lại độ liên quan của các đoạn ứng viên, đưa đoạn đúng lên đầu, cho phép lấy top-k nhỏ hơn.

### Đánh giá RAG

| Chỉ số | Cách tính | Đo cái gì |
| --- | --- | --- |
| Recall@k | Tỷ lệ câu hỏi có đoạn đúng nằm trong top k | Truy xuất có tìm được không |
| MRR | Trung bình của 1/hạng đoạn đúng đầu tiên (không tìm thấy = 0) | Đoạn đúng có ở gần đầu không |
| Precision@k | Tỷ lệ đoạn liên quan trong top k | Bao nhiêu nhiễu được đưa vào |
| Faithfulness | Câu trả lời có bám đúng tài liệu đã lấy không | Mô hình có bịa không |
| Answer relevance / correctness | Câu trả lời có đúng và đúng trọng tâm không | Chất lượng cuối cùng |

Ví dụ: 4 câu hỏi, đoạn đúng ở hạng 1, 4, không có, 2 → Recall@3 = 2/4 = 0,5; MRR = (1 + 1/4 + 0 + 1/2)/4 ≈ 0,44.

Khi câu trả lời sai, kiểm tra theo thứ tự: tài liệu có trong kho không → truy xuất có lấy được không (recall@k) → mô hình có dùng đúng không (faithfulness).

### RAG, fine-tune hay prompt?

| Tiêu chí | Prompt engineering | RAG | Fine-tune (kể cả LoRA) |
| --- | --- | --- | --- |
| Thêm kiến thức mới, hay cập nhật | Không | Tốt nhất (cập nhật chỉ mục là xong) | Kém (phải huấn luyện lại) |
| Trích dẫn nguồn | Không | Có | Không |
| Phân quyền theo người dùng | Không | Có (lọc khi truy xuất) | Không |
| Đổi văn phong, định dạng, kỹ năng hẹp | Một phần | Không | Tốt nhất |
| Chi phí bắt đầu | Thấp nhất | Trung bình | Cao (dữ liệu, GPU, đánh giá) |

Thứ tự nên thử: prompt → RAG → fine-tune. Có thể kết hợp RAG với mô hình đã fine-tune.

### Bảo mật hệ thống LLM (theo OWASP Top 10 cho ứng dụng LLM)

- **Prompt injection:** người dùng (trực tiếp) hoặc nội dung tài liệu, trang web, email (gián tiếp) chèn lệnh làm mô hình làm sai ý. Phòng: tách rõ chỉ dẫn với dữ liệu, giới hạn quyền công cụ, con người xác nhận thao tác quan trọng, lọc đầu ra.
- **Lộ thông tin nhạy cảm:** mô hình trả về dữ liệu cá nhân, bí mật công ty. Phòng: phân quyền khi truy xuất, che PII, không đưa dữ liệu nhạy cảm vào prompt khi không cần.
- **Xử lý đầu ra không an toàn:** đưa thẳng đầu ra của LLM vào SQL, shell, HTML → lỗi chèn mã. Luôn kiểm tra và escape.
- **Quyền hạn quá mức (excessive agency):** agent có nhiều quyền hơn cần thiết. Nguyên tắc quyền tối thiểu.
- **Đầu độc dữ liệu (data poisoning):** dữ liệu huấn luyện hoặc kho tài liệu RAG bị cài nội dung sai. Kiểm duyệt nguồn, phê duyệt trước khi nạp.
- **Tiêu tốn tài nguyên không giới hạn:** kẻ xấu gửi prompt dài, gọi liên tục làm tốn tiền. Giới hạn tần suất, độ dài, ngân sách.
- **Lộ system prompt, thông tin sai (misinformation), rủi ro chuỗi cung ứng (mô hình, thư viện bên thứ ba), điểm yếu của vector/embedding** là các mục còn lại cần biết tên.

## 9. Chi phí token, tối ưu chi phí và xây dựng nội bộ

**Kết luận ngắn:** mọi bài tính chi phí đều đi theo một công thức. Viết giả định → đổi ra triệu token → nhân giá → cộng token vào và token ra → quy ra tháng và ra chi phí mỗi câu.

```latex
\text{Chi phí} = \text{Số lần gọi} \times \left( \text{Token vào} \times \text{Giá vào} + \text{Token ra} \times \text{Giá ra} \right)
```

### Bốn đòn bẩy giảm chi phí

| Đòn bẩy | Kỹ thuật | Đánh đổi |
| --- | --- | --- |
| 1. Giảm số lần gọi | Cache câu giống hệt; semantic cache; trả lời câu dễ bằng quy tắc/FAQ; gộp nhiều tác vụ vào một lần gọi | Câu trả lời cũ khi dữ liệu đổi; ngưỡng semantic cache sai thì trả nhầm |
| 2. Giảm token vào | Rút gọn system prompt; RAG top-k nhỏ hơn + reranker; tóm tắt lịch sử chat; prompt caching | Cắt quá tay thì sót thông tin, phải đo recall@k và chạy eval |
| 3. Giảm token ra | Giới hạn max\_tokens; trả JSON gọn; bỏ giải thích thừa | Câu phức tạp bị cắt; bỏ suy luận có thể giảm độ chính xác |
| 4. Giảm đơn giá | Định tuyến câu dễ sang mô hình nhỏ; batch cho việc không gấp; distill/fine-tune mô hình nhỏ; tự host khi quy mô lớn | Phân loại sai làm câu khó bị trả lời kém; tự host tốn chi phí cố định và người vận hành |

Hai điều cần nhớ: **token ra thường đắt gấp 4–5 lần token vào**, nên cắt câu trả lời dài thường tiết kiệm hơn dự kiến. **Token vào chiếm phần lớn khối lượng**, vì mỗi lần gọi phải gửi lại system prompt, tài liệu RAG và lịch sử chat.

**Nguyên tắc vàng:** mọi bước tiết kiệm phải đi kèm cách đo chất lượng (eval trước/sau, giám sát sau triển khai). Rẻ hơn 70% mà sai nhiều hơn thì không phải là tối ưu.

### Ví dụ 1: 10.000 câu/ngày, tối ưu từng bước

Giả định: 300.000 câu/tháng; mỗi câu 1.500 token vào, 300 token ra; mô hình lớn 3 USD (vào) và 15 USD (ra) mỗi triệu token; mô hình nhỏ 0,15 và 0,6 USD; phần prompt đã cache tính 10% giá.

| Bước | Thay đổi | Chi phí/tháng |
| --- | --- | --- |
| 0. Ban đầu | 450 triệu token vào × 3 + 90 triệu token ra × 15 | 2.700 USD |
| 1. Cache | 30% câu trả từ cache, còn 210.000 lần gọi | 1.890 USD |
| 2. Gọn token vào | 1.500 → 900 token | 1.512 USD |
| 3. Gọn token ra | 300 → 150 token | ≈ 1.040 USD |
| 4. Định tuyến | 60% câu dễ sang mô hình nhỏ | ≈ 444 USD |
| 5. Prompt caching | 400/900 token vào tính 10% giá | ≈ 347 USD |

Kết quả: giảm khoảng 87%, từ 0,009 xuống khoảng 0,0012 USD mỗi câu. Bước định tuyến mang lại nhiều nhất nhưng rủi ro chất lượng cao nhất, nên triển khai sau cùng, khi đã có bộ eval.

### Ví dụ 2: chatbot RAG (đề số 4, câu 52–55)

Giả định: 20.000 câu/ngày (600.000 câu/tháng); system prompt 300 + 5 đoạn × 500 + câu hỏi 50 = 2.850 token vào; 250 token ra; giá 2 và 8 USD mỗi triệu token.

1. Ban đầu: 1.710 triệu token vào × 2 = 3.420; 150 triệu token ra × 8 = 1.200 → **4.620 USD/tháng**.
2. Top-k từ 5 xuống 3 (token vào còn 1.850): 2.220 + 1.200 = **3.420 USD**. Không được nhân cả hóa đơn với 3/5, vì system prompt, câu hỏi và token ra không đổi.
3. Semantic cache 40%: 3.420 × 0,6 = **2.052 USD**.
4. Định tuyến 70% sang mô hình giá 1/10: 2.052 × (0,3 + 0,7 × 0,1) = 2.052 × 0,37 ≈ **759 USD**.

### Chatbot nhiều lượt

Nếu mỗi lượt gửi lại toàn bộ lịch sử, token vào của lượt thứ k tăng theo k, nên tổng token của cả cuộc chat tăng gần theo bình phương số lượt. Cách giảm: chỉ gửi vài lượt gần nhất kèm một đoạn tóm tắt các lượt cũ.

### Xây dựng nội bộ (tự host): CAPEX, OPEX, TCO

- **CAPEX (chi phí đầu tư):** mua máy chủ GPU, lưu trữ, mạng, chi phí xây dựng ban đầu (nhân sự phát triển, chuẩn bị dữ liệu).
- **OPEX (chi phí vận hành hằng tháng):** điện, làm mát, thuê chỗ đặt máy, bản quyền phần mềm, nhân sự vận hành và giám sát, bảo trì, cập nhật mô hình.
- **Khấu hao:** chia CAPEX theo thời gian sử dụng, thường 36 tháng: CAPEX / 36 = chi phí mỗi tháng.
- **TCO (tổng chi phí sở hữu) theo tháng** = CAPEX / 36 + OPEX. Chi phí mỗi câu = TCO tháng / số câu mỗi tháng.

**Ví dụ minh họa (tất cả là giả định):** 2 máy chủ GPU 60.000 USD → khấu hao 60.000 / 36 ≈ 1.667 USD/tháng. OPEX: điện và chỗ đặt máy 800 USD, nửa thời gian một kỹ sư vận hành 2.000 USD → 2.800 USD. TCO ≈ 4.467 USD/tháng. Với 300.000 câu/tháng, chi phí ≈ 0,0149 USD/câu, đắt hơn API chưa tối ưu (0,009 USD/câu). Tự host chỉ có lợi khi lượng câu đủ lớn, hoặc khi quy định không cho dữ liệu ra ngoài.

### Điểm hòa vốn API và tự host

Hòa vốn khi: Chi phí cố định tự host + c\_tự\_host × n = c\_API × n, nên **n = Chi phí cố định / (c\_API − c\_tự\_host)**.

Ví dụ (đề số 4, câu 59): API 0,004 USD/câu; tự host 2.400 USD/tháng + 0,0004 USD/câu → n = 2.400 / 0,0036 ≈ 666.667 câu/tháng ≈ **22.222 câu/ngày**. Dưới mức này dùng API rẻ hơn, trên mức này tự host rẻ hơn.

### Mẹo tính nhanh trong phòng thi

- Đổi ra triệu token trước: 300.000 câu × 1.500 token = 450 triệu token.
- Ghi rõ đơn vị từng dòng (ngày hay tháng, USD hay VND). Nhiều đáp án nhiễu là chi phí một ngày, hoặc số liệu theo tháng mà đề hỏi theo ngày.
- Quy đổi tiền khi cần: 1 USD ≈ 25.000đ (nêu rõ là giả định).

## 10. Viết MVP và tự luận

**Kết luận ngắn:** giám khảo muốn thấy bạn biết cắt phạm vi, ước tính chi phí có giả định rõ ràng, và nói được cách đo thành công. Họ không cần một hệ thống hoàn hảo.

### Khung 8 phần cho bài MVP

1. **Bài toán và người dùng:** ai dùng, đang gặp vấn đề gì, có số liệu nếu được (ví dụ mất 15 phút để tìm một quy trình).
2. **Phạm vi MVP:** làm gì và **không** làm gì ở giai đoạn này. Phần "không làm" rất ăn điểm.
3. **Kiến trúc:** các thành phần và luồng dữ liệu, viết dạng mũi tên là đủ.
4. **Lựa chọn công nghệ và lý do:** API hay tự host, mô hình nào, vì sao.
5. **Ước tính chi phí:** giả định → token → tiền → chi phí mỗi câu.
6. **Tối ưu chi phí:** 2–3 kỹ thuật, có tính lại số và nêu đánh đổi.
7. **Đo lường thành công và rủi ro:** KPI (độ chính xác, thời gian phản hồi, mức hài lòng, chi phí mỗi câu); rủi ro bảo mật, bịa thông tin, phân quyền dữ liệu.
8. **Lộ trình sau MVP:** làm gì tiếp nếu thành công, khi nào chuyển sang tự host.

Nếu ít thời gian, ưu tiên viết kỹ phần 2, 5 và 6.

### Bài mẫu rút gọn: chatbot nội bộ ngân hàng, 10.000 câu/ngày

1. **Bài toán:** nhân viên mất 10–15 phút tìm quy trình trong hàng trăm tài liệu. Mục tiêu: trả lời trong vài giây, có trích dẫn tài liệu gốc.
2. **Phạm vi:** chỉ trả lời về quy trình, 2 phòng ban thí điểm, chỉ đọc tài liệu. Không thao tác hệ thống giao dịch, không trả lời về thông tin khách hàng.
3. **Kiến trúc:** giao diện chat → kiểm tra quyền → cache → bộ định tuyến câu dễ/khó → truy xuất tài liệu (vector DB, lọc theo quyền) → LLM → trả lời kèm trích dẫn → ghi log.
4. **Công nghệ:** API có cam kết không lưu dữ liệu, vì triển khai nhanh, chưa phải mua máy. Nếu quy định bắt buộc dữ liệu không ra ngoài thì tự host ngay từ đầu.
5. **Chi phí ban đầu:** 300.000 câu/tháng × (1.500 token vào × 3 USD + 300 token ra × 15 USD) ÷ 10⁶ = 2.700 USD/tháng.
6. **Tối ưu:** cache 30%, token vào còn 900, token ra còn 150, định tuyến 60% câu dễ → khoảng 444 USD/tháng. Đánh đổi: cần eval để câu dễ không bị trả lời sai.
7. **KPI:** ≥ 85% đúng trên bộ 200 câu kiểm thử; phản hồi dưới 3 giây; dưới 0,002 USD/câu. **Rủi ro:** bịa quy trình (bắt buộc trích dẫn), lộ tài liệu ngoài quyền (lọc khi truy xuất), prompt injection từ tài liệu.
8. **Lộ trình:** thí điểm 4 tuần → mở rộng toàn ngân hàng → cân nhắc tự host khi lượng câu vượt điểm hòa vốn.

### Câu tự luận tính chi phí hệ thống AI nội bộ (4 ý)

Đề thật có 4 ý; ý bạn nhớ được là **tính chi phí đầu tư và vận hành**. Ba ý còn lại chưa rõ. Dàn ý dưới đây là dự đoán, giúp bạn sẵn sàng với các ý thường gặp:

1. **Kiến trúc và phương án triển khai:** tự host hay API, RAG trên tài liệu nội bộ, phân quyền.
2. **Chi phí đầu tư (CAPEX) và vận hành (OPEX):** liệt kê từng khoản, khấu hao 36 tháng, TCO mỗi tháng, chi phí mỗi câu với 10.000 câu/ngày (300.000 câu/tháng).
3. **So sánh và tối ưu:** so với API, tính điểm hòa vốn, nêu 2–3 cách giảm chi phí kèm đánh đổi.
4. **Rủi ro, đo lường và đề xuất:** KPI, bảo mật dữ liệu, lộ trình; kết luận chọn phương án nào và vì sao.

Cách trình bày phần tính: kẻ bảng 3 cột (khoản mục, giả định, số tiền), cộng tổng, chia ra mỗi tháng và mỗi câu, kết luận bằng một câu có con số.

### Mô hình STAR (câu tình huống, hành vi)

| Bước | Viết gì | Tỷ trọng gợi ý |
| --- | --- | --- |
| **S – Situation (Bối cảnh)** | Khi nào, ở đâu, vấn đề gì; ngắn gọn, có chi tiết cụ thể | 15% |
| **T – Task (Nhiệm vụ)** | Vai trò và trách nhiệm của riêng bạn, mục tiêu cần đạt | 15% |
| **A – Action (Hành động)** | Bạn đã làm gì, từng bước, vì sao chọn cách đó; dùng "tôi" chứ không phải "chúng tôi" | 50% |
| **R – Result (Kết quả)** | Kết quả đo được bằng số, bài học rút ra, điều sẽ làm khác đi | 20% |

**Ví dụ ngắn (giả định):** S: Nhóm 4 người làm đồ án chatbot, còn 1 tuần thì phát hiện bot trả lời sai khoảng 30% câu. T: Tôi phụ trách phần truy xuất, cần tìm nguyên nhân và sửa trước hạn. A: Tôi lập bộ 50 câu kiểm thử, đo recall@5 chỉ 0,6; phát hiện đoạn chia quá nhỏ làm mất ngữ cảnh; tăng kích thước đoạn, thêm overlap và reranker; báo tiến độ hằng ngày cho nhóm. R: Recall@5 lên 0,9, tỷ lệ sai còn khoảng 8%, nộp đúng hạn. Bài học: đo trước khi sửa, và lập bộ kiểm thử ngay từ đầu dự án.

### Câu tình huống đạo đức, vận hành (dạng Module D)

Khung trả lời 4 bước: **ngăn thiệt hại ngay** → **tìm nguyên nhân gốc** → **sửa và kiểm chứng** → **phòng ngừa lặp lại và minh bạch**.

- **Chatbot ngân hàng báo sai biểu phí:** tạm tắt hoặc chặn chủ đề phí, chuyển sang nhân viên; kiểm tra tài liệu nguồn có phiên bản cũ không; cập nhật, thêm quy trình duyệt tài liệu và bộ eval riêng cho câu hỏi phí; liên hệ khách đã nhận thông tin sai.
- **Tài liệu tham khảo sai trong hệ thống gia sư AI:** quy trình duyệt nguồn trước khi nạp (người có chuyên môn phê duyệt), gắn phiên bản và ngày, cơ chế báo lỗi từ người học, gỡ tài liệu sai khỏi chỉ mục.
- **Công khai việc dùng AI:** nói rõ cho người dùng khi họ đang nói chuyện với AI hoặc khi nội dung do AI tạo; cho phép chuyển sang người thật.

## 11. Đạo đức, bảo mật và quản trị AI

**Kết luận ngắn:** câu hỏi đạo đức thường có một đáp án "có trách nhiệm" rõ ràng: bảo vệ người dùng, minh bạch, có con người kiểm soát, xử lý tận gốc thay vì vá tạm. Loại ngay các phương án che giấu sự cố, đổ lỗi cho người dùng, hoặc chỉ sửa bề mặt.

### Các nguyên tắc AI có trách nhiệm

| Nguyên tắc | Ý nghĩa | Việc làm cụ thể |
| --- | --- | --- |
| Công bằng (fairness) | Không phân biệt đối xử giữa các nhóm | Đo chỉ số theo từng nhóm (giới, vùng, tuổi); kiểm tra dữ liệu lệch |
| Minh bạch | Người dùng biết khi nào dùng AI, AI dựa vào đâu | Công khai việc dùng AI, trích dẫn nguồn, model card |
| Giải thích được | Giải thích được vì sao ra quyết định | Feature importance, SHAP, LIME; quyết định quan trọng phải nêu lý do |
| Quyền riêng tư | Bảo vệ dữ liệu cá nhân | Thu thập tối thiểu, ẩn danh hoặc che PII, có sự đồng ý, giới hạn thời gian lưu |
| An toàn và bảo mật | Chống lạm dụng, tấn công | Kiểm thử đối kháng (red teaming), giới hạn quyền, giám sát |
| Trách nhiệm giải trình | Có người chịu trách nhiệm | Ghi log, quy trình xử lý sự cố, người phê duyệt |
| Con người kiểm soát (human-in-the-loop) | Con người duyệt quyết định rủi ro cao | Duyệt khoản vay bị từ chối, chẩn đoán y tế, kỷ luật nhân sự |

### Thiên lệch (bias)

- **Nguồn gốc:** dữ liệu lịch sử phản ánh định kiến cũ; mẫu không đại diện (thiếu một nhóm); nhãn do người gán có định kiến; đặc trưng thay thế (proxy) như mã bưu chính thay cho thu nhập hay dân tộc.
- **Bỏ cột nhạy cảm không đủ**, vì các cột khác vẫn có thể mang thông tin thay thế.
- **Cách xử lý:** kiểm tra chỉ số theo nhóm, cân bằng lại dữ liệu, điều chỉnh ngưỡng, giám sát sau triển khai.

### Dữ liệu cá nhân và bảo mật

- **PII (thông tin định danh cá nhân):** họ tên, số CCCD, số điện thoại, email, địa chỉ, số tài khoản. Không đưa vào prompt khi không cần; che hoặc thay bằng mã trước khi gửi ra API bên ngoài.
- **Thu thập tối thiểu và đúng mục đích:** chỉ thu thập dữ liệu cần cho mục đích đã thông báo. Ở Việt Nam, Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân yêu cầu có sự đồng ý của chủ thể dữ liệu (nên tra lại khung pháp lý mới nhất trước khi thi).
- **Ẩn danh hóa** (không thể truy ngược) khác **bí danh hóa** (thay tên bằng mã, vẫn truy ngược được nếu có bảng đối chiếu).
- **Nhân viên dán dữ liệu nội bộ vào chatbot công cộng:** rủi ro lộ dữ liệu. Cách đúng: ban hành chính sách, cung cấp công cụ nội bộ được phê duyệt, đào tạo, chứ không chỉ cấm.
- **Quyền tối thiểu:** người dùng và agent chỉ có đúng quyền cần thiết; phân quyền thực thi ở hệ thống (ví dụ bước truy xuất), không dựa vào lời dặn trong prompt.

### Quản trị và vận hành AI

- **Trước khi triển khai:** đánh giá rủi ro, bộ eval, red teaming, phê duyệt.
- **Sau khi triển khai:** giám sát chất lượng và drift, ghi log, kênh để người dùng báo lỗi, quy trình xử lý sự cố, có thể tắt nhanh (kill switch).
- **Khi có sự cố:** ngăn thiệt hại trước (tạm dừng tính năng, chuyển cho người thật), sau đó tìm nguyên nhân gốc, sửa, kiểm chứng, thông báo minh bạch cho người bị ảnh hưởng.
- **Bản quyền và nội dung do AI tạo:** kiểm tra quyền sử dụng dữ liệu huấn luyện; ghi rõ nội dung do AI tạo khi cần; con người chịu trách nhiệm nội dung xuất bản.

### Những câu bạn từng làm sai

Ở đề Module 4 (30 câu), bạn sai câu 6, 11 và 24; ở phần Module 4 bổ sung của đề số 1, bạn đúng 15/20. Mở lại hai đề đó và đọc lời giải các câu sai để biết mình hay chọn nhầm kiểu phương án nào. Thường đó là phương án "nhanh gọn" nhưng bỏ qua bước minh bạch hoặc bước kiểm soát của con người.

## 12. Checklist lỗi hay sai và công thức cần thuộc

### 20 lỗi hay sai (đáp án nhiễu trong đề thường được tạo từ chính các lỗi này)

1. Nhầm `b = a` với sao chép; quên `copy()` chỉ là sao chép nông.
2. Quên lambda trong vòng lặp bắt biến theo tên (late binding).
3. Quên giá trị mặc định khả biến bị dùng chung giữa các lần gọi.
4. NumPy `std` chia n, pandas `std` chia n − 1.
5. Gán số thực vào mảng số nguyên thì bị cắt, không làm tròn.
6. Nhầm precision với recall (mẫu số là cột dự đoán hay hàng thật).
7. Nhầm accuracy với F1 khi dữ liệu lệch lớp.
8. Merge có khóa trùng mà quên nhân số dòng.
9. `count` bỏ NaN, `size` đếm cả NaN.
10. Nhân ma trận từng phần tử thay vì hàng × cột; lũy thừa từng phần tử.
11. Sai dấu trong khai triển định thức 3×3 (+, −, +).
12. Bốc không hoàn lại mà tính như có hoàn lại.
13. Quên cộng bias, hoặc quên áp ReLU/sigmoid.
14. Gradient descent cộng gradient thay vì trừ.
15. Đếm tham số quên bias.
16. Kích thước CNN: quên "+1", hoặc quên số kênh ra bằng số bộ lọc.
17. Cross-entropy: đưa xác suất ra làm đáp án mà quên lấy −ln.
18. Chi phí token: quên token ra, hoặc nhầm ngày với tháng.
19. Giảm top-k rồi nhân cả hóa đơn theo tỉ lệ, trong khi chỉ phần tài liệu RAG thay đổi.
20. Dùng tích vô hướng thay cho cosine similarity khi xếp hạng.

### Bảng công thức một trang

| Chủ đề | Công thức |
| --- | --- |
| Precision / Recall / F1 | TP/(TP+FP); TP/(TP+FN); 2PR/(P+R) |
| AUC (tính tay) | Số cặp (dương, âm) xếp đúng / tổng số cặp |
| BCE | −mean\[y ln p + (1−y) ln(1−p)\] |
| Softmax CE | −ln(e^zₖ / Σe^zⱼ) với k là lớp đúng |
| Sigmoid | 1/(1+e⁻ᶻ); σ(0)=0,5; σ(1)≈0,73; σ(2)≈0,88; σ(3)≈0,95 |
| Gradient sigmoid + BCE | ∂L/∂w = (ŷ − y)x; w ← w − lr·∂L/∂w |
| Tham số Dense | in × out + out |
| Tham số Conv | (k·k·C\_in + 1) × số bộ lọc |
| Kích thước Conv/Pool | (W − K + 2P)/S + 1 |
| Số bước cập nhật | ⌈N/batch⌉ × epoch |
| Hồi quy y = a + bx | b = Σ(x−x̄)(y−ȳ)/Σ(x−x̄)²; a = ȳ − bx̄ |
| Hồi quy không chặn | w = Σxy/Σx² |
| Gini / Entropy | 1 − Σp²; −Σp log₂p |
| Định thức / nghịch đảo 2×2 | ad − bc; (1/det)\[\[d, −b\], \[−c, a\]\] |
| Cosine | a·b / (\|a\|\|b\|) |
| Bayes | P(A\|B) = P(B\|A)P(A)/P(B) |
| Kỳ vọng / phương sai | Σxp; E\[X²\] − (E\[X\])²; Var(aX+b) = a²Var(X) |
| Nhị thức | E = np; Var = np(1−p) |
| Recall@k / MRR | tỷ lệ câu có đoạn đúng trong top k; mean(1/hạng) |
| Số chunk | ⌈(L − overlap)/(size − overlap)⌉ |
| Chi phí LLM | số lần gọi × (token vào × giá vào + token ra × giá ra) |
| TCO tháng | CAPEX/36 + OPEX |
| Hòa vốn | chi phí cố định / (c\_API − c\_tự\_host) |

### Kế hoạch ôn tiếp theo

1. Làm đề số 4 trên trang web ôn thi, bấm giờ 90 phút, không dùng máy tính.
2. Với phần có tỷ lệ đúng thấp nhất, đọc lại mục tương ứng trong tài liệu này và làm lại các câu sai.
3. Viết một bài MVP có tính chi phí (đề luyện trong cẩm nang) và một câu STAR, gửi vào chat để được chấm.
4. Luyện tính tay hằng ngày: nhân ma trận 3×3, định thức, xác suất không hoàn lại, một bài chi phí token.
