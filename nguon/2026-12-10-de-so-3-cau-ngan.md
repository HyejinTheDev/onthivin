<!-- tab: Tab 1 -->
# Đề thi mô phỏng số 3 – Dạng câu ngắn: Toán tính toán & Python (70 câu)

Dec 10, 2026 · @May dap nam dinh

## Thông tin bài thi

Đề gồm 70 câu ngắn, làm trong 90 phút (khoảng 75 giây mỗi câu). Đề làm theo dạng bạn kể về kỳ thi thật: phần lớn là tính ra số và đọc code Python. Đáp án của mọi câu tính toán và mọi đoạn code đều đã được chạy bằng Python để kiểm tra. Được dùng giấy nháp, không dùng máy tính.

| Phần | Câu | Số câu | Nội dung |
| --- | --- | --- | --- |
| A. Đại số tuyến tính | 1–18 | 18 | Tích vô hướng, chuẩn, nhân ma trận, định thức, nghịch đảo, hạng, trị riêng, vector riêng, hình chiếu, SVD, hiệp phương sai |
| B. Xác suất – thống kê | 19–35 | 17 | Xác suất cơ bản, Bayes, kỳ vọng, phương sai, nhị thức, phân phối chuẩn, sai số chuẩn, khoảng tin cậy, tương quan, precision/recall, MSE |
| C. Python in ra gì | 36–55 | 20 | List, slicing, dict, hàm, phạm vi biến, NumPy (axis, broadcasting, @), pandas, số thực |
| D. ML/AI và logic | 56–70 | 15 | Overfitting, hàm kích hoạt, đếm tham số, chỉ số đánh giá, dãy số, suy luận, bảo mật và thiên kiến |

**Thang điểm gợi ý:** 56–70 câu đúng (≥ 80%) là vững; 42–55 (60–79%) là đạt; dưới 42 nên ôn lại phần có nhiều câu sai nhất.

**Mẹo làm bài:** câu nào chưa ra trong 1,5 phút thì đánh dấu rồi bỏ qua. Với câu tính toán, thử thay đáp án ngược lại vào đề thường nhanh hơn giải từ đầu (ví dụ câu giải hệ phương trình, câu vector riêng).

## Phần A · Đại số tuyến tính (Câu 1–18)

Ma trận viết theo hàng, ví dụ \[\[1, 2\], \[3, 4\]\] là ma trận có hàng 1 = (1, 2), hàng 2 = (3, 4).

**Câu 1.** Cho u = (1, 2, 3) và v = (4, −5, 6). Tích vô hướng u·v bằng:

- A. 32
- B. 12
- C. −12
- D. (4, −10, 18)

**Câu 2.** Độ dài (chuẩn L2) của vector (3, 4, 12) là:

- A. 13
- B. 19
- C. 169
- D. 7

**Câu 3.** Cho A = \[\[1, 2\], \[3, 4\]\] và B = \[\[0, 1\], \[1, 0\]\]. Tích AB bằng:

- A. \[\[3, 4\], \[1, 2\]\]
- B. \[\[0, 2\], \[3, 0\]\]
- C. \[\[2, 1\], \[4, 3\]\]
- D. \[\[1, 3\], \[2, 4\]\]

**Câu 4.** A có kích thước 3×4, B là 4×2, C là 2×5. Tích ABC có kích thước:

- A. 4×2
- B. 3×2
- C. 3×5
- D. Không nhân được

**Câu 5.** Định thức của ma trận \[\[2, 3\], \[1, 4\]\] là:

- A. 11
- B. 5
- C. −5
- D. 8

**Câu 6.** Định thức của ma trận \[\[1, 2, 0\], \[0, 1, 3\], \[2, 0, 1\]\] là:

- A. 11
- B. 13
- C. −11
- D. 7

**Câu 7.** Ma trận nghịch đảo của \[\[2, 1\], \[5, 3\]\] là:

- A. \[\[3, −1\], \[−5, 2\]\]
- B. \[\[−3, 1\], \[5, −2\]\]
- C. \[\[3, −5\], \[−1, 2\]\]
- D. \[\[1/2, 1\], \[1/5, 1/3\]\]

**Câu 8.** Hạng (rank) của ma trận \[\[1, 2, 3\], \[2, 4, 6\], \[1, 0, 1\]\] là:

- A. 2
- B. 3
- C. 1
- D. 0

**Câu 9.** Các trị riêng (eigenvalue) của ma trận \[\[4, 1\], \[2, 3\]\] là:

- A. 4 và 3
- B. 6 và 1
- C. −5 và −2
- D. 5 và 2

