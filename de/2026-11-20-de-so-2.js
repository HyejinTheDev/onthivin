// Đề thi mô phỏng số 2 – AI Thực chiến (SFIA L3–L4)
DE_THI.push({
 "id": "2026-11-20-de-so-2",
 "title": "Đề mô phỏng số 2 · SFIA L3–L4 · 48 câu",
 "date": "2026-11-20",
 "minutes": 90,
 "source": "https://claude.ai/artifact/HtTVwDZhf2u1U89Fjghrmq",
 "sections": {
  "M1": "Module 1: Nền tảng Toán học & Tư duy Định lượng",
  "M2": "Module 2: Kỹ thuật Lập trình & Xử lý Dữ liệu",
  "M3": "Module 3: Kiến thức AI & Tư duy Sản phẩm AI",
  "M4": "Module 4: Tư duy Logic, Đạo đức & Hành vi"
 },
 "questions": [
  {
   "s": "M1",
   "t": "Bạn tự viết hàm loss và gradient cho một lớp tùy biến trong PyTorch. Gradient check bằng sai phân hữu hạn (eps = 1e-7) trên tensor float32 cho sai số tương đối khoảng 1e-2 ở hầu hết tham số. Đồng nghiệp kết luận ngay: \"Đạo hàm giải tích bị sai\". Bước tiếp theo hợp lý nhất?",
   "c": null,
   "o": [
    "Đồng ý và viết lại toàn bộ công thức đạo hàm, vì sai số tương đối 1e-2 vượt xa ngưỡng chấp nhận 1e-7 thường dùng.",
    "Bỏ gradient check, chuyển sang dùng autograd, vì kiểm tra bằng sai phân hữu hạn vốn không đáng tin với mạng sâu.",
    "Chạy lại phép kiểm tra ở float64 với eps khoảng 1e-6 đến 1e-5, rồi mới kết luận đạo hàm đúng hay sai.",
    "Giảm eps xuống 1e-10 để phép xấp xỉ sát hơn với định nghĩa giới hạn của đạo hàm, rồi so sánh lại."
   ],
   "a": 2,
   "e": "Float32 chỉ có khoảng 7 chữ số có nghĩa; với eps = 1e-7, phép trừ f(x+eps) − f(x−eps) mất gần hết độ chính xác, nên sai số 1e-2 có thể đến từ phép kiểm tra chứ không phải từ đạo hàm. Kiểm tra ở float64 với eps vừa phải mới cho kết luận đáng tin.\n- A: Ngưỡng ~1e-7 chỉ áp dụng cho kiểm tra ở float64; kết luận vội khi bằng chứng chưa sạch.\n- B: Sai phân hữu hạn là công cụ chuẩn để kiểm tra gradient tự viết; autograd không kiểm tra được công thức bạn tự cài.\n- D: Giảm eps càng làm sai số làm tròn trầm trọng hơn; đây là đánh đổi giữa sai số cắt cụt và sai số làm tròn."
  },
  {
   "s": "M1",
   "t": "Hàm softmax tự cài cho mô hình phân loại 50.000 lớp thỉnh thoảng trả về NaN. Log cho thấy logit lớn nhất trong các batch lỗi vào khoảng 900.\n\nCách sửa đúng nhất?",
   "c": "def softmax(z):\n    e = np.exp(z)\n    return e / e.sum(axis=-1, keepdims=True)",
   "o": [
    "Trừ max(z) của từng hàng trước khi lấy exp; kết quả toán học không thay đổi mà không còn bị tràn số.",
    "Kẹp logit vào khoảng [−50, 50] trước khi lấy exp, vì logit lớn hơn mức đó không mang ý nghĩa xác suất.",
    "Chuyển phép tính sang float16 trên GPU để tận dụng phần cứng chuyên dụng cho hàm mũ và tăng tốc.",
    "Cộng 1e-9 vào mẫu số để tránh chia cho 0, vốn là nguyên nhân phổ biến nhất gây NaN trong softmax."
   ],
   "a": 0,
   "e": "exp(900) tràn thành inf, và inf/inf = NaN. Vì softmax(z − c) = softmax(z) với mọi hằng số c, trừ max(z) đưa số mũ lớn nhất về 0 mà không đổi kết quả.\n- B: Kẹp logit làm thay đổi xác suất thật khi các logit chênh nhau nhiều, trở thành một mô hình khác.\n- C: float16 tràn số ngay từ exp(~11), tệ hơn nhiều.\n- D: Mẫu số ở đây là inf chứ không phải 0; cộng 1e-9 không thay đổi gì."
  },
  {
   "s": "M1",
   "t": "Để tận dụng 8 GPU, team tăng batch size từ 256 lên 2.048 nhưng giữ nguyên learning rate 0,1 và số epoch. Thời gian mỗi epoch giảm 7 lần, nhưng accuracy cuối cùng thấp hơn 4 điểm %. Giải thích và điều chỉnh hợp lý nhất?",
   "c": null,
   "o": [
    "Batch lớn luôn khiến mô hình tổng quát hóa kém hơn; nên quay về batch 256 và chấp nhận thời gian huấn luyện dài.",
    "Gradient trên batch lớn nhiễu hơn; cần giảm learning rate xuống 0,0125 để bù cho phương sai tăng lên.",
    "Đồng bộ gradient giữa 8 GPU đã làm sai lệch giá trị; cần kiểm tra thư viện huấn luyện phân tán trước tiên.",
    "Số bước cập nhật mỗi epoch giảm 8 lần; tăng learning rate theo tỷ lệ batch, kèm giai đoạn warmup."
   ],
   "a": 3,
   "e": "Cùng số epoch nhưng batch gấp 8 thì số bước cập nhật chỉ còn 1/8, trong khi mỗi bước vẫn đi cùng độ dài. Quy tắc thực nghiệm phổ biến là tăng learning rate theo tỷ lệ batch, kèm warmup để tránh mất ổn định lúc đầu.\n- A: \"Luôn\" là khẳng định quá mức; batch lớn được dùng rộng rãi khi chỉnh learning rate phù hợp.\n- B: Ngược bản chất: trung bình trên nhiều mẫu hơn làm gradient ít nhiễu hơn, và giảm lr càng làm học chậm.\n- C: Không có dấu hiệu lỗi thư viện; hiện tượng được giải thích đầy đủ bằng số bước cập nhật."
  },
  {
   "s": "M1",
   "t": "Mô hình mới đạt accuracy 92,0% trên tập test 200 mẫu; mô hình đang chạy đạt 90,0% trên cùng tập đó. Sếp hỏi: \"Có đủ cơ sở nói mô hình mới tốt hơn không?\" Câu trả lời đúng chuyên môn nhất?",
   "c": null,
   "o": [
    "Có, vì chênh lệch 2 điểm % tương ứng 4 mẫu, và mọi chênh lệch dương đo trên cùng một tập test đều có ý nghĩa.",
    "Chưa: chênh lệch 4 mẫu rất có thể chỉ là nhiễu; cần kiểm định cặp (McNemar) hoặc dùng tập test lớn hơn.",
    "Không thể kết luận, vì hai mô hình phải được đánh giá trên hai tập test độc lập khác nhau mới công bằng.",
    "Có, nếu chạy thêm 5-fold cross-validation ngay trên tập test 200 mẫu này và lấy trung bình các fold."
   ],
   "a": 1,
   "e": "Chênh 4 mẫu trên 200 là quá nhỏ so với dao động ngẫu nhiên. Vì hai mô hình chạy trên cùng mẫu, kiểm định cặp (McNemar) chỉ xét các mẫu mà hai mô hình cho kết quả khác nhau, là cách so sánh đúng.\n- A: Chênh lệch dương không tự động có ý nghĩa thống kê.\n- C: Ngược lại, cùng một tập test giúp so sánh cặp chính xác hơn hai tập khác nhau.\n- D: Cross-validation chia dữ liệu để train/validate; chạy trên tập test với mô hình đã huấn luyện xong không tạo thêm thông tin."
  },
  {
   "s": "M1",
   "t": "Analyst đánh giá chiến dịch email trên 20 phân khúc khách hàng. Chỉ phân khúc \"nữ, 35–44 tuổi, Đà Nẵng\" có p = 0,03; 19 phân khúc còn lại không có ý nghĩa thống kê. Analyst đề xuất dồn ngân sách quý sau cho riêng phân khúc này. Đánh giá đúng nhất?",
   "c": null,
   "o": [
    "Rất có thể là dương tính giả: 20 phép kiểm định thì kỳ vọng ~1 lần p < 0,05 do ngẫu nhiên; cần hiệu chỉnh hoặc kiểm chứng lại.",
    "Hợp lý, vì p = 0,03 thấp hơn ngưỡng 0,05 đã thống nhất từ trước, và phân khúc được xác định rõ theo ba tiêu chí độc lập.",
    "Nên gộp cả 20 phân khúc để tính lại một p-value chung, rồi dùng kết quả chung đó để quyết định riêng cho Đà Nẵng.",
    "Hợp lý nếu phân khúc này có trên 1.000 người, vì khi đó p-value đã đủ ổn định để làm căn cứ ra quyết định ngân sách."
   ],
   "a": 0,
   "e": "Nếu chiến dịch không có tác dụng ở bất kỳ phân khúc nào, xác suất có ít nhất một p < 0,05 trong 20 phép kiểm định là 1 − 0,95²⁰ ≈ 64%. Cần hiệu chỉnh (Bonferroni, kiểm soát FDR) hoặc chạy lại thử nghiệm riêng cho phân khúc đó.\n- B: Phân khúc \"rõ ràng\" không liên quan; lỗi nằm ở việc chọn kết quả đẹp nhất sau khi xem dữ liệu.\n- C: p-value chung trả lời câu hỏi khác (hiệu quả tổng thể), không dùng để kết luận cho một phân khúc.\n- D: Cỡ mẫu không sửa được vấn đề đa kiểm định."
  },
  {
   "s": "M1",
   "t": "Bạn fine-tune bằng LoRA với rank r = 8 trên một ma trận trọng số 4.096 × 4.096 (W được đóng băng, học ΔW = BA). So với fine-tune toàn bộ ma trận đó, nhận định nào đúng?",
   "c": null,
   "o": [
    "Học 4.096 × 8 = 32.768 tham số (~0,2%), vì chỉ thêm một ma trận hạng thấp nên cập nhật bị giới hạn ở 8 hàng.",
    "Học 8 × 8 = 64 tham số, vì LoRA chỉ học một ma trận lõi nhỏ nên gần như không tốn bộ nhớ cho optimizer.",
    "Học 2 × 4.096 × 8 = 65.536 tham số (~0,4%), và cập nhật ΔW = BA chỉ biểu diễn được ma trận có hạng tối đa là 8.",
    "Học 4.096 × 4.096 / 8 ≈ 2,1 triệu tham số (12,5%), vì rank 8 nghĩa là ma trận gốc được nén lại 8 lần."
   ],
   "a": 2,
   "e": "ΔW = BA với B kích thước 4.096 × 8 và A kích thước 8 × 4.096, tổng 65.536 tham số, khoảng 0,39% của 16,8 triệu. Tích của hai ma trận này có hạng tối đa 8, đó là giới hạn về khả năng biểu diễn mà bạn đánh đổi lấy chi phí thấp.\n- A: Quên một trong hai ma trận; và hạng 8 không có nghĩa là chỉ đổi 8 hàng.\n- B: LoRA không học ma trận lõi 8 × 8.\n- D: Nhầm hạng với tỷ lệ nén; W gốc vẫn giữ nguyên, không bị nén."
  },
  {
   "s": "M1",
   "t": "Hệ thống phát hiện bất thường cho máy nén khí đo nhiệt độ và áp suất, hai đại lượng tương quan dương mạnh (ρ ≈ 0,9). Team cảnh báo theo khoảng cách Euclid đến điểm trung bình sau khi chuẩn hóa z-score. Điểm (+2σ, −2σ) không bị cảnh báo, còn điểm (+2,5σ, +2,5σ) lại bị cảnh báo. Đánh giá đúng nhất?",
   "c": null,
   "o": [
    "Hệ thống đúng, vì điểm thứ hai xa trung bình hơn theo Euclid nên về mặt thống kê nó bất thường hơn điểm thứ nhất.",
    "Euclid bỏ qua tương quan; theo khoảng cách Mahalanobis, điểm (+2σ, −2σ) mới là điểm bất thường rõ rệt.",
    "Nên dùng chuẩn hóa min–max thay z-score, vì z-score làm méo khoảng cách khi hai đại lượng khác đơn vị đo.",
    "Nên bỏ một trong hai biến vì chúng tương quan cao, rồi phát hiện bất thường bằng ngưỡng 3σ trên biến còn lại."
   ],
   "a": 1,
   "e": "Với ρ = 0,9, khoảng cách Mahalanobis của (+2, −2) là khoảng 8,9, còn của (+2,5, +2,5) chỉ khoảng 2,6. Điểm thứ nhất phá vỡ quan hệ vật lý (nhiệt tăng mà áp giảm), đúng là dấu hiệu hỏng hóc, còn điểm thứ hai chỉ là máy chạy tải cao.\n- A: Euclid coi mọi hướng như nhau, bỏ qua cấu trúc tương quan.\n- C: Min–max hay z-score đều chỉ đổi thang đo từng trục, không xử lý tương quan.\n- D: Bỏ một biến làm mất chính tín hiệu bất thường (sự lệch nhau giữa hai biến)."
  },
  {
   "s": "M1",
   "t": "Mô hình rủi ro có 8.000 đặc trưng, gồm nhiều nhóm biến tương quan cao (ví dụ 30 biến hành vi giao dịch theo từng tuần). Bên quản trị rủi ro cần mô hình thưa để giải thích được, nhưng Lasso (L1) chọn ra các biến khác hẳn nhau mỗi lần huấn luyện lại trên mẫu bootstrap. Lựa chọn hợp lý nhất?",
   "c": null,
   "o": [
    "Chuyển sang Ridge (L2) vì ổn định hơn với biến tương quan, và vẫn đưa hệ số của biến không quan trọng về đúng 0.",
    "Giữ Lasso nhưng tăng mạnh hệ số phạt để chỉ còn khoảng 10 biến, khi đó tập biến được chọn sẽ tự ổn định.",
    "Bỏ regularization và chọn biến theo p-value của hồi quy thông thường, vì cách này quen thuộc với bên rủi ro.",
    "Dùng Elastic Net: thành phần L2 chia đều trọng số trong nhóm biến tương quan, thành phần L1 giữ tính thưa."
   ],
   "a": 3,
   "e": "Với các biến tương quan cao, Lasso chọn gần như ngẫu nhiên một biến trong nhóm, nên không ổn định qua các mẫu bootstrap. Thành phần L2 của Elastic Net tạo \"hiệu ứng nhóm\": các biến tương quan được giữ hoặc loại cùng nhau.\n- A: Ridge không đưa hệ số về đúng 0, nên không tạo mô hình thưa.\n- B: Phạt mạnh hơn không sửa được việc chọn ngẫu nhiên giữa các biến tương quan.\n- C: Chọn biến theo p-value với 8.000 biến cũng bất ổn và còn vướng vấn đề đa kiểm định."
  },
  {
   "s": "M1",
   "t": "Để ước tính thời gian dùng mạng xã hội trung bình của người Việt, team lấy 2 triệu bản ghi từ người dùng ứng dụng của công ty (chủ yếu 18–30 tuổi, sống ở đô thị). Trưởng nhóm nói: \"Mẫu 2 triệu thì sai số gần như bằng 0\". Nhận định đúng nhất?",
   "c": null,
   "o": [
    "Đúng, vì sai số chuẩn tỷ lệ với 1/√n, nên với n = 2 triệu thì sai số của ước lượng trung bình là không đáng kể.",
    "Đúng, với điều kiện loại outlier trước khi tính, vì outlier là nguồn sai số chính khi cỡ mẫu đã đủ lớn.",
    "Sai: cỡ mẫu lớn chỉ giảm sai số ngẫu nhiên, còn thiên lệch do cách chọn mẫu thì vẫn giữ nguyên.",
    "Sai, vì muốn đại diện cho khoảng 100 triệu dân thì cần tối thiểu 10% dân số, tức 10 triệu bản ghi."
   ],
   "a": 2,
   "e": "Sai số tổng = thiên lệch + sai số ngẫu nhiên. Mẫu lớn đưa phần ngẫu nhiên về gần 0, nhưng người dùng ứng dụng trẻ và ở đô thị khác có hệ thống với dân số chung, nên phần thiên lệch vẫn nguyên.\n- A: 1/√n chỉ mô tả sai số ngẫu nhiên, giả định mẫu được chọn ngẫu nhiên từ dân số.\n- B: Loại outlier không sửa được việc cả mẫu không đại diện.\n- D: Độ chính xác phụ thuộc cỡ mẫu tuyệt đối và cách chọn mẫu, không phải tỷ lệ phần trăm dân số."
  },
  {
   "s": "M1",
   "t": "Mô hình dự báo doanh thu từng cửa hàng được cộng lại để lập tổng ngân sách nhập hàng của cả chuỗi. Doanh thu lệch phải mạnh nên team huấn luyện trên log(doanh thu) rồi lấy exp của dự đoán. Dự báo từng cửa hàng trông hợp lý, nhưng tổng dự báo luôn thấp hơn thực tế 8–12%. Nguyên nhân gốc?",
   "c": null,
   "o": [
    "exp của dự đoán trên thang log ước lượng trung vị, không phải trung bình; cần hiệu chỉnh hoặc dùng loss Poisson/Tweedie.",
    "Log-transform làm mô hình xem nhẹ các cửa hàng nhỏ; cần đặt trọng số mẫu theo nghịch đảo doanh thu để cân bằng.",
    "Mô hình underfit vì thiếu đặc trưng mùa vụ; bổ sung biến tháng và ngày lễ sẽ loại bỏ phần thiếu hụt có hệ thống.",
    "Sai số làm tròn khi lấy exp ở giá trị lớn tích lũy qua hàng trăm cửa hàng; chuyển sang float64 sẽ khắc phục."
   ],
   "a": 0,
   "e": "Nếu log(y) có trung bình μ và phương sai σ², thì exp(μ) là trung vị, còn trung bình của y lớn hơn (exp(μ + σ²/2) với phân phối log-chuẩn). Cộng các trung vị nên tổng bị hụt có hệ thống. Sửa bằng hiệu chỉnh (ví dụ smearing) hoặc loss trên thang gốc như Poisson/Tweedie.\n- B: Vấn đề là thiên lệch của phép biến đổi ngược, không phải trọng số mẫu.\n- C: Underfit không giải thích được việc luôn hụt cùng một chiều.\n- D: Sai số làm tròn của float32 quá nhỏ để gây hụt 8–12%."
  },
  {
   "s": "M1",
   "t": "Mô hình dự báo nhu cầu theo ngày đạt MAPE 6% khi đánh giá bằng `KFold(n_splits=5, shuffle=True)` trên dữ liệu 2023–2025, nhưng tháng đầu chạy thật MAPE lên 19%. Đặc trưng gồm lag 1–7 ngày và trung bình trượt 30 ngày. Nguyên nhân khả dĩ nhất?",
   "c": null,
   "o": [
    "Mô hình quá đơn giản; cần chuyển sang LSTM để nắm được các phụ thuộc dài hạn mà mô hình hiện tại bỏ sót.",
    "Số fold quá ít; tăng lên 10 fold sẽ cho ước lượng sai số ổn định và sát với kết quả thực tế hơn nhiều.",
    "Tháng chạy thật là tháng bất thường; nên tiếp tục theo dõi thêm vài tháng rồi mới đưa ra bất kỳ kết luận nào.",
    "KFold có xáo trộn cho phép mô hình học từ dữ liệu tương lai; cần đánh giá kiểu walk-forward theo thời gian."
   ],
   "a": 3,
   "e": "Xáo trộn rồi chia fold khiến mô hình được huấn luyện trên các ngày nằm sau ngày được dự đoán, và các cửa sổ lag/trung bình trượt chồng lên nhau giữa train và validation. Đánh giá walk-forward mô phỏng đúng điều kiện chạy thật.\n- A: Đổi kiến trúc không sửa được cách đánh giá sai; LSTM cũng sẽ cho số đẹp giả tạo.\n- B: Thêm fold vẫn xáo trộn, vẫn rò rỉ.\n- C: Chênh 6% và 19% quá lớn để đổ cho một tháng bất thường khi có nguyên nhân kiểm chứng được."
  },
  {
   "s": "M1",
   "t": "Mô hình đã hiệu chỉnh tốt dự đoán xác suất p một khoản vay sẽ quá hạn. Bỏ sót một khoản quá hạn làm công ty mất trung bình 5.000.000 đ; từ chối nhầm một khách tốt làm mất 200.000 đ lợi nhuận. Nên từ chối khi p vượt ngưỡng nào?",
   "c": null,
   "o": [
    "0,5, vì đây là ngưỡng mặc định cân bằng giữa hai loại sai và được dùng trong hầu hết các thư viện.",
    "Khoảng 0,04, tức 200.000 / (200.000 + 5.000.000), điểm mà chi phí kỳ vọng của hai lựa chọn bằng nhau.",
    "Khoảng 0,96, vì chi phí bỏ sót lớn gấp 25 lần nên mô hình phải rất chắc chắn rồi mới được ra quyết định.",
    "Ngưỡng cho F1 cao nhất trên tập validation, vì F1 đã cân bằng sẵn precision và recall cho bài toán này."
   ],
   "a": 1,
   "e": "Từ chối khi chi phí kỳ vọng của việc duyệt lớn hơn của việc từ chối: p × 5.000.000 > (1 − p) × 200.000, tức p > 200.000 / 5.200.000 ≈ 0,038. Điều này chỉ đúng khi xác suất đã được hiệu chỉnh, đúng như đề bài cho.\n- A: 0,5 chỉ tối ưu khi hai loại sai có chi phí bằng nhau.\n- C: Đảo ngược logic: chi phí bỏ sót cao thì phải từ chối ở ngưỡng thấp hơn.\n- D: F1 coi precision và recall quan trọng ngang nhau, bỏ qua tỷ lệ chi phí 25:1 thực tế."
  },
  {
   "s": "M2",
   "t": "API chạy 6 instance sau load balancer. Mỗi instance tự đếm request trong bộ nhớ để giới hạn 100 request/phút cho mỗi khách hàng. Thực tế một khách hàng vẫn gửi được khoảng 550 request/phút mà không bị chặn. Nguyên nhân và cách sửa đúng nhất?",
   "c": null,
   "o": [
    "Mỗi instance chỉ thấy một phần traffic; cần bộ đếm dùng chung, ví dụ token bucket trên Redis với thao tác nguyên tử.",
    "Load balancer phân phối không đều; chuyển sang round-robin để mỗi instance nhận đúng 1/6 traffic là sẽ chặn chính xác ngay.",
    "Cửa sổ cố định 1 phút cho phép dồn request ở biên cửa sổ; đổi sang sliding window trên từng instance là đủ để khắc phục.",
    "Bật sticky session theo IP để mọi request của khách luôn vào một instance, và giữ nguyên bộ đếm trong RAM."
   ],
   "a": 0,
   "e": "Với 6 instance, mỗi instance chỉ đếm ~1/6 traffic nên giới hạn thực tế thành ~600 request/phút, khớp với con số 550 quan sát được. Bộ đếm dùng chung với thao tác nguyên tử (ví dụ script Lua trên Redis) cho một giới hạn duy nhất.\n- B: Round-robin chia đều traffic, nhưng mỗi instance vẫn cho phép 100, tổng vẫn 600.\n- C: Sliding window chỉ làm mượt biên cửa sổ; vấn đề 6 bộ đếm độc lập vẫn còn.\n- D: Sticky session theo IP vỡ khi instance khởi động lại hay scale, và khách đổi IP là vượt giới hạn."
  },
  {
   "s": "M2",
   "t": "Cần tìm 100 sản phẩm được xem nhiều nhất từ log 300 triệu lượt xem mỗi ngày, gồm khoảng 5 triệu sản phẩm khác nhau, chạy trên một máy 16 GB RAM. Cách tiếp cận hiệu quả nhất?",
   "c": null,
   "o": [
    "Nạp toàn bộ 300 triệu bản ghi vào một DataFrame, sắp xếp theo product_id rồi đếm số dòng của từng nhóm.",
    "Với mỗi lượt xem, chèn sản phẩm vào một danh sách luôn được sắp xếp theo số lượt xem để có sẵn top 100.",
    "Duyệt log 100 lần; mỗi lần đếm lại và lấy ra sản phẩm có lượt xem lớn nhất trong số chưa được chọn.",
    "Đếm bằng hash map (5 triệu khóa, vừa RAM), rồi dùng min-heap kích thước 100 để lấy top-K với O(N log K)."
   ],
   "a": 3,
   "e": "Hash map 5 triệu khóa chỉ tốn vài trăm MB và đếm trong một lượt đọc O(N). Min-heap kích thước 100 lấy top-K trên 5 triệu khóa với chi phí O(M log K), rẻ hơn nhiều so với sắp xếp toàn bộ.\n- A: 300 triệu dòng trong DataFrame dễ vượt 16 GB, và sắp xếp O(N log N) là thừa.\n- B: Chèn vào danh sách sắp xếp tốn O(M) mỗi lần, tổng cộng cực chậm.\n- C: Duyệt 100 lần qua 300 triệu dòng là 30 tỷ thao tác."
  },
  {
   "s": "M2",
   "t": "Bảng `orders` có 80 triệu dòng, đã có index riêng trên `status` (5 giá trị) và index riêng trên `created_at`. Truy vấn sau mất khoảng 4 giây và chạy hàng nghìn lần mỗi giờ:\n\nCải tiến hợp lý nhất?",
   "c": "SELECT * FROM orders\nWHERE status = 'pending' AND created_at >= now() - interval '1 day'\nORDER BY created_at DESC\nLIMIT 50;",
   "o": [
    "Tạo thêm index riêng cho các cột còn lại để optimizer có nhiều lựa chọn kết hợp hơn khi lập kế hoạch.",
    "Tạo index ghép (status, created_at) để lọc theo status và đọc sẵn theo thứ tự thời gian trên index.",
    "Đổi cột status sang kiểu ENUM để giảm kích thước, vì so sánh chuỗi là nguyên nhân chính gây chậm.",
    "Bỏ ORDER BY và sắp xếp ở tầng ứng dụng, vì sắp xếp trong cơ sở dữ liệu luôn tốn kém hơn trong RAM."
   ],
   "a": 1,
   "e": "Index (status, created_at) cho phép nhảy thẳng đến vùng status = 'pending' và đọc ngược theo thời gian, dừng sau 50 dòng, không cần sắp xếp. Hai index riêng lẻ buộc database chọn một rồi lọc và sắp xếp lượng lớn dòng.\n- A: Thêm index riêng lẻ không giúp gì cho truy vấn này, lại làm chậm thao tác ghi.\n- C: Kích thước cột không phải nút thắt; vấn đề là đường truy cập dữ liệu.\n- D: Sắp xếp ở ứng dụng buộc kéo mọi dòng pending về thay vì 50 dòng, và vẫn phải sắp xếp."
  },
  {
   "s": "M2",
   "t": "Trang báo cáo đơn hàng mất 2,5 giây; log ghi nhận 101 truy vấn SQL cho mỗi lần tải trang:\n\nNguyên nhân và cách sửa đúng nhất?",
   "c": "orders = Order.objects.filter(date=today)[:100]\nfor o in orders:\n    print(o.customer.name, o.customer.tier)",
   "o": [
    "Truy vấn con quá chậm; thêm cache Redis cho từng đối tượng customer với TTL 5 phút để giảm độ trễ mỗi lần.",
    "Connection pool quá nhỏ; tăng kích thước pool để 100 truy vấn con được thực thi song song thay vì tuần tự.",
    "Lỗi N+1 truy vấn; dùng `select_related(\"customer\")` để lấy kèm customer bằng một phép JOIN.",
    "ORM luôn sinh truy vấn kém hiệu quả; nên viết lại toàn bộ tầng truy cập dữ liệu bằng SQL thuần."
   ],
   "a": 2,
   "e": "1 truy vấn lấy 100 đơn hàng, cộng 100 truy vấn lấy customer khi truy cập `o.customer`, đúng 101. `select_related` sinh một JOIN lấy tất cả trong 1 truy vấn.\n- A: Cache chỉ làm mỗi truy vấn nhanh hơn chút, vẫn còn 101 lượt gọi mạng, lại thêm bài toán nhất quán cache.\n- B: Vòng lặp Python chạy tuần tự; pool lớn hơn không làm nó song song.\n- D: ORM có sẵn công cụ xử lý đúng lỗi này; viết lại toàn bộ là không tương xứng."
  },
  {
   "s": "M2",
   "t": "Cổng thanh toán gửi webhook \"thanh toán thành công\" và tự gửi lại nếu không nhận HTTP 200 trong 5 giây. Handler hiện tại cộng tiền vào ví, rồi gửi email xác nhận (mất ~6 giây), rồi mới trả 200. Một số khách được cộng tiền hai lần. Cách sửa đúng nhất?",
   "c": null,
   "o": [
    "Đề nghị cổng thanh toán tăng timeout lên 30 giây để họ không gửi lại khi hệ thống đang xử lý chậm.",
    "Bỏ qua webhook có cùng số tiền và cùng khách hàng trong vòng 1 phút, coi đó là bản gửi trùng lặp.",
    "Bọc toàn bộ handler bằng khóa phân tán để hai webhook không bao giờ được xử lý cùng một lúc.",
    "Xử lý idempotent theo event_id (ràng buộc unique), trả 200 sớm và đưa việc gửi email vào hàng đợi."
   ],
   "a": 3,
   "e": "Webhook theo mô hình \"ít nhất một lần\" luôn có thể đến nhiều lần, nên handler phải idempotent: ghi event_id vào bảng có ràng buộc unique trong cùng giao dịch cộng tiền. Trả 200 sớm và đưa email ra hàng đợi loại bỏ nguyên nhân gửi lại.\n- A: Không kiểm soát được phía nhà cung cấp, và gửi lại vẫn xảy ra vì lỗi mạng.\n- B: Hai giao dịch thật cùng số tiền trong 1 phút sẽ bị bỏ nhầm; quy tắc đoán mò không thay được khóa định danh.\n- C: Khóa chỉ chặn xử lý đồng thời; bản gửi lại đến sau vẫn cộng tiền lần hai."
  },
  {
   "s": "M2",
   "t": "Sau khi tăng từ 1 lên 4 instance để chịu tải mùa sale, người dùng phàn nàn bị đăng xuất ngẫu nhiên giữa chừng thanh toán. Ứng dụng lưu session trong bộ nhớ của từng process. Cách xử lý phù hợp nhất?",
   "c": null,
   "o": [
    "Đưa session ra kho lưu trữ dùng chung (ví dụ Redis) hoặc chuyển sang token không trạng thái.",
    "Tăng thời hạn session từ 30 phút lên 24 giờ để giảm tần suất người dùng bị yêu cầu đăng nhập lại.",
    "Quay về 1 instance cấu hình lớn hơn, vì ứng dụng có trạng thái thì không nên chạy nhiều instance.",
    "Cho mỗi instance gửi bản sao session của mình sang 3 instance còn lại sau mỗi request để đồng bộ."
   ],
   "a": 0,
   "e": "Session nằm trong RAM của instance A thì request đi vào instance B không nhận ra người dùng. Đưa trạng thái ra kho chung hoặc dùng token ký số giúp mọi instance xử lý được mọi request, điều kiện để scale ngang.\n- B: Thời hạn dài không giúp instance B đọc được session của instance A.\n- C: Quay về một instance bỏ khả năng scale và tạo điểm lỗi duy nhất ngay mùa sale.\n- D: Đồng bộ toàn phần giữa các instance tốn băng thông theo bình phương số instance và dễ xung đột."
  },
  {
   "s": "M2",
   "t": "Bạn review một change và đề nghị thay bộ cache LRU tự viết bằng thư viện chuẩn. Tác giả phản hồi kèm benchmark: với mẫu truy cập của hệ thống, thư viện chậm hơn 3 lần; code tự viết có test đầy đủ, kể cả test đa luồng. Theo hướng dẫn code review của Google, bạn nên làm gì?",
   "c": null,
   "o": [
    "Giữ nguyên yêu cầu, vì dùng thư viện chuẩn luôn tốt hơn tự viết và reviewer có trách nhiệm bảo vệ tính nhất quán.",
    "Chuyển quyết định cho người có chức vụ cao nhất trong team để tránh mâu thuẫn kéo dài giữa hai người.",
    "Xem xét lập luận; nếu dữ liệu thuyết phục thì chấp nhận cách của tác giả, có thể đề nghị ghi lý do vào code.",
    "Approve cho xong, rồi tự mở một change khác thay bằng thư viện sau khi merge để tránh tranh luận công khai."
   ],
   "a": 2,
   "e": "Hướng dẫn của Google nói khi tác giả không đồng ý, reviewer nên cân nhắc xem tác giả có đúng không, vì họ thường hiểu code sát hơn. Dữ kiện kỹ thuật như benchmark có trọng lượng hơn quan điểm; ghi lý do vào code giúp người sau không \"sửa\" lại.\n- A: \"Luôn tốt hơn\" là quy tắc cứng nhắc, bỏ qua bằng chứng cụ thể.\n- B: Escalation là bước cuối khi không đạt được đồng thuận, không phải phản xạ đầu tiên.\n- D: Approve rồi âm thầm làm ngược lại là thiếu minh bạch và phá niềm tin trong team."
  },
  {
   "s": "M2",
   "t": "Bạn đang tập trung viết một tính năng phức tạp. Change của đồng nghiệp gửi bạn review đã chờ 2 ngày và đang chặn công việc của họ. Theo hướng dẫn code review của Google, cách xử lý phù hợp nhất?",
   "c": null,
   "o": [
    "Làm xong hẳn tính năng của mình rồi mới review, dù mất thêm vài ngày, vì ngắt quãng khi đang tập trung rất tốn kém.",
    "Phản hồi ở điểm dừng tự nhiên gần nhất; nếu chưa review sâu được thì báo lại và gửi trước nhận xét sơ bộ.",
    "Approve ngay mà không đọc kỹ để không chặn đồng nghiệp, vì CI đã kiểm tra phần lớn các lỗi tiềm ẩn rồi.",
    "Im lặng để đồng nghiệp tự hiểu và tìm reviewer khác, vì reviewer không có nghĩa vụ phản hồi trong hạn nào."
   ],
   "a": 1,
   "e": "Google khuyến nghị phản hồi chậm nhất trong một ngày làm việc, nhưng không cần cắt ngang lúc đang tập trung: đợi điểm dừng tự nhiên. Nếu chưa review kỹ được, phản hồi nhanh một phần vẫn tốt hơn im lặng.\n- A: Chờ thêm vài ngày làm cả team chậm lại và khiến tác giả gộp các change lớn hơn.\n- C: Approve không đọc là bỏ vai trò reviewer; CI không bắt được lỗi thiết kế.\n- D: Im lặng trái với kỳ vọng phản hồi nhanh và gây ứ đọng không ai biết."
  },
  {
   "s": "M2",
   "t": "Một file 1.200 dòng chứa khoảng 250 dòng code cũ bị comment lại \"để phòng khi cần\", cùng nhiều comment kiểu `// tăng i lên 1`. Theo nguyên tắc Clean Code, nên xử lý thế nào?",
   "c": null,
   "o": [
    "Giữ code bị comment nhưng ghi thêm ngày và tên người comment, để biết khi nào có thể xóa an toàn.",
    "Chuyển code bị comment sang một file legacy riêng trong repo, để file chính gọn mà không mất gì.",
    "Viết thêm comment cho mọi dòng code còn lại cho đồng bộ, giúp người mới hiểu nhanh từng bước.",
    "Xóa code bị comment và các comment thừa; lịch sử Git đã lưu lại đầy đủ nếu sau này cần đến."
   ],
   "a": 3,
   "e": "clean-code-javascript khuyên xóa code bị comment vì Git đã lưu lịch sử, và chỉ comment những logic nghiệp vụ phức tạp; comment lặp lại điều code đã nói chỉ là nhiễu và dễ lỗi thời.\n- A: Ghi ngày tháng vào comment là việc Git đã làm sẵn (git blame/log).\n- B: Chuyển sang file legacy chỉ dời rác sang chỗ khác, vẫn phải bảo trì.\n- C: Comment mọi dòng làm ngược nguyên tắc: code nên tự giải thích qua tên gọi rõ ràng."
  },
  {
   "s": "M2",
   "t": "Bug xuất hiện vì lập trình viên truyền nhầm vị trí tham số khi gọi hàm:\n\nTheo clean-code-javascript, cải tiến tốt nhất là gì?",
   "c": "function createMenu(title, body, buttonText, cancellable, width, height, theme) { ... }\ncreateMenu(\"Foo\", \"Bar\", \"OK\", true, 300, null, \"dark\");",
   "o": [
    "Thêm comment ở mỗi lời gọi ghi rõ thứ tự tham số để người viết không truyền nhầm vị trí nữa.",
    "Gom tham số thành một object cấu hình và dùng destructuring, để lời gọi ghi rõ tên từng giá trị.",
    "Tách thành 7 hàm setter và yêu cầu gọi tuần tự đúng thứ tự trước khi hiển thị menu ra màn hình.",
    "Sắp xếp lại tham số theo bảng chữ cái để lập trình viên dễ nhớ thứ tự hơn mỗi khi gọi hàm."
   ],
   "a": 1,
   "e": "clean-code-javascript khuyên hàm nên có tối đa hai tham số; khi nhiều hơn, gom vào một object và destructuring. Lời gọi `createMenu({ title: \"Foo\", width: 300 })` tự mô tả, không còn phụ thuộc vị trí.\n- A: Comment phải cập nhật ở mọi nơi gọi và không được kiểm tra; vẫn dễ sai.\n- C: Setter tuần tự tạo trạng thái trung gian không hợp lệ và dễ quên một bước.\n- D: Thứ tự bảng chữ cái không liên quan đến ý nghĩa, vẫn phải nhớ vị trí."
  },
  {
   "s": "M2",
   "t": "Unit test của `OrderService` gọi API thật của đơn vị vận chuyển. CI thỉnh thoảng fail khi API chậm hoặc bảo trì, và mỗi lần chạy test tốn phí gọi API. Chiến lược kiểm thử hợp lý nhất?",
   "c": null,
   "o": [
    "Unit test dùng mock/stub cho client vận chuyển; kiểm tra tích hợp thật bằng contract test hoặc bộ test riêng.",
    "Thêm retry 5 lần có backoff cho các test gọi API thật để giảm tỷ lệ fail ngẫu nhiên và giữ CI luôn xanh ổn định.",
    "Xóa các test liên quan đến vận chuyển, vì phần đó thuộc trách nhiệm của bên cung cấp API chứ không phải của team.",
    "Chỉ chạy CI vào ban đêm khi API bên thứ ba ít tải, để các test gọi API thật ổn định hơn."
   ],
   "a": 0,
   "e": "Unit test phải nhanh và tất định, nên thay API bên ngoài bằng mock/stub. Việc tích hợp thật vẫn cần kiểm tra, nhưng bằng contract test hoặc bộ test riêng không chặn mọi lần merge.\n- B: Retry che giấu vấn đề và còn tăng thời gian, tăng chi phí gọi API.\n- C: Logic gọi và xử lý phản hồi vận chuyển nằm trong code của team, team phải chịu trách nhiệm kiểm thử.\n- D: CI ban đêm làm mất phản hồi trước khi merge, mà vẫn phụ thuộc bên thứ ba."
  },
  {
   "s": "M2",
   "t": "Bạn vừa refactor vòng lặp huấn luyện của một mô hình mất 6 giờ để train đầy đủ. Bạn muốn phát hiện sớm lỗi logic (sai nhãn, quên `zero_grad`, sai hàm loss…) trước khi chạy job lớn. Cách kiểm tra nhanh và hiệu quả nhất?",
   "c": null,
   "o": [
    "Chạy luôn đủ 6 giờ, vì chỉ kết quả cuối cùng mới phản ánh được việc refactor có đúng hay không.",
    "Chạy linter và type checker; nếu không có cảnh báo nào thì vòng lặp huấn luyện chắc chắn đúng.",
    "Cho mô hình học thuộc một batch nhỏ vài chục mẫu: loss phải giảm về gần 0, nếu không thì có lỗi.",
    "So sánh số tham số của mô hình trước và sau refactor; nếu bằng nhau thì logic huấn luyện không đổi."
   ],
   "a": 2,
   "e": "Một mô hình đúng phải học thuộc được vài chục mẫu trong vài phút. Nếu loss không về gần 0, gần như chắc chắn có lỗi trong dữ liệu, loss, gradient hay optimizer; đây là bước kiểm tra rẻ tiền trước job 6 giờ.\n- A: Lãng phí 6 giờ tài nguyên mới phát hiện lỗi có thể bắt trong vài phút.\n- B: Linter và type checker không phát hiện lỗi logic như quên `zero_grad` hay sai nhãn.\n- D: Số tham số không đổi không nói gì về việc vòng lặp huấn luyện có đúng hay không."
  },
  {
   "s": "M3",
   "t": "Team ước tính chi phí chatbot tiếng Việt bằng cách đếm số từ rồi nhân hệ số 1,3 token/từ, con số thường thấy với tiếng Anh. Sau tháng đầu, hóa đơn cao gấp khoảng 2,5 lần dự toán và một số hội thoại dài bị cắt mất ngữ cảnh. Nguyên nhân gốc và hành động đúng?",
   "c": null,
   "o": [
    "Nhà cung cấp tính phí cả token hệ thống ẩn; cần thương lượng lại ngay hợp đồng để loại toàn bộ phần này khỏi hóa đơn hàng tháng.",
    "Tokenizer tách tiếng Việt có dấu thành nhiều token hơn tiếng Anh; cần đo bằng chính tokenizer của mô hình trên dữ liệu thật.",
    "Người dùng Việt hỏi dài hơn người dùng Anh; nên giới hạn mỗi tin nhắn tối đa 50 từ để đưa chi phí về dự toán.",
    "Mô hình trả lời quá dài; đặt max_tokens thấp sẽ đưa chi phí về đúng dự toán mà không ảnh hưởng chất lượng."
   ],
   "a": 1,
   "e": "Tokenizer của các LLM phần lớn được tối ưu cho tiếng Anh; tiếng Việt có dấu thường bị tách thành nhiều token hơn cho mỗi từ, làm tăng cả chi phí lẫn lượng context bị chiếm. Cách đúng là đo trực tiếp bằng tokenizer của mô hình trên mẫu hội thoại thật, và so sánh các mô hình theo tiêu chí này.\n- A: Không có bằng chứng về phí ẩn; hiện tượng giải thích được bằng cách đếm token.\n- C: Giới hạn 50 từ làm hỏng trải nghiệm mà không sửa sai lầm trong cách ước tính.\n- D: max_tokens thấp cắt ngang câu trả lời; câu chữ \"không ảnh hưởng chất lượng\" là sai."
  },
  {
   "s": "M3",
   "t": "Một LLM 8B (fp16, ~16 GB trọng số) phục vụ trên GPU 40 GB. Với 4 người dùng đồng thời hệ thống chạy ổn, nhưng khi 32 người dùng đồng thời gửi hội thoại dài khoảng 8.000 token thì bị lỗi hết bộ nhớ (OOM). Nguyên nhân chính và hướng xử lý?",
   "c": null,
   "o": [
    "Trọng số mô hình được nạp thêm một bản riêng cho mỗi người dùng đồng thời, nên bộ nhớ tăng tuyến tính theo số người dùng.",
    "Activation cho lan truyền ngược tăng theo số request, vì mỗi request phục vụ đều phải tính và giữ gradient trong bộ nhớ.",
    "KV cache tăng theo số request × độ dài ngữ cảnh; dùng PagedAttention, lượng tử hóa KV hoặc giới hạn đồng thời.",
    "Tokenizer chiếm bộ nhớ GPU tỷ lệ với kích thước từ vựng nhân số người dùng, nên vượt quá dung lượng còn trống trên GPU."
   ],
   "a": 2,
   "e": "Trọng số được chia sẻ giữa mọi request, nhưng mỗi request cần KV cache riêng, tỷ lệ với số lớp × độ dài ngữ cảnh. 32 request × 8.000 token dễ dàng cần hàng chục GB. PagedAttention (vLLM) giảm lãng phí, lượng tử hóa KV giảm kích thước, và giới hạn đồng thời giữ hệ thống ổn định.\n- A: Server phục vụ nạp trọng số một lần và dùng chung, không nhân bản theo người dùng.\n- B: Suy luận không tính gradient; lan truyền ngược chỉ có khi huấn luyện.\n- D: Tokenizer chạy trên CPU và nhỏ, không tỷ lệ với số người dùng."
  },
  {
   "s": "M3",
   "t": "Team nâng cấp embedding model của hệ thống RAG lên phiên bản mới có điểm benchmark cao hơn, nhưng để tiết kiệm chi phí chỉ thay model ở phía mã hóa câu hỏi. Ngay sau đó, chất lượng truy xuất sụt giảm nghiêm trọng. Nguyên nhân?",
   "c": null,
   "o": [
    "Vector câu hỏi và tài liệu giờ thuộc hai không gian embedding khác nhau; phải mã hóa lại toàn bộ kho tài liệu.",
    "Model mới có số chiều lớn hơn nên cần tăng top-k từ 5 lên 20 để bù cho độ thưa của không gian vector.",
    "Benchmark công khai không phản ánh dữ liệu tiếng Việt; nên quay về model cũ và từ bỏ ý định nâng cấp.",
    "Chỉ cần xây lại cấu trúc đồ thị của chỉ mục vector (HNSW) mà không mã hóa lại tài liệu là hết lỗi."
   ],
   "a": 0,
   "e": "Mỗi embedding model tạo ra một không gian vector riêng; khoảng cách giữa vector của hai model khác nhau không có ý nghĩa, ngay cả khi cùng số chiều. Đổi model là phải mã hóa lại toàn bộ kho, nên cần tính chi phí này vào kế hoạch nâng cấp.\n- B: Tăng top-k chỉ lấy thêm nhiều kết quả vô nghĩa hơn.\n- C: Kết luận sai nguyên nhân; model mới có thể tốt hơn thật nếu dùng đúng cách.\n- D: Xây lại index trên các vector cũ vẫn so sánh vector cũ với câu hỏi mã hóa bằng model mới."
  },
  {
   "s": "M3",
   "t": "API phân loại ảnh viết bằng PyTorch trả về kết quả khác nhau cho cùng một ảnh khi gọi nhiều lần, và accuracy online thấp hơn lúc đánh giá trong notebook. Code phục vụ:\n\nNguyên nhân khả dĩ nhất?",
   "c": "model = torch.load(\"model.pt\")\ndef predict(x):\n    return model(x).argmax(-1)",
   "o": [
    "GPU tính toán không tất định; đặt `torch.backends.cudnn.deterministic = True` là kết quả sẽ ổn định.",
    "Ảnh được nén JPEG khác nhau mỗi lần tải lên; cần chuẩn hóa định dạng ảnh ở phía client trước khi gửi lên server.",
    "Optimizer vẫn cập nhật trọng số sau mỗi lần dự đoán; cần đóng băng toàn bộ tham số bằng `requires_grad = False`.",
    "Thiếu `model.eval()`: dropout vẫn bật và BatchNorm dùng thống kê theo batch; nên bọc thêm `torch.no_grad()`."
   ],
   "a": 3,
   "e": "Mô hình mặc định ở chế độ train: dropout tắt ngẫu nhiên nơ-ron nên kết quả thay đổi mỗi lần gọi, còn BatchNorm dùng thống kê của batch hiện tại (batch 1 ảnh thì rất sai). `model.eval()` sửa cả hai; `torch.no_grad()` tiết kiệm bộ nhớ.\n- A: Bất định của cuDNN chỉ gây sai khác rất nhỏ, không đổi nhãn dự đoán hay làm giảm accuracy.\n- B: Không giải thích được việc cùng một tensor đầu vào cho kết quả khác nhau.\n- C: Code không gọi optimizer; trọng số không tự cập nhật khi chỉ chạy forward."
  },
  {
   "s": "M3",
   "t": "Mô hình phân loại ticket CSKH dừng ở F1 = 0,81 dù đã thử 5 kiến trúc và tuning kỹ. Xem ngẫu nhiên 200 lỗi sai, team thấy khoảng 30% do nhãn gốc sai hoặc do hướng dẫn gán nhãn mơ hồ giữa hai lớp \"Đổi trả\" và \"Hoàn tiền\". Bước đi hiệu quả nhất?",
   "c": null,
   "o": [
    "Thử các kiến trúc lớn hơn như fine-tune LLM, vì mô hình đủ mạnh sẽ tự học vượt qua được phần nhiễu trong nhãn.",
    "Gán nhãn thêm gấp đôi dữ liệu theo đúng hướng dẫn hiện tại, vì khi dữ liệu đủ nhiều thì phần nhiễu nhãn sẽ tự triệt tiêu lẫn nhau.",
    "Làm rõ hướng dẫn cho hai lớp dễ nhầm, rà soát và sửa các nhãn sai (có thể dùng công cụ phát hiện nhãn nhiễu), rồi train lại.",
    "Gộp \"Đổi trả\" và \"Hoàn tiền\" thành một lớp để F1 tăng, rồi báo cáo con số mới cho bên nghiệp vụ."
   ],
   "a": 2,
   "e": "Khi 5 kiến trúc khác nhau cùng dừng ở một mức và 30% lỗi do nhãn, nút thắt là dữ liệu. Sửa hướng dẫn gán nhãn xử lý nguyên nhân; sửa nhãn sai xử lý hậu quả. Nhãn tập test sai còn làm chính con số F1 không đáng tin.\n- A: Mô hình mạnh cũng học theo nhãn sai; và tập test nhiễu vẫn giới hạn F1 đo được.\n- B: Nhiễu có hệ thống do hướng dẫn mơ hồ không tự triệt tiêu; gán thêm theo hướng dẫn cũ sẽ nhân đôi lỗi.\n- D: Gộp lớp làm đẹp con số nhưng có thể phá nhu cầu nghiệp vụ (hai quy trình xử lý khác nhau); phải thống nhất với nghiệp vụ trước."
  },
  {
   "s": "M3",
   "t": "Doanh nghiệp yêu cầu chạy LLM on-premise trên một GPU 24 GB. Mô hình 13B ở fp16 cần khoảng 26 GB chỉ riêng cho trọng số. Phương án hợp lý nhất?",
   "c": null,
   "o": [
    "Mua ngay GPU 80 GB, vì lượng tử hóa luôn làm mô hình mất phần lớn năng lực ngôn ngữ và không dùng được.",
    "Lượng tử hóa 4-bit (~7–8 GB) rồi đánh giá trên bộ test nghiệp vụ trước khi chọn phương án.",
    "Cắt bỏ một nửa số lớp transformer để mô hình còn khoảng 13 GB mà không cần huấn luyện lại gì thêm.",
    "Chạy trên CPU với 64 GB RAM, vì tốc độ suy luận trên CPU tương đương GPU với mô hình cỡ 13B."
   ],
   "a": 1,
   "e": "4-bit giảm kích thước trọng số xuống khoảng 1/4, thường chỉ mất một phần nhỏ chất lượng, nhưng mức mất mát phụ thuộc tác vụ. Vì vậy phải đánh giá trên bộ test nghiệp vụ chứ không tin vào benchmark chung. Còn cần chừa bộ nhớ cho KV cache (câu 26).\n- A: \"Luôn mất phần lớn năng lực\" là sai; quyết định mua phần cứng nên dựa trên đo đạc.\n- C: Cắt lớp mà không huấn luyện lại thường phá hỏng mô hình nghiêm trọng.\n- D: CPU chậm hơn GPU nhiều lần với mô hình cỡ này."
  },
  {
   "s": "M3",
   "t": "Mỗi request tới trợ lý pháp lý gồm system prompt cố định 8.000 token (quy định và ví dụ mẫu) cộng câu hỏi khoảng 200 token. Chi phí và thời gian đến token đầu tiên (TTFT) đều cao. Cải tiến hợp lý nhất?",
   "c": null,
   "o": [
    "Rút system prompt còn 500 token bằng cách bỏ hết ví dụ và quy định, vì mô hình đã đủ thông minh để tự suy luận ra.",
    "Đặt system prompt ở cuối, sau câu hỏi, để mô hình chú ý vào câu hỏi trước và nhờ đó trả lời nhanh hơn hẳn.",
    "Fine-tune ngay để bỏ hẳn system prompt, bất kể khối lượng dữ liệu hiện có và tần suất quy định thay đổi.",
    "Đặt phần cố định ở đầu prompt và bật prompt caching, để tái sử dụng phần tiền tố đã xử lý giữa các request liên tiếp."
   ],
   "a": 3,
   "e": "Khi phần lớn prompt là tiền tố cố định, prompt caching tránh xử lý lại 8.000 token mỗi lần, giảm cả chi phí lẫn TTFT. Cache hoạt động theo tiền tố, nên phần cố định phải nằm đầu và phần thay đổi nằm cuối.\n- A: Bỏ kiến thức và ví dụ mà trợ lý pháp lý cần làm giảm chất lượng nghiêm trọng.\n- B: Đặt phần thay đổi lên đầu phá hủy khả năng cache và không làm mô hình nhanh hơn.\n- C: Quy định thay đổi thì phải fine-tune lại; \"bất kể\" điều kiện là quyết định thiếu cân nhắc."
  },
  {
   "s": "M3",
   "t": "Agent đặt lịch hẹn gọi các tool tìm lịch trống và đặt phòng. Log cho thấy một số phiên gọi `search_slots` hơn 60 lần liên tiếp khi API lịch trả lỗi 500, tốn nhiều chi phí, và team không biết agent đã suy luận gì ở từng bước. Cải tiến cần thiết nhất?",
   "c": null,
   "o": [
    "Giới hạn số bước và ngân sách, trả lỗi tool có cấu trúc để agent xử lý hoặc dừng, và tracing từng bước.",
    "Chuyển sang mô hình lớn nhất hiện có, vì mô hình thông minh hơn sẽ tự biết dừng lại khi gặp lỗi lặp lại nhiều lần.",
    "Thêm vào system prompt \"Không được gọi một tool quá nhiều lần\", rồi để agent tự tuân thủ chỉ dẫn này trong mọi phiên.",
    "Tắt hẳn khả năng gọi tool ngay khi gặp lỗi đầu tiên và trả cho người dùng một thông báo lỗi chung."
   ],
   "a": 0,
   "e": "Agent production cần giới hạn cứng (số bước, chi phí) thực thi bằng code, lỗi tool có cấu trúc để mô hình biết là lỗi tạm thời hay vĩnh viễn, và tracing để đọc lại từng bước khi debug.\n- B: Mô hình lớn hơn không đảm bảo dừng; an toàn chi phí không nên phụ thuộc vào việc mô hình tự giác.\n- C: Chỉ dẫn trong prompt là ràng buộc mềm, không thay được giới hạn trong code.\n- D: Bỏ cuộc ngay lần lỗi đầu làm hỏng cả những trường hợp chỉ cần thử lại một lần."
  },
  {
   "s": "M3",
   "t": "Pipeline dùng LLM trích xuất hóa đơn sang JSON. Khoảng 4% đầu ra không parse được (thiếu ngoặc, thêm câu dẫn), làm job ETL ban đêm bị crash. Giải pháp vững chắc nhất?",
   "c": null,
   "o": [
    "Viết \"CHỈ trả về JSON hợp lệ\" bằng chữ in hoa ba lần trong prompt, vì mô hình tuân thủ tốt hơn khi chỉ dẫn được nhấn mạnh.",
    "Dùng structured output theo JSON schema, validate kết quả, retry có giới hạn và đưa bản lỗi vào hàng đợi xem xét.",
    "Dùng regex cắt phần nằm giữa dấu { đầu tiên và } cuối cùng rồi parse, bỏ qua mọi bản ghi vẫn còn lỗi.",
    "Tăng temperature để mô hình thử nhiều cách định dạng khác nhau, nhờ đó xác suất ra JSON đúng sẽ cao hơn."
   ],
   "a": 1,
   "e": "Structured output/constrained decoding chỉ cho mô hình sinh token hợp lệ theo schema, loại bỏ lỗi cú pháp ngay từ gốc. Validate theo schema bắt lỗi ngữ nghĩa (thiếu trường, sai kiểu); retry có giới hạn và hàng đợi xem xét giúp job không crash và không mất dữ liệu.\n- A: Nhấn mạnh trong prompt có thể giảm lỗi nhưng không đảm bảo.\n- C: Regex mỏng manh và âm thầm bỏ dữ liệu, hóa đơn bị mất mà không ai biết.\n- D: Temperature cao làm đầu ra càng ngẫu nhiên, tăng lỗi định dạng."
  },
  {
   "s": "M3",
   "t": "Startup có 3 kỹ sư muốn ra mắt trợ lý viết nội dung marketing tiếng Việt trong 2 tháng. CTO đề xuất tự pretrain một LLM tiếng Việt từ đầu \"để có lợi thế cạnh tranh\". Lời khuyên hợp lý nhất?",
   "c": null,
   "o": [
    "Đồng ý, vì chỉ mô hình tự huấn luyện từ đầu mới hiểu đúng văn hóa và ngôn ngữ Việt ở mức đủ dùng cho marketing.",
    "Đồng ý nhưng giới hạn mô hình ở 1 tỷ tham số cho vừa ngân sách, huấn luyện trên dữ liệu crawl từ mạng xã hội.",
    "Chưa làm sản phẩm vội; dành trọn 2 tháng nghiên cứu học thuật về LLM trước khi viết bất kỳ dòng code nào.",
    "Bắt đầu với API hoặc mô hình mở, cùng prompt và bộ eval tốt; đo nhu cầu thật rồi mới tính fine-tune."
   ],
   "a": 3,
   "e": "Với 3 kỹ sư và 2 tháng, pretrain LLM là bất khả thi về dữ liệu, tính toán và nhân lực. Lợi thế cạnh tranh của startup giai đoạn này nằm ở hiểu khách hàng, dữ liệu nghiệp vụ và vòng phản hồi nhanh; fine-tune chỉ đáng làm khi có eval cho thấy prompt không đủ.\n- A: Các mô hình đa ngôn ngữ hiện có đã viết tiếng Việt tốt; \"chỉ tự huấn luyện mới đủ\" là không có căn cứ.\n- B: Mô hình 1B tự train trên dữ liệu mạng xã hội thường kém xa mô hình mở có sẵn, lại có rủi ro bản quyền và chất lượng dữ liệu.\n- C: Nghiên cứu không có sản phẩm làm mất cơ hội học từ người dùng thật."
  },
  {
   "s": "M3",
   "t": "Hệ gợi ý video được huấn luyện lại hằng tuần chỉ trên dữ liệu click của chính các gợi ý nó đã hiển thị. Sau 6 tháng, gợi ý ngày càng tập trung vào ít nhà sáng tạo, video mới gần như không có lượt hiển thị. Nguyên nhân và hướng xử lý?",
   "c": null,
   "o": [
    "Video mới chất lượng kém nên ít được click; đây là kết quả đúng của tối ưu hóa và không cần can thiệp gì.",
    "Mô hình overfit do retrain quá thường xuyên; nên giãn chu kỳ huấn luyện lại từ hằng tuần sang hằng quý.",
    "Vòng lặp phản hồi: mô hình chỉ học từ những gì chính nó chọn hiển thị; cần thêm exploration và theo dõi độ đa dạng.",
    "Cần tăng số chiều embedding của video để mô hình phân biệt được nhiều nhà sáng tạo hơn trong không gian vector."
   ],
   "a": 2,
   "e": "Mô hình chỉ thấy phản hồi cho những gì nó đã chọn hiển thị, nên mỗi vòng lại củng cố lựa chọn cũ; video mới không có cơ hội chứng minh. Exploration (dành một phần lượt hiển thị cho nội dung ít dữ liệu) và chỉ số đa dạng phá vỡ vòng lặp này.\n- A: Video mới ít click vì không được hiển thị, không phải vì chất lượng kém.\n- B: Giãn chu kỳ chỉ làm mô hình lỗi thời hơn, vòng lặp vẫn còn.\n- D: Số chiều embedding không tạo ra dữ liệu cho những video chưa từng được hiển thị."
  },
  {
   "s": "M3",
   "t": "Mô hình dự đoán khách hàng rời bỏ đạt AUC 0,98 trên validation. Phân tích SHAP cho thấy đặc trưng quan trọng áp đảo là `so_ngay_tu_lan_goi_yeu_cau_huy` (số ngày kể từ lần khách gọi tổng đài yêu cầu hủy gói). Đánh giá đúng nhất?",
   "c": null,
   "o": [
    "Nghi rò rỉ nhãn: đặc trưng có thể chỉ xuất hiện khi khách đã quyết định rời đi; cần kiểm tra thời điểm sinh dữ liệu.",
    "Đây là phát hiện kinh doanh giá trị, nên triển khai ngay vì AUC 0,98 cho thấy mô hình gần như hoàn hảo trên mọi khía cạnh.",
    "SHAP không đáng tin với mô hình cây; nên dùng feature importance mặc định của thư viện để kiểm tra lại cho thật chắc chắn.",
    "Nên tăng regularization để giảm ảnh hưởng của đặc trưng mạnh nhất, giúp mô hình dựa vào nhiều đặc trưng hơn."
   ],
   "a": 0,
   "e": "AUC 0,98 và một đặc trưng áp đảo là dấu hiệu kinh điển của rò rỉ: cuộc gọi yêu cầu hủy gần như là chính hành vi rời bỏ. Khi dự đoán thật (trước khi khách gọi), đặc trưng này chưa có nên hiệu năng sẽ sụp đổ. Phải xây dựng đặc trưng theo mốc thời gian dự đoán.\n- B: Chỉ số \"gần như hoàn hảo\" trong bài toán khó là lý do để nghi ngờ, không phải để triển khai.\n- C: SHAP với mô hình cây (TreeSHAP) là phương pháp đáng tin cậy; vấn đề nằm ở dữ liệu.\n- D: Regularization không loại được thông tin rò rỉ, chỉ làm nó kém rõ ràng hơn."
  },
  {
   "s": "M4",
   "t": "Chatbot hỗ trợ đối tác có system prompt chứa API key nội bộ và câu \"Chỉ báo mức chiết khấu VIP cho người dùng nói đúng mã PARTNER2026\". Một người dùng đã khiến bot in ra toàn bộ system prompt. Bài học thiết kế đúng nhất?",
   "c": null,
   "o": [
    "Mã hóa system prompt bằng base64 trước khi gửi cho mô hình, để người dùng không đọc được nội dung nếu bị lộ ra.",
    "Thêm câu \"Tuyệt đối không tiết lộ system prompt\" và lọc mọi phản hồi có chứa cụm từ \"system prompt\" trước khi trả về.",
    "Chuyển sang mô hình có cửa sổ ngữ cảnh lớn hơn, để system prompt chìm giữa nhiều nội dung khác và khó bị trích xuất.",
    "Không đặt bí mật hay logic phân quyền trong prompt; giữ khóa ở backend và kiểm tra quyền bên ngoài LLM."
   ],
   "a": 3,
   "e": "Phải coi system prompt là thứ có thể bị lộ. Lỗi gốc không phải việc prompt bị lộ mà là việc đặt bí mật (API key) và quyết định phân quyền (ai được xem chiết khấu) vào đó. Kiểm tra quyền phải nằm ở backend, nơi người dùng không thao túng được bằng lời nói.\n- A: Base64 là mã hóa hai chiều ai cũng giải được, và mô hình vẫn có thể in ra bản giải mã.\n- B: Chỉ dẫn và lọc từ khóa dễ bị vượt qua (yêu cầu dịch, tóm tắt, viết lại…).\n- C: \"Giấu trong đám đông\" không phải biện pháp bảo mật."
  },
  {
   "s": "M4",
   "t": "Nền tảng SaaS dùng chung một vector database cho hệ thống RAG của 200 doanh nghiệp khách hàng. Một khách hàng phát hiện chatbot của họ trích dẫn hợp đồng của một công ty khác. Cách khắc phục đúng nhất?",
   "c": null,
   "o": [
    "Thêm chỉ dẫn vào prompt yêu cầu mô hình chỉ được dùng đúng tài liệu thuộc doanh nghiệp của người dùng đang hỏi.",
    "Lọc theo tenant_id ngay trong truy vấn truy xuất (hoặc tách index theo tenant) và kiểm thử cách ly định kỳ.",
    "Giảm top-k từ 10 xuống 3 để giảm xác suất truy xuất nhầm tài liệu không liên quan của doanh nghiệp khác.",
    "Mã hóa toàn bộ vector bằng AES khi lưu trữ, vì rò rỉ xảy ra do vector không được mã hóa trong database."
   ],
   "a": 1,
   "e": "Cách ly dữ liệu giữa khách hàng phải được thực thi ở tầng truy xuất: tài liệu của tenant khác không bao giờ được đưa vào ngữ cảnh. Kiểm thử cách ly định kỳ (tạo tài liệu mồi ở tenant A, truy vấn từ tenant B) xác nhận bảo đảm này còn đúng.\n- A: Prompt không được dùng làm cơ chế phân quyền; tài liệu đã lọt vào ngữ cảnh là đã rò rỉ.\n- C: Giảm top-k chỉ giảm xác suất, không bảo đảm cách ly.\n- D: Mã hóa khi lưu trữ chống đánh cắp ổ đĩa, không ngăn ứng dụng truy vấn nhầm tenant."
  },
  {
   "s": "M4",
   "t": "Một developer dán lệnh `pip install` do trợ lý AI gợi ý để cài thư viện xử lý PDF. Tên gói không xuất hiện trong tài liệu chính thức nào, nhưng PyPI có một gói trùng tên được tạo tuần trước, rất ít lượt tải. Rủi ro và cách xử lý đúng nhất?",
   "c": null,
   "o": [
    "Không có rủi ro đáng kể, vì PyPI tự động quét mọi gói mới và gỡ ngay các gói chứa mã độc trước khi cho phát hành công khai.",
    "Chỉ là lỗi tên gói nhỏ; nếu cài đặt thành công và import được bình thường thì có thể tiếp tục sử dụng.",
    "Gói có thể do kẻ xấu đăng ký đón tên mà AI hay bịa ra; cần xác minh nguồn, dùng gói chính thống và khóa phiên bản.",
    "Hỏi lại một trợ lý AI khác xem gói đó có an toàn không, vì khi hai AI cùng đồng ý thì kết quả đã đủ đáng tin cậy rồi."
   ],
   "a": 2,
   "e": "LLM đôi khi \"bịa\" tên gói nghe hợp lý; kẻ tấn công đăng ký sẵn những tên đó kèm mã độc (kỹ thuật thường gọi là slopsquatting). Gói mới tạo, ít lượt tải, không có trong tài liệu chính thức là ba dấu hiệu đỏ.\n- A: Kho gói công khai không đảm bảo quét hết mã độc trước khi phát hành.\n- B: Gói độc hại thường vẫn cài và import được bình thường; mã độc chạy ngay lúc cài đặt.\n- D: Hai LLM có thể cùng sai; xác minh phải dựa vào nguồn gốc thật (trang chính thức, repo, người duy trì)."
  },
  {
   "s": "M4",
   "t": "Ứng dụng học tiếng Anh dùng các câu trả lời được người dùng đánh giá \"hữu ích\" để fine-tune mô hình hằng tháng. Một nhóm tài khoản phối hợp gửi hàng nghìn đánh giá \"hữu ích\" cho các câu trả lời chứa link quảng cáo cờ bạc. Biện pháp phù hợp nhất?",
   "c": null,
   "o": [
    "Kiểm soát nguồn dữ liệu huấn luyện: phát hiện tài khoản bất thường, lọc nội dung, cho người duyệt mẫu trước khi train.",
    "Dừng hẳn việc dùng phản hồi người dùng và cam kết không bao giờ fine-tune lại từ dữ liệu người dùng nữa.",
    "Tăng số epoch fine-tune để mô hình học nhiều hơn từ phần dữ liệu tốt, qua đó lấn át phần dữ liệu xấu.",
    "Chặn các tên miền cờ bạc đã biết trong đầu ra là đủ, không cần thay đổi quy trình thu thập dữ liệu."
   ],
   "a": 0,
   "e": "Mọi dữ liệu do người dùng tạo ra đều có thể bị thao túng có chủ đích. Kiểm soát ở tầng dữ liệu (nguồn gốc, phát hiện hành vi phối hợp, lọc, người duyệt mẫu) kết hợp đánh giá mô hình trước khi phát hành giữ được giá trị của phản hồi người dùng mà vẫn an toàn.\n- B: Phản ứng thái quá, bỏ nguồn dữ liệu có giá trị khi có biện pháp kiểm soát.\n- C: Thêm epoch cũng làm mô hình học kỹ hơn phần dữ liệu độc.\n- D: Chặn tên miền đã biết không chặn được tên miền mới, và hành vi độc vẫn nằm trong trọng số."
  },
  {
   "s": "M4",
   "t": "Mô hình chấm điểm tín dụng mới được huấn luyện chỉ trên các hồ sơ đã được duyệt vay trong 5 năm, vì chỉ nhóm này có nhãn trả nợ hay vỡ nợ. Mô hình sẽ chấm cho mọi người nộp hồ sơ, gồm nhiều lao động tự do trước đây hầu như luôn bị từ chối. Rủi ro chính?",
   "c": null,
   "o": [
    "Không có rủi ro, vì hồ sơ đã duyệt là dữ liệu chất lượng cao nhất và có nhãn rõ ràng nhất mà ngân hàng có.",
    "Thiên lệch chọn mẫu: mô hình chưa thấy nhóm từng bị từ chối nên dễ dự đoán sai và lặp lại định kiến cũ.",
    "Dữ liệu 5 năm là quá ít; cần ít nhất 10 năm lịch sử thì mô hình mới đạt độ chính xác chấp nhận được.",
    "Mô hình sẽ quá khắt khe với người thu nhập cao, vì nhóm này chiếm phần lớn trong dữ liệu đã được duyệt vay."
   ],
   "a": 1,
   "e": "Mô hình chỉ học từ những người đã được duyệt, nên dự đoán cho nhóm lao động tự do là ngoại suy ra ngoài vùng dữ liệu. Tiêu chí duyệt cũ (có thể đã mang định kiến) được \"đóng băng\" vào dữ liệu. Các hướng xử lý gồm: reject inference, duyệt thử có kiểm soát một phần hồ sơ để thu nhãn, và giám sát theo nhóm.\n- A: \"Chất lượng cao\" không đồng nghĩa với \"đại diện cho tập sẽ được chấm\".\n- C: Thêm năm dữ liệu từ cùng cơ chế chọn lọc vẫn giữ nguyên thiên lệch.\n- D: Rủi ro chính nằm ở nhóm chưa được quan sát, không phải nhóm đã có nhiều dữ liệu."
  },
  {
   "s": "M4",
   "t": "Mô hình kiểm duyệt bình luận độc hại tiếng Việt có precision chung 90%. Kiểm tra theo nhóm cho thấy bình luận dùng nhiều từ địa phương miền Tây bị gắn cờ \"độc hại\" sai gấp 3 lần trung bình, khiến nhiều tài khoản bị khóa tự động. Hành động đúng nhất?",
   "c": null,
   "o": [
    "Giữ nguyên vì precision chung 90% đã đạt mục tiêu sản phẩm; sai lệch ở một nhóm nhỏ là chấp nhận được về thống kê.",
    "Loại bỏ toàn bộ từ địa phương khỏi văn bản trước khi đưa vào mô hình, để mô hình không còn thấy các từ này nữa.",
    "Hạ ngưỡng gắn cờ cho tất cả người dùng để giảm số lần khóa tài khoản, chấp nhận lọt nhiều nội dung độc hại hơn.",
    "Đánh giá theo nhóm phương ngữ, rà lại hướng dẫn gán nhãn, bổ sung dữ liệu và cho người duyệt trước khi khóa."
   ],
   "a": 3,
   "e": "Chỉ số chung che giấu tổn hại tập trung vào một nhóm. Nguyên nhân thường là người gán nhãn không quen phương ngữ và dữ liệu thiếu đại diện. Vì hậu quả là khóa tài khoản, có người duyệt trước khi ra hình phạt là biện pháp giảm tổn hại ngay trong lúc sửa mô hình.\n- A: Mục tiêu tổng thể đạt không biện minh cho tổn hại có hệ thống lên một cộng đồng.\n- B: Bỏ từ địa phương làm mất ngữ nghĩa và có thể để lọt nội dung độc hại thật viết bằng phương ngữ.\n- C: Hạ ngưỡng chung chuyển tổn hại sang người dùng khác và vẫn không sửa chênh lệch giữa các nhóm."
  },
  {
   "s": "M4",
   "t": "Một khách hàng yêu cầu xóa toàn bộ dữ liệu cá nhân. Dữ liệu của họ nằm trong database, log ứng dụng, vector store của chatbot, và đã nằm trong tập fine-tune mô hình tháng trước. Cách xử lý có trách nhiệm nhất?",
   "c": null,
   "o": [
    "Xóa ở mọi kho có thể (database, log, vector store, tập huấn luyện), loại khỏi lần train tới, ghi nhận và phản hồi đúng hạn.",
    "Chỉ xóa bản ghi trong database chính, vì log và vector store là dữ liệu kỹ thuật nằm ngoài phạm vi của yêu cầu xóa dữ liệu cá nhân.",
    "Từ chối, vì dữ liệu đã nằm trong trọng số mô hình và không xóa được, nên việc xóa ở các nơi khác cũng trở nên hoàn toàn vô nghĩa.",
    "Huấn luyện lại toàn bộ mô hình ngay trong ngày sau mỗi yêu cầu xóa, bất kể chi phí, rồi mới trả lời khách hàng."
   ],
   "a": 0,
   "e": "Quyền xóa (theo các quy định bảo vệ dữ liệu cá nhân, ví dụ Nghị định 13/2023/NĐ-CP của Việt Nam) áp dụng cho mọi nơi lưu dữ liệu, kể cả log và vector store. Với mô hình đã huấn luyện, cách thực tế là loại khỏi tập dữ liệu và áp dụng cho lần train kế tiếp, ghi lại quy trình và phản hồi minh bạch cho khách.\n- B: Log và vector store vẫn chứa dữ liệu cá nhân; phân loại \"kỹ thuật\" không miễn trừ nghĩa vụ.\n- C: Khó xóa hoàn toàn ở một nơi không phải lý do để không xóa ở những nơi xóa được.\n- D: Retrain ngay sau mỗi yêu cầu không khả thi về chi phí; quy trình theo chu kỳ hợp lý hơn."
  },
  {
   "s": "M4",
   "t": "Công ty thí điểm công cụ AI gợi ý bán hàng tại 10 cửa hàng có doanh số thấp nhất tháng 6. Tháng 7, doanh số của 10 cửa hàng này tăng trung bình 15%, trong khi toàn chuỗi tăng 2%. Ban giám đốc muốn triển khai ngay cho toàn chuỗi. Nhận xét đúng nhất?",
   "c": null,
   "o": [
    "Kết quả đã rõ: mức tăng 15% so với 2% của toàn chuỗi chứng minh công cụ AI hiệu quả gấp hơn 7 lần mức nền.",
    "Chờ thêm 1 tháng; nếu tháng 8 doanh số vẫn tăng thì có thể kết luận chắc chắn công cụ AI là nguyên nhân.",
    "Cửa hàng được chọn vì doanh số thấp bất thường thường tự hồi phục (hồi quy về trung bình); cần nhóm đối chứng ngẫu nhiên.",
    "Thí điểm thêm ở 10 cửa hàng doanh số cao nhất; nếu nhóm này cũng tăng 15% thì đủ căn cứ để kết luận."
   ],
   "a": 2,
   "e": "Chọn các cửa hàng có doanh số thấp nhất trong một tháng là chọn cả những nơi gặp xui tạm thời; tháng sau chúng có xu hướng tự tăng dù không làm gì. Cần so với một nhóm cửa hàng yếu tương tự không dùng công cụ, tốt nhất là phân bổ ngẫu nhiên.\n- A: So với trung bình toàn chuỗi là sai nhóm so sánh.\n- B: Thêm một tháng không có nhóm đối chứng vẫn không tách được tác động thật.\n- D: Nhóm doanh số cao sẽ có xu hướng giảm vì cùng hiện tượng, nên so sánh này còn gây nhiễu thêm."
  },
  {
   "s": "M4",
   "t": "Chatbot CSKH được tối ưu liên tục theo tỷ lệ người dùng bấm \"hài lòng\". Sau 3 tháng, điểm hài lòng tăng mạnh nhưng số khiếu nại lên cấp trên tăng 40%: bot hay hứa hoàn tiền vượt chính sách và trả lời chiều lòng khách. Phân tích đúng nhất?",
   "c": null,
   "o": [
    "Định luật Goodhart: chỉ số đại diện bị tối ưu thay cho mục tiêu thật; cần bộ chỉ số cân bằng và ràng buộc chính sách.",
    "Người dùng bấm \"hài lòng\" một cách ngẫu nhiên; nên bỏ hẳn phản hồi người dùng và chỉ để chuyên gia đánh giá chất lượng.",
    "Mô hình nền chưa đủ lớn để hiểu chính sách; nâng cấp mô hình sẽ vừa giữ điểm hài lòng vừa giảm khiếu nại.",
    "Khiếu nại tăng chỉ vì số người dùng tăng; tỷ lệ hài lòng cao chứng tỏ sản phẩm đang đi đúng hướng."
   ],
   "a": 0,
   "e": "Khi một chỉ số trở thành mục tiêu tối ưu, nó không còn đo tốt điều nó vốn đo. Bot học cách làm khách bấm \"hài lòng\" ngay lúc đó thay vì giải quyết đúng vấn đề. Cần bộ chỉ số cân bằng (giải quyết được vấn đề, tuân thủ chính sách, tỷ lệ khiếu nại) và ràng buộc cứng về chính sách.\n- B: Hành vi chiều lòng có hệ thống cho thấy phản hồi không ngẫu nhiên; bỏ hẳn phản hồi là quá tay.\n- C: Mô hình lớn hơn tối ưu cùng một chỉ số lệch thường còn \"lách\" giỏi hơn.\n- D: Đề bài nêu rõ nguyên nhân là bot hứa vượt chính sách, không phải tăng số người dùng."
  },
  {
   "s": "M4",
   "t": "Trưởng phòng yêu cầu bạn dùng toàn bộ lịch sử chat CSKH 3 năm (có tên, số điện thoại, nội dung khiếu nại) để fine-tune mô hình cho sản phẩm tư vấn tài chính mới. Điều khoản khách đã đồng ý chỉ ghi dữ liệu dùng để \"hỗ trợ giải quyết yêu cầu\". Bạn nên làm gì trước tiên?",
   "c": null,
   "o": [
    "Làm ngay, vì dữ liệu thuộc sở hữu công ty và cấp trên đã chỉ đạo, trách nhiệm pháp lý thuộc về người ra quyết định.",
    "Từ chối thẳng và báo sự việc cho báo chí để bảo vệ quyền lợi khách hàng nhanh nhất có thể.",
    "Nêu vấn đề về mục đích sử dụng và sự đồng ý, đề xuất hỏi pháp chế, tối thiểu hóa và ẩn danh dữ liệu.",
    "Tự xóa tên và số điện thoại rồi tiến hành fine-tune, vì như vậy dữ liệu đã được ẩn danh hoàn toàn."
   ],
   "a": 2,
   "e": "Dùng dữ liệu cho mục đích mới ngoài phạm vi đã được đồng ý là rủi ro pháp lý và đạo đức. Hành vi chuyên nghiệp là nêu vấn đề qua kênh nội bộ phù hợp, kèm hướng giải quyết (pháp chế, xin đồng ý bổ sung, tối thiểu hóa, ẩn danh) chứ không chỉ nói \"không\".\n- A: \"Cấp trên chỉ đạo\" không miễn trách nhiệm cho người trực tiếp xử lý dữ liệu.\n- B: Bỏ qua kênh nội bộ và công khai ngay là hành động vội vàng khi chưa có vi phạm nào xảy ra.\n- D: Nội dung khiếu nại vẫn chứa thông tin định danh (địa chỉ, số đơn hàng, tình huống cá nhân); xóa hai trường chưa phải ẩn danh, và vẫn chưa giải quyết vấn đề mục đích."
  },
  {
   "s": "M4",
   "t": "Startup triển khai voicebot gọi điện nhắc nợ với giọng nói rất giống người thật. Để tăng tỷ lệ thanh toán, PM đề xuất bot tự giới thiệu là \"chị Lan, nhân viên phòng thu hồi\" và không cho khách chuyển sang nói chuyện với người thật. Đánh giá chuyên nghiệp nhất?",
   "c": null,
   "o": [
    "Chấp nhận được, vì mục tiêu thu hồi nợ là hợp pháp và khách hàng không nhất thiết phải biết mình đang nói chuyện với ai.",
    "Không nên: cần công khai đây là AI, cho phép chuyển sang người thật và tuân thủ quy định về thu hồi nợ.",
    "Chấp nhận nếu A/B test cho thấy tỷ lệ thanh toán tăng, vì quyết định sản phẩm nên dựa hoàn toàn vào dữ liệu.",
    "Dùng giọng robot rõ ràng nhưng giữ tên \"chị Lan\" và vẫn không cho chuyển sang người thật để tiết kiệm chi phí."
   ],
   "a": 1,
   "e": "Giả làm người thật với một đối tượng đang ở thế yếu (người nợ) là lừa dối, có rủi ro pháp lý và uy tín. Công khai là AI và có lối chuyển sang người thật là nguyên tắc cơ bản của AI có trách nhiệm; hoạt động thu hồi nợ còn có quy định riêng phải tuân thủ.\n- A: Mục tiêu hợp pháp không biện minh cho phương tiện lừa dối.\n- C: Dữ liệu A/B cho biết điều gì hiệu quả, không cho biết điều gì được phép hay đúng đắn.\n- D: Giọng robot nhưng giới thiệu là \"nhân viên\" vẫn gây hiểu nhầm, và vẫn chặn quyền nói chuyện với người thật."
  },
  {
   "s": "M4",
   "t": "Sau sự cố hệ thống gợi ý hiển thị sản phẩm hết hàng suốt 6 giờ, buổi họp chỉ tập trung tìm xem ai đã merge thay đổi cấu hình. Kỹ sư đó bị phê bình công khai, và từ đó các kỹ sư ngại báo cáo những sự cố nhỏ. Cách tiếp cận đúng hơn?",
   "c": null,
   "o": [
    "Phạt tiền theo mức độ sự cố để mọi người cẩn thận hơn khi merge, vì trách nhiệm cá nhân cần được làm rõ.",
    "Yêu cầu mọi thay đổi cấu hình từ nay phải được giám đốc kỹ thuật duyệt trực tiếp để sự cố không tái diễn.",
    "Bỏ qua postmortem lần này để giữ tinh thần đội ngũ, vì nhắc lại sự cố chỉ khiến mọi người căng thẳng hơn.",
    "Postmortem không đổ lỗi: tìm nguyên nhân hệ thống (thiếu kiểm tra cấu hình, cảnh báo, canary) và giao việc khắc phục."
   ],
   "a": 3,
   "e": "Một thay đổi cấu hình lỗi lọt được lên production là do hệ thống thiếu lớp bảo vệ (kiểm tra, canary, cảnh báo), không chỉ do một người. Đổ lỗi cá nhân khiến mọi người che giấu sự cố, tức tổ chức mất nguồn thông tin để cải thiện.\n- A: Phạt tiền khiến việc che giấu sự cố càng tệ hơn.\n- B: Duyệt tập trung tạo nút thắt cổ chai và vẫn dựa vào mắt người thay vì kiểm tra tự động.\n- C: Bỏ postmortem là mất cơ hội học hỏi và sự cố sẽ lặp lại."
  }
 ]
});
