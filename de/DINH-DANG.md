# Định dạng file đề

Mỗi đề là một file `de/<id>.js`, gọi `DE_THI.push({...})` đúng một lần. Dùng `.js` thay vì `.json`
để `index.html` mở được trực tiếp từ ổ đĩa (file://) mà không cần chạy server.

```js
// <Tên đề>
DE_THI.push({
  "id": "2026-12-14-de-so-4",          // trùng tên file, không dấu
  "title": "Đề số 4 · 60 câu cực khó",
  "date": "2026-12-14",                // ngày tạo đề
  "minutes": 90,                       // thời gian làm bài
  "source": "https://claude.ai/artifact/...",  // nguồn gốc (tùy chọn)
  "sections": { "A": "Python core", "B": "NumPy" },
  "questions": [ ... ]
});
```

## Một câu hỏi

| Khóa | Bắt buộc | Ý nghĩa |
| --- | --- | --- |
| `s` | có | Mã phần, phải có trong `sections` |
| `t` | có | Đề bài (giữ nguyên chữ, được xuống dòng bằng `\n`) |
| `c` | có | Đoạn code kèm theo, hoặc `null` |
| `o` | có | Mảng 2–6 lựa chọn (trắc nghiệm), hoặc `null` (câu trả lời ngắn) |
| `a` | có | Trắc nghiệm: chỉ số đáp án đúng, đếm từ 0 (A = 0). Nhiều đáp án đúng: mảng chỉ số và thêm `"m": true`. Câu ngắn: chuỗi đáp án chuẩn |
| `k` | không | Câu ngắn: mảng các cách viết khác cũng được chấm đúng, ví dụ `["0.5", "1/2"]` |
| `e` | có | Lời giải; `""` nếu nguồn không có |

Câu ngắn được chấm bằng cách so sánh sau khi bỏ khoảng trắng, đổi chữ thường và đổi dấu phẩy thập phân thành dấu chấm.

Kiểm tra mọi đề: `node kiem-tra.js`