**Câu 10.** Các trị riêng của ma trận tam giác trên \[\[2, 7, 1\], \[0, −1, 4\], \[0, 0, 3\]\] là:

- A. 2, 7, 1
- B. 10, 0, 0
- C. 2, −1, 3
- D. 2, 4, 3

**Câu 11.** Với A = \[\[2, 1\], \[1, 2\]\], cặp nào là vector riêng và trị riêng tương ứng của A?

- A. (1, 0) với λ = 2
- B. (1, 2) với λ = 4
- C. (1, −1) với λ = 3
- D. (1, 1) với λ = 3

**Câu 12.** Ma trận A cỡ 3×3 có các trị riêng 1, 2, 4. det(A) và tr(A) (vết) lần lượt là:

- A. 8 và 7
- B. 7 và 8
- C. 8 và 8
- D. 7 và 7

**Câu 13.** Nghiệm của hệ 2x + y = 5 và x − y = 1 là:

- A. x = 1, y = 3
- B. x = 2, y = 1
- C. x = 3, y = −1
- D. x = 2, y = 3

**Câu 14.** Với hai ma trận A, B nhân được với nhau, (AB)ᵀ bằng:

- A. AᵀBᵀ
- B. BA
- C. BᵀAᵀ
- D. ABᵀ

**Câu 15.** Cosine similarity giữa a = (1, 0, 1) và b = (0, 1, 1) là:

- A. 0,5
- B. 1
- C. 0
- D. 0,707

**Câu 16.** Hình chiếu vuông góc của b = (2, 3) lên phương của a = (1, 1) là:

- A. (5; 5)
- B. (1,25; 1,25)
- C. (2; 3)
- D. (2,5; 2,5)

**Câu 17.** Các giá trị kỳ dị (singular value) của ma trận \[\[3, 0\], \[0, −4\]\] là:

- A. 3 và −4
- B. 16 và 9
- C. 4 và 3
- D. 7 và 1

**Câu 18.** Dữ liệu 3 mẫu, 2 feature, đã có trung bình mỗi cột bằng 0: X = \[\[1, 2\], \[−1, 0\], \[0, −2\]\]. Ma trận hiệp phương sai mẫu (chia n − 1) là:

- A. \[\[2, 2\], \[2, 8\]\]
- B. \[\[2/3, 2/3\], \[2/3, 8/3\]\]
- C. \[\[1, 1\], \[1, 4\]\]
- D. \[\[1, 2\], \[2, 4\]\]

## Phần B · Xác suất – thống kê (Câu 19–35)

**Câu 19.** Gieo hai con xúc xắc cân đối. Xác suất tổng hai mặt bằng 7 là:

- A. 1/6
- B. 1/12
- C. 7/36
- D. 1/36

**Câu 20.** A và B độc lập, P(A) = 0,5 và P(B) = 0,4. P(A ∪ B) bằng:

- A. 0,9
- B. 0,2
- C. 0,7
- D. 0,8

**Câu 21.** Một bệnh có tỷ lệ 1% dân số. Xét nghiệm cho dương tính với 90% người bệnh và 9% người khỏe. Một người xét nghiệm dương tính. Xác suất người đó thật sự mắc bệnh xấp xỉ:

- A. 90%
- B. 9%
- C. 1%
- D. 50%

**Câu 22.** Biến ngẫu nhiên X nhận giá trị 0, 1, 2 với xác suất lần lượt 0,2; 0,5; 0,3. Kỳ vọng E\[X\] là:

- A. 1,0
- B. 1,5
- C. 1,1
- D. 0,9

**Câu 23.** Với X ở câu trên, phương sai Var(X) là:

- A. 0,7
- B. 1,7
- C. 1,21
- D. 0,49

**Câu 24.** Dãy số liệu: 2, 3, 3, 5, 7, 10. Trung bình và trung vị lần lượt là:

- A. 5 và 3
- B. 4 và 5
- C. 5 và 5
- D. 5 và 4

**Câu 25.** Dãy số liệu: 2, 4, 4, 4, 5, 5, 7, 9. Độ lệch chuẩn tổng thể (chia cho n) là:

- A. 2,14
- B. 2
- C. 4
- D. 32

**Câu 26.** Tung một đồng xu cân đối 4 lần. Xác suất được đúng 2 lần mặt ngửa là:

- A. 0,375
- B. 0,5
- C. 0,25
- D. 0,0625

**Câu 27.** Điểm thi X \~ N(100, 15²) (trung bình 100, độ lệch chuẩn 15). Tỷ lệ thí sinh có điểm trên 130 xấp xỉ:

- A. 5%
- B. 2,3%
- C. 16%
- D. 0,15%

**Câu 28.** Điểm trung bình lớp là 70, độ lệch chuẩn 10. Một học sinh được 85 điểm. Điểm z của học sinh này là:

- A. 1,5
- B. 15
- C. 0,15
- D. 8,5

**Câu 29.** Lấy mẫu ngẫu nhiên 100 quan sát từ tổng thể có độ lệch chuẩn σ = 20. Sai số chuẩn (standard error) của trung bình mẫu là:

- A. 20
- B. 2
- C. 0,2
- D. 200

**Câu 30.** Mẫu n = 25 có trung bình 50, độ lệch chuẩn mẫu 10. Khoảng tin cậy 95% xấp xỉ cho trung bình (dùng z = 1,96) là:

- A. 46,1 đến 53,9
- B. 48 đến 52
- C. 30,4 đến 69,6
- D. 44 đến 56

**Câu 31.** Thống kê 200 email: Spam có chữ 'free': 40; Spam không có: 10; Không spam có chữ 'free': 20; Không spam không có: 130. P(Spam | có chữ 'free') là:

- A. 2/3
- B. 0,8
- C. 0,2
- D. 0,25

**Câu 32.** X = \[1, 2, 3, 4\] và Y = \[8, 6, 4, 2\]. Hệ số tương quan Pearson giữa X và Y là:

- A. 1
- B. −1
- C. 0
- D. −0,5

**Câu 33.** Số khách đến quầy mỗi phút tuân theo phân phối Poisson với λ = 3. Xác suất trong một phút không có khách nào xấp xỉ:

- A. 0,05
- B. 0
- C. 0,33
- D. 0,95

**Câu 34.** Ma trận nhầm lẫn của một mô hình: TP = 30, FP = 10, FN = 20, TN = 140. Precision và recall lần lượt là:

- A. 0,6 và 0,75
- B. 0,75 và 0,6
- C. 0,75 và 0,93
- D. 0,85 và 0,6

**Câu 35.** Giá trị thật y = \[3, 5, 2\], dự đoán ŷ = \[2, 5, 4\]. Sai số bình phương trung bình (MSE) là:

- A. 1
- B. ≈ 1,67
- C. 5
- D. 3

## Phần C · Python: đoạn code in ra gì (Câu 36–55)

Tất cả đoạn code chạy bằng Python 3 với NumPy và pandas đã cài sẵn.

**Câu 36.** Đoạn code sau in ra gì?

```python
a = [1, 2, 3]
b = a
b.append(4)
print(len(a))
```

- A. `3`
- B. `Lỗi`
- C. `[1, 2, 3, 4]`
- D. `4`

**Câu 37.** Đoạn code sau in ra gì?

```python
x = [1, 2, 3, 4, 5, 6]
print(x[1:5:2])
```

- A. `[1, 3, 5]`
- B. `[2, 4]`
- C. `[2, 4, 6]`
- D. `[2, 3, 4, 5]`

**Câu 38.** Đoạn code sau in ra gì?

```python
print(7 // 2, 7 % 2, 7 / 2)
```

- A. `3 1 3.5`
- B. `3.5 1 3`
- C. `3 1 3`
- D. `3.5 0.5 3.5`

**Câu 39.** Đoạn code sau in ra gì?

```python
s = "machine learning"
print(s.split()[1][::-1])
```

- A. `enihcam`
- B. `gninrael`
- C. `learning`
- D. `gninrael enihcam`

**Câu 40.** Đoạn code sau in ra gì?

```python
d = {"a": 1, "b": 2}
d["c"] = d.get("a", 0) + d.get("z", 10)
print(d["c"])
```

- A. `1`
- B. `Lỗi KeyError`
- C. `10`
- D. `11`

**Câu 41.** Đoạn code sau in ra gì?

```python
print([i**2 for i in range(5) if i % 2 == 0])
```

- A. `[4, 16]`
- B. `[0, 4, 16]`
- C. `[1, 9]`
- D. `[0, 1, 4, 9, 16]`

**Câu 42.** Đoạn code sau in ra gì?

```python
def f(x, lst=[]):
    lst.append(x)
    return lst

f(1)
f(2)
print(f(3))
```

- A. `[3]`
- B. `[1, 3]`
- C. `Lỗi`
- D. `[1, 2, 3]`

**Câu 43.** Đoạn code sau in ra gì?

```python
import numpy as np
a = np.array([[1, 2], [3, 4]])
print(a.sum(axis=0))
```

- A. `[3 7]`
- B. `10`
- C. `[[4 6]]`
- D. `[4 6]`

**Câu 44.** Đoạn code sau in ra gì?

```python
import numpy as np
a = np.array([1, 2, 3])
b = np.array([[10], [20]])
print((a + b).shape)
```

- A. `(3,)`
- B. `(3, 2)`
- C. `(2, 3)`
- D. `Lỗi vì khác kích thước`

**Câu 45.** Đoạn code sau in ra gì?

```python
import numpy as np
A = np.array([[1, 2], [3, 4]])
print(A @ A)
```

- A. `[[ 7 10]  [15 22]]`
- B. `[[ 1  4]  [ 9 16]]`
- C. `[[ 2  4]  [ 6  8]]`
- D. `[[ 7 15]  [10 22]]`

(NumPy in ma trận 2×2 trên hai dòng; ở đây viết gộp một dòng.)

**Câu 46.** Đoạn code sau in ra gì?

```python
t = (1, 2, 3)
try:
    t[0] = 10
    print("ok")
except TypeError:
    print("lỗi")
```

- A. `ok`
- B. `lỗi`
- C. `(10, 2, 3)`
- D. `Không in gì`

**Câu 47.** Đoạn code sau in ra gì?

```python
x = 5

def g():
    x = 10
    return x

g()
print(x)
```

- A. `5`
- B. `10`
- C. `Lỗi`
- D. `None`

**Câu 48.** Đoạn code sau in ra gì?

```python
print(sorted(["banana", "apple", "Cherry"]))
```

- A. `['Cherry', 'apple', 'banana']`
- B. `['apple', 'banana', 'Cherry']`
- C. `['apple', 'Cherry', 'banana']`
- D. `['banana', 'apple', 'Cherry']`

**Câu 49.** Đoạn code sau in ra gì?

```python
nums = [3, 1, 2]
result = nums.sort()
print(result)
```

- A. `[1, 2, 3]`
- B. `[3, 1, 2]`
- C. `None`
- D. `Lỗi`

**Câu 50.** Đoạn code sau in ra gì?

```python
import pandas as pd
df = pd.DataFrame({"x": [1, 2, None, 4]})
print(df["x"].mean())
```

- A. `2.3333333333333335`
- B. `1.75`
- C. `nan`
- D. `2.5`

**Câu 51.** Đoạn code sau in ra gì?

```python
print(0.1 + 0.2 == 0.3)
```

- A. `True`
- B. `Lỗi`
- C. `0.3`
- D. `False`

**Câu 52.** Đoạn code sau in ra gì?

```python
a = [[0] * 2] * 3
a[0][0] = 1
print(a)
```

- A. `[[1, 0], [0, 0], [0, 0]]`
- B. `[[1, 1], [0, 0], [0, 0]]`
- C. `Lỗi`
- D. `[[1, 0], [1, 0], [1, 0]]`

**Câu 53.** Đoạn code sau in ra gì?

```python
count = 0
for i in range(3):
    for j in range(i):
        count += 1
print(count)
```

- A. `9`
- B. `6`
- C. `3`
- D. `0`

**Câu 54.** Đoạn code sau in ra gì?

```python
print(list(zip([1, 2, 3], "ab")))
```

- A. `[(1, 'a'), (2, 'b'), (3, None)]`
- B. `[(1, 'ab'), (2, 'ab'), (3, 'ab')]`
- C. `Lỗi vì khác độ dài`
- D. `[(1, 'a'), (2, 'b')]`

**Câu 55.** Đoạn code sau in ra gì?

```python
import numpy as np
x = np.array([1, 2, 3, 4])
print(x[x > 2] * 2)
```

- A. `[False False  True  True]`
- B. `[2 4 6 8]`
- C. `[6 8]`
- D. `[3 4]`

## Phần D · Kiến thức ML/AI và logic nhanh (Câu 56–70)

**Câu 56.** Mô hình đạt accuracy 99% trên tập train nhưng 60% trên tập test. Hiện tượng này là:

- A. Underfitting (chưa khớp)
- B. Overfitting (quá khớp)
- C. Data drift
- D. Mô hình đã tối ưu

**Câu 57.** Hàm kích hoạt nào phù hợp nhất cho lớp đầu ra của bài toán phân loại nhị phân, khi cần xác suất trong khoảng (0, 1)?

- A. ReLU
- B. Tanh
- C. Không dùng hàm kích hoạt
- D. Sigmoid

**Câu 58.** softmax(\[0, ln 2\]) bằng:

- A. \[0, 1\]
- B. \[1/2, 1/2\]
- C. \[1/3, 2/3\]
- D. \[0, ln 2\]

**Câu 59.** Khi huấn luyện bằng gradient descent, loss tăng vọt và dao động mạnh ngay từ các bước đầu. Nguyên nhân có khả năng nhất là:

- A. Learning rate quá nhỏ
- B. Dữ liệu quá nhiều
- C. Learning rate quá lớn
- D. Số epoch quá ít

**Câu 60.** Lớp fully-connected (Dense) nhận vector 100 chiều, cho ra 10 chiều, có bias. Số tham số là:

- A. 1000
- B. 110
- C. 1100
- D. 1010

**Câu 61.** Lớp Conv2D: kernel 3×3, ảnh vào 3 kênh (RGB), 16 bộ lọc, có bias. Số tham số là:

- A. 432
- B. 448
- C. 144
- D. 160

**Câu 62.** Dữ liệu có 95% mẫu âm tính. Mô hình luôn dự đoán 'âm tính'. Accuracy và recall (lớp dương) lần lượt là:

- A. 95% và 95%
- B. 5% và 100%
- C. 95% và 0%
- D. 50% và 0%

**Câu 63.** Dùng 5-fold cross-validation trên 1.000 mẫu. Mỗi lần đánh giá dùng bao nhiêu mẫu cho validation?

- A. 800
- B. 500
- C. 200
- D. 1.000

**Câu 64.** ReLU(−3) + sigmoid(0) bằng:

- A. −2,5
- B. 1
- C. −3
- D. 0,5

**Câu 65.** Trong Transformer chuẩn, chi phí tính self-attention tăng theo độ dài chuỗi n như thế nào?

- A. Tuyến tính, O(n)
- B. Bậc hai, O(n²)
- C. Bậc ba, O(n³)
- D. Không phụ thuộc n

**Câu 66.** Số tiếp theo của dãy 2, 6, 12, 20, 30, … là:

- A. 42
- B. 40
- C. 36
- D. 44

**Câu 67.** Biết: "Mọi mô hình X đều là mô hình học sâu" và "Một số mô hình học sâu chạy được trên điện thoại". Kết luận nào chắc chắn đúng?

- A. Một số mô hình X chạy được trên điện thoại
- B. Không mô hình X nào chạy được trên điện thoại
- C. Mọi mô hình X đều chạy được trên điện thoại
- D. Không kết luận chắc chắn được mô hình X nào chạy được trên điện thoại

**Câu 68.** 5 máy sản xuất 5 sản phẩm trong 5 phút. Hỏi 100 máy sản xuất 100 sản phẩm trong bao lâu?

- A. 100 phút
- B. 1 phút
- C. 20 phút
- D. 5 phút

**Câu 69.** Prompt injection trong ứng dụng LLM là:

- A. Đưa quá nhiều token vào prompt khiến mô hình chạy chậm
- B. Lỗi cú pháp khi lập trình viên viết prompt sai định dạng
- C. Chèn chỉ dẫn vào dữ liệu đầu vào (tin nhắn, tài liệu, trang web) để mô hình làm theo ý kẻ tấn công
- D. Kỹ thuật tối ưu prompt để tăng độ chính xác của mô hình

**Câu 70.** Mô hình nhận diện giọng nói được huấn luyện với 90% dữ liệu giọng miền Bắc và nhận diện giọng miền Trung kém hẳn. Đây là loại thiên kiến nào?

- A. Thiên kiến lấy mẫu (dữ liệu không đại diện)
- B. Thiên kiến xác nhận của người dùng
- C. Overfitting do mô hình quá nhỏ
- D. Thiên kiến do learning rate

## Đáp án và lời giải

Mọi đáp án tính toán và mọi đoạn code đã được chạy kiểm tra bằng Python (NumPy 2.5, pandas 3.0). Phân bố đáp án: A 18, B 18, C 17, D 17.

| Câu | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1–10 | B | A | C | C | B | B | A | A | D | C |
| 11–20 | D | A | B | C | A | D | C | C | A | C |
| 21–30 | B | C | D | D | B | A | B | A | B | A |
| 31–40 | A | B | A | B | B | D | B | A | B | D |
| 41–50 | B | D | D | C | A | B | A | A | C | A |
| 51–60 | D | D | C | D | C | B | D | C | C | D |
| 61–70 | B | C | C | D | B | A | D | D | C | A |

### Phần A — Đại số tuyến tính

- **Câu 1 — B.** 1·4 + 2·(−5) + 3·6 = 4 − 10 + 18 = 12. Bẫy: quên dấu âm (ra 32) hoặc nhầm với nhân từng phần tử (ra vector).
- **Câu 2 — A.** √(9 + 16 + 144) = √169 = 13. Bẫy: cộng thẳng các thành phần (19) hoặc quên lấy căn (169).
- **Câu 3 — C.** Nhân B bên phải đổi chỗ hai CỘT của A. \[\[3, 4\], \[1, 2\]\] là BA (đổi hai hàng); \[\[0, 2\], \[3, 0\]\] là nhân từng phần tử.
- **Câu 4 — C.** (3×4)(4×2) = 3×2, rồi (3×2)(2×5) = 3×5. Kích thước kết quả lấy số hàng của ma trận đầu và số cột của ma trận cuối.
- **Câu 5 — B.** ad − bc = 2·4 − 3·1 = 5. Bẫy: cộng thay vì trừ (11) hoặc trừ ngược (−5).
- **Câu 6 — B.** Khai triển theo hàng 1: 1·(1·1 − 3·0) − 2·(0·1 − 3·2) + 0 = 1 + 12 = 13. Bẫy hay gặp: sai dấu ở số hạng thứ hai.
- **Câu 7 — A.** det = 2·3 − 1·5 = 1. Nghịch đảo 2×2 = (1/det)·\[\[d, −b\], \[−c, a\]\] = \[\[3, −1\], \[−5, 2\]\]. Phương án cuối là nghịch đảo từng phần tử, sai.
- **Câu 8 — A.** Hàng 2 = 2 × hàng 1 nên phụ thuộc tuyến tính; hàng 3 không tỉ lệ với hàng 1. Còn 2 hàng độc lập → hạng 2.
- **Câu 9 — D.** Giải det(A − λI) = 0: (4 − λ)(3 − λ) − 2 = λ² − 7λ + 10 = 0 → λ = 5, λ = 2. Kiểm tra: tổng = vết = 7, tích = định thức = 10. "4 và 3" chỉ đúng với ma trận tam giác.
- **Câu 10 — C.** Với ma trận tam giác, trị riêng chính là các phần tử trên đường chéo chính: 2, −1, 3.
- **Câu 11 — D.** A·(1, 1) = (3, 3) = 3·(1, 1). Còn A·(1, −1) = (1, −1) nên (1, −1) có λ = 1, không phải 3; A·(1, 0) = (2, 1) không cùng phương với (1, 0).
- **Câu 12 — A.** Định thức = tích các trị riêng = 1·2·4 = 8; vết = tổng các trị riêng = 1 + 2 + 4 = 7.
- **Câu 13 — B.** Cộng hai phương trình: 3x = 6 → x = 2, y = 1. Phương án (3, −1) thỏa phương trình đầu nhưng không thỏa phương trình sau.
- **Câu 14 — C.** Chuyển vị của tích đảo thứ tự: (AB)ᵀ = BᵀAᵀ. AᵀBᵀ thường thậm chí không nhân được về kích thước.
- **Câu 15 — A.** a·b = 1; ‖a‖ = ‖b‖ = √2. cos = 1 / (√2·√2) = 0,5. Bẫy: chia cho √2 một lần (0,707).
- **Câu 16 — D.** proj = (a·b / a·a)·a = (5 / 2)·(1, 1) = (2,5; 2,5). Bẫy: quên chia a·a (ra (5; 5)).
- **Câu 17 — C.** Giá trị kỳ dị = căn của trị riêng của AᵀA = diag(9, 16) → 3 và 4, luôn không âm và thường sắp giảm dần: 4, 3. Bẫy: lấy nguyên đường chéo (có số âm) hoặc quên lấy căn.
- **Câu 18 — C.** XᵀX = \[\[2, 2\], \[2, 8\]\]; chia n − 1 = 2 được \[\[1, 1\], \[1, 4\]\]. \[\[2, 2\], \[2, 8\]\] là quên chia; chia n = 3 cho phương án \[\[2/3, 2/3\], \[2/3, 8/3\]\] (hiệp phương sai tổng thể).

### Phần B — Xác suất – thống kê

- **Câu 19 — A.** Có 6 cặp (1,6), (2,5), …, (6,1) trên 36 kết quả → 6/36 = 1/6.
- **Câu 20 — C.** P(A ∪ B) = P(A) + P(B) − P(A)·P(B) = 0,5 + 0,4 − 0,2 = 0,7. Bẫy: cộng thẳng (0,9), quên trừ phần giao.
- **Câu 21 — B.** Bayes: 0,01·0,9 / (0,01·0,9 + 0,99·0,09) = 0,009 / 0,0981 ≈ 0,092. Bẫy kinh điển: nhầm P(dương | bệnh) = 90% với P(bệnh | dương).
- **Câu 22 — C.** E\[X\] = 0·0,2 + 1·0,5 + 2·0,3 = 1,1. Phương án 1,0 là trung bình cộng các giá trị, bỏ qua xác suất.
- **Câu 23 — D.** E\[X²\] = 0 + 0,5 + 4·0,3 = 1,7. Var = E\[X²\] − (E\[X\])² = 1,7 − 1,21 = 0,49. Bẫy: dừng ở E\[X²\] (1,7) hoặc lấy (E\[X\])² (1,21).
- **Câu 24 — D.** Trung bình = 30 / 6 = 5. Có 6 số (chẵn) nên trung vị = trung bình hai số giữa = (3 + 5) / 2 = 4.
- **Câu 25 — B.** Trung bình = 5; tổng bình phương độ lệch = 9+1+1+1+0+0+4+16 = 32; phương sai = 32/8 = 4; độ lệch chuẩn = 2. 2,14 là độ lệch chuẩn mẫu (chia n − 1 = 7); 4 là phương sai, chưa lấy căn.
- **Câu 26 — A.** C(4,2)·(1/2)⁴ = 6/16 = 0,375. Bẫy: nghĩ "một nửa số lần" nên là 0,5, hoặc quên hệ số tổ hợp (0,0625).
- **Câu 27 — B.** z = (130 − 100)/15 = 2. P(Z > 2) ≈ 2,3% (quy tắc 68–95–99,7: ngoài ±2σ khoảng 5%, chia đôi mỗi bên). 5% là cả hai đuôi; 16% ứng với z = 1.
- **Câu 28 — A.** z = (85 − 70) / 10 = 1,5. Bẫy: quên chia độ lệch chuẩn (15).
- **Câu 29 — B.** SE = σ / √n = 20 / 10 = 2. Bẫy: chia cho n (0,2) hoặc nhầm với σ (20).
- **Câu 30 — A.** SE = 10 / √25 = 2. Khoảng = 50 ± 1,96·2 = 50 ± 3,92. Phương án 30,4–69,6 dùng nhầm độ lệch chuẩn thay cho sai số chuẩn.
- **Câu 31 — A.** Có 40 + 20 = 60 email chứa 'free', trong đó 40 là spam → 40/60 = 2/3. 0,8 là P(có 'free' | Spam) = 40/50, đảo ngược điều kiện.
- **Câu 32 — B.** Y = 10 − 2X là quan hệ tuyến tính hoàn hảo, nghịch chiều → r = −1. Độ dốc −2 không ảnh hưởng độ lớn của r.
- **Câu 33 — A.** P(X = 0) = e^(−λ) = e^(−3) ≈ 0,0498.
- **Câu 34 — B.** Precision = TP/(TP + FP) = 30/40 = 0,75; Recall = TP/(TP + FN) = 30/50 = 0,6. 0,93 là specificity, 0,85 là accuracy.
- **Câu 35 — B.** Sai số: 1, 0, −2; bình phương: 1, 0, 4; trung bình = 5/3 ≈ 1,67. 1 là MAE; 5 là tổng, chưa chia; 3 là tổng sai số tuyệt đối.

### Phần C — Python

- **Câu 36 — D.** b = a không sao chép list; a và b cùng trỏ một đối tượng, nên append qua b cũng làm a có 4 phần tử.
- **Câu 37 — B.** Lấy từ chỉ số 1 đến trước 5, bước 2: chỉ số 1 và 3 → \[2, 4\]. Chỉ số 5 không được lấy (cận trên bị loại).
- **Câu 38 — A.** // là chia lấy phần nguyên (3), % là số dư (1), / luôn trả số thực (3.5).
- **Câu 39 — B.** split() tách theo khoảng trắng → \['machine', 'learning'\]; \[1\] lấy 'learning'; \[::-1\] đảo ngược chuỗi.
- **Câu 40 — D.** get trả giá trị nếu có khóa, ngược lại trả giá trị mặc định: 1 + 10 = 11. get không gây KeyError.
- **Câu 41 — B.** range(5) = 0..4; giữ số chẵn 0, 2, 4 rồi bình phương → \[0, 4, 16\]. Bẫy: quên 0 là số chẵn.
- **Câu 42 — D.** Giá trị mặc định lst=\[\] chỉ được tạo một lần khi định nghĩa hàm và dùng chung giữa các lần gọi.
- **Câu 43 — D.** axis=0 gộp các hàng lại, cho tổng từng cột: \[1+3, 2+4\] = \[4 6\]. axis=1 mới cho tổng từng hàng \[3 7\].
- **Câu 44 — C.** Broadcasting: (3,) được coi là (1, 3), cộng với (2, 1) → (2, 3).
- **Câu 45 — A.** @ là nhân ma trận: hàng 1 = \[1·1 + 2·3, 1·2 + 2·4\] = \[7, 10\]; hàng 2 = \[15, 22\]. A \* A mới là bình phương từng phần tử.
- **Câu 46 — B.** Tuple là bất biến; gán t\[0\] gây TypeError nên chạy vào nhánh except.
- **Câu 47 — A.** x = 10 trong hàm tạo biến cục bộ mới, không đổi biến x toàn cục.
- **Câu 48 — A.** So sánh chuỗi theo mã ký tự: chữ hoa (C = 67) đứng trước chữ thường (a = 97), nên 'Cherry' lên đầu.
- **Câu 49 — C.** list.sort() sắp xếp tại chỗ và trả về None. Muốn nhận list mới phải dùng sorted(nums).
- **Câu 50 — A.** pandas bỏ qua giá trị thiếu khi tính mean: (1 + 2 + 4)/3 ≈ 2.333. 1.75 là chia 4, coi giá trị thiếu là 0.
- **Câu 51 — D.** Số thực dấu phẩy động không biểu diễn chính xác 0,1 và 0,2; tổng là 0.30000000000000004. So sánh số thực nên dùng math.isclose.
- **Câu 52 — D.** \* 3 nhân bản tham chiếu tới cùng một list con, nên sửa một hàng thì cả ba hàng đổi. Cách đúng: \[\[0\] \* 2 for \_ in range(3)\].
- **Câu 53 — C.** i = 0 → 0 lần, i = 1 → 1 lần, i = 2 → 2 lần; tổng 3.
- **Câu 54 — D.** zip dừng ở chuỗi ngắn nhất (2 phần tử), không báo lỗi và không điền None.
- **Câu 55 — C.** x > 2 tạo mặt nạ boolean; x\[mask\] lấy \[3, 4\]; nhân 2 → \[6 8\].

### Phần D — ML/AI và logic

- **Câu 56 — B.** Học thuộc dữ liệu train nhưng không tổng quát hóa. Underfitting là khi cả train lẫn test đều thấp.
- **Câu 57 — D.** Sigmoid đưa mọi số thực về (0, 1). ReLU không giới hạn trên; tanh cho (−1, 1).
- **Câu 58 — C.** e⁰ = 1, e^(ln 2) = 2; chia tổng 3 → \[1/3, 2/3\].
- **Câu 59 — C.** Bước nhảy quá lớn vượt qua điểm cực tiểu và văng ra xa. Learning rate quá nhỏ thì loss giảm chậm chứ không tăng vọt.
- **Câu 60 — D.** Trọng số 100 × 10 = 1000, cộng 10 bias = 1010.
- **Câu 61 — B.** Mỗi bộ lọc có 3·3·3 = 27 trọng số + 1 bias = 28; nhân 16 bộ lọc = 448. 432 là quên bias; 144 là quên số kênh đầu vào.
- **Câu 62 — C.** Đúng hết 95% mẫu âm → accuracy 95%, nhưng không bắt được mẫu dương nào → recall 0%. Đây là lý do accuracy gây hiểu lầm khi dữ liệu mất cân bằng.
- **Câu 63 — C.** Chia 1.000 mẫu thành 5 phần, mỗi phần 200; mỗi vòng dùng 1 phần làm validation và 4 phần (800) để huấn luyện.
- **Câu 64 — D.** ReLU(−3) = max(0, −3) = 0; sigmoid(0) = 1/(1 + e⁰) = 0,5.
- **Câu 65 — B.** Mỗi token tính điểm với mọi token khác → ma trận n × n.
- **Câu 66 — A.** Hiệu liên tiếp là 4, 6, 8, 10, nên tiếp theo cộng 12 → 42. Hoặc: số thứ n là n(n + 1).
- **Câu 67 — D.** Các mô hình học sâu chạy được trên điện thoại có thể hoàn toàn nằm ngoài nhóm X, nên không suy ra được gì chắc chắn về X.
- **Câu 68 — D.** Mỗi máy làm 1 sản phẩm trong 5 phút. 100 máy làm song song 100 sản phẩm vẫn mất 5 phút.
- **Câu 69 — C.** Là rủi ro số 1 trong OWASP Top 10 cho ứng dụng LLM; có thể đến trực tiếp từ người dùng hoặc gián tiếp qua nội dung mô hình đọc.
- **Câu 70 — A.** Dữ liệu huấn luyện không đại diện cho mọi nhóm người dùng, nên mô hình kém trên nhóm thiếu dữ liệu.
