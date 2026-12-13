// Ôn tập 16 câu sai – Đề số 2 AI Thực chiến
DE_THI.push({
 "id": "2026-11-23-on-16-cau-sai-de-2",
 "title": "Ôn 16 câu sai · Đề số 2 AI Thực chiến",
 "date": "2026-11-23",
 "minutes": 24,
 "source": "https://claude.ai/artifact/TNKCK4k8BHVym3wAaQ3Cz3",
 "sections": {
  "1": "Module 1: Toán & tư duy định lượng",
  "2": "Module 2: Lập trình & xử lý dữ liệu",
  "3": "Module 3: AI & tư duy sản phẩm AI",
  "4": "Module 4: Logic, đạo đức & hành vi"
 },
 "questions": [
  {
   "s": "1",
   "t": "Để tận dụng 8 GPU, team tăng batch size từ 256 lên 2.048 nhưng giữ nguyên learning rate 0,1 và số epoch. Thời gian mỗi epoch giảm 7 lần, nhưng accuracy cuối cùng thấp hơn 4 điểm %. Giải thích và điều chỉnh hợp lý nhất?",
   "c": null,
   "o": [
    "Batch lớn luôn khiến mô hình tổng quát hóa kém hơn; nên quay về batch 256 và chấp nhận thời gian huấn luyện dài.",
    "Gradient trên batch lớn nhiễu hơn; cần giảm learning rate xuống 0,0125 để bù cho phương sai tăng lên.",
    "Đồng bộ gradient giữa 8 GPU đã làm sai lệch giá trị; cần kiểm tra thư viện huấn luyện phân tán trước tiên.",
    "Số bước cập nhật mỗi epoch giảm 8 lần; tăng learning rate theo tỷ lệ batch, kèm giai đoạn warmup."
   ],
   "a": 3,
   "e": "Vì sao B sai: bạn hiểu ngược. Batch lớn lấy trung bình trên nhiều mẫu hơn nên gradient ít nhiễu hơn. Giảm learning rate còn làm mô hình học chậm thêm.\nVì sao D đúng: batch tăng 8 lần thì mỗi epoch chỉ còn 1/8 số bước cập nhật, mà mỗi bước vẫn đi cùng độ dài, nên mô hình \"đi\" được ít quãng đường hơn. Tăng learning rate theo tỷ lệ batch và thêm warmup để không mất ổn định lúc đầu."
  },
  {
   "s": "1",
   "t": "Mô hình mới đạt accuracy 92,0% trên tập test 200 mẫu; mô hình đang chạy đạt 90,0% trên cùng tập đó. Sếp hỏi: \"Có đủ cơ sở nói mô hình mới tốt hơn không?\" Câu trả lời đúng chuyên môn nhất?",
   "c": null,
   "o": [
    "Có, vì chênh lệch 2 điểm % tương ứng 4 mẫu, và mọi chênh lệch dương đo trên cùng một tập test đều có ý nghĩa.",
    "Chưa: chênh lệch 4 mẫu rất có thể chỉ là nhiễu; cần kiểm định cặp (McNemar) hoặc dùng tập test lớn hơn.",
    "Không thể kết luận, vì hai mô hình phải được đánh giá trên hai tập test độc lập khác nhau mới công bằng.",
    "Có, nếu chạy thêm 5-fold cross-validation ngay trên tập test 200 mẫu này và lấy trung bình các fold."
   ],
   "a": 1,
   "e": "Vì sao C sai: thực tế ngược lại. Chạy hai mô hình trên cùng tập test thì so sánh công bằng hơn, vì loại được khác biệt do độ khó của từng tập. Hai tập khác nhau lại thêm một nguồn nhiễu.\nVì sao B đúng: chênh 4 mẫu trên 200 quá nhỏ, có thể chỉ là ngẫu nhiên. Kiểm định McNemar chỉ xét những mẫu mà hai mô hình cho kết quả khác nhau, đúng kiểu so sánh cặp này."
  },
  {
   "s": "1",
   "t": "Bạn fine-tune bằng LoRA với rank r = 8 trên một ma trận trọng số 4.096 × 4.096 (W được đóng băng, học ΔW = BA). So với fine-tune toàn bộ ma trận đó, nhận định nào đúng?",
   "c": null,
   "o": [
    "Học 4.096 × 8 = 32.768 tham số (~0,2%), vì chỉ thêm một ma trận hạng thấp nên cập nhật bị giới hạn ở 8 hàng.",
    "Học 8 × 8 = 64 tham số, vì LoRA chỉ học một ma trận lõi nhỏ nên gần như không tốn bộ nhớ cho optimizer.",
    "Học 2 × 4.096 × 8 = 65.536 tham số (~0,4%), và cập nhật ΔW = BA chỉ biểu diễn được ma trận có hạng tối đa là 8.",
    "Học 4.096 × 4.096 / 8 ≈ 2,1 triệu tham số (12,5%), vì rank 8 nghĩa là ma trận gốc được nén lại 8 lần."
   ],
   "a": 2,
   "e": "Vì sao A sai: bạn chỉ tính một ma trận. Đề đã ghi ΔW = BA, tức có hai ma trận. \"Hạng 8\" cũng không có nghĩa là chỉ sửa 8 hàng.\nVì sao C đúng: B có kích thước 4.096 × 8 và A có kích thước 8 × 4.096, tổng 65.536 tham số, khoảng 0,4% của 16,8 triệu. Tích của hai ma trận này có hạng tối đa là 8."
  },
  {
   "s": "1",
   "t": "Mô hình rủi ro có 8.000 đặc trưng, gồm nhiều nhóm biến tương quan cao (ví dụ 30 biến hành vi giao dịch theo từng tuần). Bên quản trị rủi ro cần mô hình thưa để giải thích được, nhưng Lasso (L1) chọn ra các biến khác hẳn nhau mỗi lần huấn luyện lại trên mẫu bootstrap. Lựa chọn hợp lý nhất?",
   "c": null,
   "o": [
    "Chuyển sang Ridge (L2) vì ổn định hơn với biến tương quan, và vẫn đưa hệ số của biến không quan trọng về đúng 0.",
    "Giữ Lasso nhưng tăng mạnh hệ số phạt để chỉ còn khoảng 10 biến, khi đó tập biến được chọn sẽ tự ổn định.",
    "Bỏ regularization và chọn biến theo p-value của hồi quy thông thường, vì cách này quen thuộc với bên rủi ro.",
    "Dùng Elastic Net: thành phần L2 chia đều trọng số trong nhóm biến tương quan, thành phần L1 giữ tính thưa."
   ],
   "a": 3,
   "e": "Vì sao B sai: Lasso không ổn định vì với các biến tương quan cao, nó chọn gần như ngẫu nhiên một biến trong nhóm. Phạt mạnh hơn chỉ làm nó chọn ít biến hơn, chứ vẫn chọn ngẫu nhiên.\nVì sao D đúng: phần L2 trong Elastic Net tạo \"hiệu ứng nhóm\": các biến tương quan được giữ hoặc loại cùng nhau nên kết quả ổn định. Phần L1 vẫn giữ mô hình thưa để dễ giải thích."
  },
  {
   "s": "1",
   "t": "Mô hình đã hiệu chỉnh tốt dự đoán xác suất p một khoản vay sẽ quá hạn. Bỏ sót một khoản quá hạn làm công ty mất trung bình 5.000.000 đ; từ chối nhầm một khách tốt làm mất 200.000 đ lợi nhuận. Nên từ chối khi p vượt ngưỡng nào?",
   "c": null,
   "o": [
    "0,5, vì đây là ngưỡng mặc định cân bằng giữa hai loại sai và được dùng trong hầu hết các thư viện.",
    "Khoảng 0,04, tức 200.000 / (200.000 + 5.000.000), điểm mà chi phí kỳ vọng của hai lựa chọn bằng nhau.",
    "Khoảng 0,96, vì chi phí bỏ sót lớn gấp 25 lần nên mô hình phải rất chắc chắn rồi mới được ra quyết định.",
    "Ngưỡng cho F1 cao nhất trên tập validation, vì F1 đã cân bằng sẵn precision và recall cho bài toán này."
   ],
   "a": 1,
   "e": "Vì sao D sai: F1 coi precision và recall quan trọng ngang nhau, nhưng đề cho biết hai loại sai có chi phí chênh nhau 25 lần. Chọn theo F1 là bỏ qua đúng thông tin quan trọng nhất của đề.\nVì sao B đúng: từ chối khi chi phí kỳ vọng của việc duyệt lớn hơn chi phí kỳ vọng của việc từ chối: p × 5.000.000 > (1 − p) × 200.000, tức p > 200.000 / 5.200.000 ≈ 0,04. Phép tính này dùng được vì đề đã cho xác suất được hiệu chỉnh tốt."
  },
  {
   "s": "2",
   "t": "Bảng orders có 80 triệu dòng, đã có index riêng trên status (5 giá trị) và index riêng trên created_at. Truy vấn sau mất khoảng 4 giây và chạy hàng nghìn lần mỗi giờ:\nCải tiến hợp lý nhất?",
   "c": "SELECT * FROM orders\nWHERE status = 'pending' AND created_at >= now() - interval '1 day'\nORDER BY created_at DESC\nLIMIT 50;",
   "o": [
    "Tạo thêm index riêng cho các cột còn lại để optimizer có nhiều lựa chọn kết hợp hơn khi lập kế hoạch.",
    "Tạo index ghép (status, created_at) để lọc theo status và đọc sẵn theo thứ tự thời gian trên index.",
    "Đổi cột status sang kiểu ENUM để giảm kích thước, vì so sánh chuỗi là nguyên nhân chính gây chậm.",
    "Bỏ ORDER BY và sắp xếp ở tầng ứng dụng, vì sắp xếp trong cơ sở dữ liệu luôn tốn kém hơn trong RAM."
   ],
   "a": 1,
   "e": "Vì sao C sai: so sánh chuỗi 'pending' chỉ tốn một chút thời gian. Truy vấn mất 4 giây vì database phải đọc và sắp xếp rất nhiều dòng: index riêng lẻ chỉ giúp được một điều kiện, phần còn lại vẫn phải lọc và sắp xếp thủ công. Đổi kiểu dữ liệu không thay đổi điều này.\nVì sao B đúng: index ghép (status, created_at) cho phép nhảy thẳng đến các đơn \"pending\" đã xếp sẵn theo thời gian, đọc ngược và dừng sau 50 dòng, không cần sắp xếp."
  },
  {
   "s": "2",
   "t": "Bạn review một change và đề nghị thay bộ cache LRU tự viết bằng thư viện chuẩn. Tác giả phản hồi kèm benchmark: với mẫu truy cập của hệ thống, thư viện chậm hơn 3 lần; code tự viết có test đầy đủ, kể cả test đa luồng. Theo hướng dẫn code review của Google, bạn nên làm gì?",
   "c": null,
   "o": [
    "Giữ nguyên yêu cầu, vì dùng thư viện chuẩn luôn tốt hơn tự viết và reviewer có trách nhiệm bảo vệ tính nhất quán.",
    "Chuyển quyết định cho người có chức vụ cao nhất trong team để tránh mâu thuẫn kéo dài giữa hai người.",
    "Xem xét lập luận; nếu dữ liệu thuyết phục thì chấp nhận cách của tác giả, có thể đề nghị ghi lý do vào code.",
    "Approve cho xong, rồi tự mở một change khác thay bằng thư viện sau khi merge để tránh tranh luận công khai."
   ],
   "a": 2,
   "e": "Vì sao B sai: chưa có mâu thuẫn nào cần người khác phân xử. Tác giả đã trả lời bằng số liệu và test, việc của bạn là đọc và đánh giá. Theo hướng dẫn của Google, escalate là bước cuối khi hai bên đã trao đổi mà không thống nhất được, không phải phản xạ đầu tiên.\nVì sao C đúng: khi tác giả không đồng ý, reviewer nên cân nhắc xem tác giả có đúng không, vì họ thường hiểu code sát hơn. Dữ kiện kỹ thuật (benchmark) có trọng lượng hơn quan điểm cá nhân. Ghi lý do vào code giúp người sau không \"sửa\" lại."
  },
  {
   "s": "2",
   "t": "Một file 1.200 dòng chứa khoảng 250 dòng code cũ bị comment lại \"để phòng khi cần\", cùng nhiều comment kiểu // tăng i lên 1. Theo nguyên tắc Clean Code, nên xử lý thế nào?",
   "c": null,
   "o": [
    "Giữ code bị comment nhưng ghi thêm ngày và tên người comment, để biết khi nào có thể xóa an toàn.",
    "Chuyển code bị comment sang một file legacy riêng trong repo, để file chính gọn mà không mất gì.",
    "Viết thêm comment cho mọi dòng code còn lại cho đồng bộ, giúp người mới hiểu nhanh từng bước.",
    "Xóa code bị comment và các comment thừa; lịch sử Git đã lưu lại đầy đủ nếu sau này cần đến."
   ],
   "a": 3,
   "e": "Vì sao A sai: Git đã tự lưu ai sửa gì, vào lúc nào (git log, git blame), nên ghi ngày và tên bằng tay là làm lại việc đã có. Giữ lại 250 dòng code chết vẫn làm file khó đọc.\nVì sao D đúng: Clean Code khuyên xóa code bị comment, vì cần lúc nào thì lấy lại từ Git. Comment kiểu \"tăng i lên 1\" chỉ nhắc lại điều code đã nói rõ nên cũng xóa; chỉ nên comment phần logic nghiệp vụ phức tạp."
  },
  {
   "s": "2",
   "t": "Bạn vừa refactor vòng lặp huấn luyện của một mô hình mất 6 giờ để train đầy đủ. Bạn muốn phát hiện sớm lỗi logic (sai nhãn, quên zero_grad, sai hàm loss…) trước khi chạy job lớn. Cách kiểm tra nhanh và hiệu quả nhất?",
   "c": null,
   "o": [
    "Chạy luôn đủ 6 giờ, vì chỉ kết quả cuối cùng mới phản ánh được việc refactor có đúng hay không.",
    "Chạy linter và type checker; nếu không có cảnh báo nào thì vòng lặp huấn luyện chắc chắn đúng.",
    "Cho mô hình học thuộc một batch nhỏ vài chục mẫu: loss phải giảm về gần 0, nếu không thì có lỗi.",
    "So sánh số tham số của mô hình trước và sau refactor; nếu bằng nhau thì logic huấn luyện không đổi."
   ],
   "a": 2,
   "e": "Vì sao D sai: số tham số chỉ cho biết kiến trúc mô hình còn giống không. Các lỗi đề bài nêu (sai nhãn, quên zero_grad, sai hàm loss) đều nằm trong vòng lặp huấn luyện và không làm thay đổi số tham số, nên phép so sánh này không phát hiện được lỗi nào.\nVì sao C đúng: một vòng lặp đúng phải giúp mô hình học thuộc được vài chục mẫu, loss về gần 0. Nếu không được thì gần như chắc chắn có lỗi, và bạn biết sau vài phút thay vì 6 giờ."
  },
  {
   "s": "3",
   "t": "API phân loại ảnh viết bằng PyTorch trả về kết quả khác nhau cho cùng một ảnh khi gọi nhiều lần, và accuracy online thấp hơn lúc đánh giá trong notebook. Code phục vụ:\nNguyên nhân khả dĩ nhất?",
   "c": "model = torch.load(\"model.pt\")\ndef predict(x):\n    return model(x).argmax(-1)",
   "o": [
    "GPU tính toán không tất định; đặt torch.backends.cudnn.deterministic = True là kết quả sẽ ổn định.",
    "Ảnh được nén JPEG khác nhau mỗi lần tải lên; cần chuẩn hóa định dạng ảnh ở phía client trước khi gửi lên server.",
    "Optimizer vẫn cập nhật trọng số sau mỗi lần dự đoán; cần đóng băng toàn bộ tham số bằng requires_grad = False.",
    "Thiếu model.eval(): dropout vẫn bật và BatchNorm dùng thống kê theo batch; nên bọc thêm torch.no_grad()."
   ],
   "a": 3,
   "e": "Vì sao B sai: nén JPEG không giải thích được việc cùng một ảnh gửi nhiều lần lại cho kết quả khác nhau. Đề cũng đưa sẵn đoạn code để bạn tìm lỗi trong đó, mà lỗi nằm ngay ở chỗ thiếu một dòng.\nVì sao D đúng: mô hình mặc định ở chế độ train. Dropout tắt ngẫu nhiên các nơ-ron nên mỗi lần gọi ra kết quả khác; BatchNorm dùng thống kê của batch chỉ có 1 ảnh nên accuracy tụt. model.eval() sửa cả hai."
  },
  {
   "s": "3",
   "t": "Mỗi request tới trợ lý pháp lý gồm system prompt cố định 8.000 token (quy định và ví dụ mẫu) cộng câu hỏi khoảng 200 token. Chi phí và thời gian đến token đầu tiên (TTFT) đều cao. Cải tiến hợp lý nhất?",
   "c": null,
   "o": [
    "Rút system prompt còn 500 token bằng cách bỏ hết ví dụ và quy định, vì mô hình đã đủ thông minh để tự suy luận ra.",
    "Đặt system prompt ở cuối, sau câu hỏi, để mô hình chú ý vào câu hỏi trước và nhờ đó trả lời nhanh hơn hẳn.",
    "Fine-tune ngay để bỏ hẳn system prompt, bất kể khối lượng dữ liệu hiện có và tần suất quy định thay đổi.",
    "Đặt phần cố định ở đầu prompt và bật prompt caching, để tái sử dụng phần tiền tố đã xử lý giữa các request liên tiếp."
   ],
   "a": 3,
   "e": "Vì sao C sai: quy định pháp lý thay đổi thường xuyên, mỗi lần đổi lại phải fine-tune, tốn kém và chậm. Fine-tune cũng không đảm bảo mô hình nhớ chính xác từng quy định. Chữ \"bất kể\" trong phương án là dấu hiệu của một quyết định thiếu cân nhắc.\nVì sao D đúng: 8.000 token cố định bị xử lý lại ở mọi request. Prompt caching giữ lại phần đã xử lý để dùng lại, giảm cả chi phí lẫn độ trễ mà vẫn giữ nguyên nội dung. Cache hoạt động theo tiền tố, nên phần cố định phải nằm ở đầu."
  },
  {
   "s": "3",
   "t": "Agent đặt lịch hẹn gọi các tool tìm lịch trống và đặt phòng. Log cho thấy một số phiên gọi search_slots hơn 60 lần liên tiếp khi API lịch trả lỗi 500, tốn nhiều chi phí, và team không biết agent đã suy luận gì ở từng bước. Cải tiến cần thiết nhất?",
   "c": null,
   "o": [
    "Giới hạn số bước và ngân sách, trả lỗi tool có cấu trúc để agent xử lý hoặc dừng, và tracing từng bước.",
    "Chuyển sang mô hình lớn nhất hiện có, vì mô hình thông minh hơn sẽ tự biết dừng lại khi gặp lỗi lặp lại nhiều lần.",
    "Thêm vào system prompt \"Không được gọi một tool quá nhiều lần\", rồi để agent tự tuân thủ chỉ dẫn này trong mọi phiên.",
    "Tắt hẳn khả năng gọi tool ngay khi gặp lỗi đầu tiên và trả cho người dùng một thông báo lỗi chung."
   ],
   "a": 0,
   "e": "Vì sao D sai: quá tay. Lỗi 500 thường chỉ tạm thời, thử lại một lần là được, nên tắt ngay làm agent thất bại cả ở những trường hợp đáng lẽ thành công. Đề nêu hai vấn đề (lặp tốn tiền, và không biết agent suy luận gì) mà D chỉ đụng đến vấn đề đầu.\nVì sao A đúng: giới hạn số bước và ngân sách trong code chặn vòng lặp tốn tiền; lỗi có cấu trúc giúp agent biết nên thử lại hay dừng; tracing giải quyết việc không biết agent đã suy luận gì."
  },
  {
   "s": "3",
   "t": "Startup có 3 kỹ sư muốn ra mắt trợ lý viết nội dung marketing tiếng Việt trong 2 tháng. CTO đề xuất tự pretrain một LLM tiếng Việt từ đầu \"để có lợi thế cạnh tranh\". Lời khuyên hợp lý nhất?",
   "c": null,
   "o": [
    "Đồng ý, vì chỉ mô hình tự huấn luyện từ đầu mới hiểu đúng văn hóa và ngôn ngữ Việt ở mức đủ dùng cho marketing.",
    "Đồng ý nhưng giới hạn mô hình ở 1 tỷ tham số cho vừa ngân sách, huấn luyện trên dữ liệu crawl từ mạng xã hội.",
    "Chưa làm sản phẩm vội; dành trọn 2 tháng nghiên cứu học thuật về LLM trước khi viết bất kỳ dòng code nào.",
    "Bắt đầu với API hoặc mô hình mở, cùng prompt và bộ eval tốt; đo nhu cầu thật rồi mới tính fine-tune."
   ],
   "a": 3,
   "e": "Vì sao A sai: pretrain một LLM cần hàng trăm tỷ token dữ liệu, cụm GPU lớn và đội chuyên gia trong nhiều tháng, nên 3 kỹ sư trong 2 tháng không thể làm nổi. Câu \"chỉ mô hình tự huấn luyện mới hiểu tiếng Việt\" cũng sai, vì các mô hình đa ngôn ngữ hiện có đã viết tiếng Việt tốt.\nVì sao D đúng: lợi thế của startup giai đoạn này là hiểu khách hàng và ra sản phẩm nhanh. Dùng mô hình có sẵn, đo bằng eval, và chỉ fine-tune khi số liệu cho thấy prompt không đủ."
  },
  {
   "s": "3",
   "t": "Mô hình dự đoán khách hàng rời bỏ đạt AUC 0,98 trên validation. Phân tích SHAP cho thấy đặc trưng quan trọng áp đảo là so_ngay_tu_lan_goi_yeu_cau_huy (số ngày kể từ lần khách gọi tổng đài yêu cầu hủy gói). Đánh giá đúng nhất?",
   "c": null,
   "o": [
    "Nghi rò rỉ nhãn: đặc trưng có thể chỉ xuất hiện khi khách đã quyết định rời đi; cần kiểm tra thời điểm sinh dữ liệu.",
    "Đây là phát hiện kinh doanh giá trị, nên triển khai ngay vì AUC 0,98 cho thấy mô hình gần như hoàn hảo trên mọi khía cạnh.",
    "SHAP không đáng tin với mô hình cây; nên dùng feature importance mặc định của thư viện để kiểm tra lại cho thật chắc chắn.",
    "Nên tăng regularization để giảm ảnh hưởng của đặc trưng mạnh nhất, giúp mô hình dựa vào nhiều đặc trưng hơn."
   ],
   "a": 0,
   "e": "Vì sao B sai: bài toán dự đoán khách rời bỏ hiếm khi đạt 0,98, nên kết quả \"quá đẹp\" là lý do để nghi ngờ chứ không phải để triển khai. Biết \"khách gọi yêu cầu hủy thì sắp rời đi\" cũng không phải phát hiện gì mới.\nVì sao A đúng: cuộc gọi yêu cầu hủy gần như chính là hành động rời bỏ. Mô hình cần dự đoán trước khi khách gọi, lúc đó đặc trưng này chưa có, nên mô hình sẽ sụp đổ khi chạy thật. Đây là rò rỉ nhãn."
  },
  {
   "s": "4",
   "t": "Công ty thí điểm công cụ AI gợi ý bán hàng tại 10 cửa hàng có doanh số thấp nhất tháng 6. Tháng 7, doanh số của 10 cửa hàng này tăng trung bình 15%, trong khi toàn chuỗi tăng 2%. Ban giám đốc muốn triển khai ngay cho toàn chuỗi. Nhận xét đúng nhất?",
   "c": null,
   "o": [
    "Kết quả đã rõ: mức tăng 15% so với 2% của toàn chuỗi chứng minh công cụ AI hiệu quả gấp hơn 7 lần mức nền.",
    "Chờ thêm 1 tháng; nếu tháng 8 doanh số vẫn tăng thì có thể kết luận chắc chắn công cụ AI là nguyên nhân.",
    "Cửa hàng được chọn vì doanh số thấp bất thường thường tự hồi phục (hồi quy về trung bình); cần nhóm đối chứng ngẫu nhiên.",
    "Thí điểm thêm ở 10 cửa hàng doanh số cao nhất; nếu nhóm này cũng tăng 15% thì đủ căn cứ để kết luận."
   ],
   "a": 2,
   "e": "Vì sao D sai: cửa hàng có doanh số cao bất thường cũng có xu hướng tự giảm về mức trung bình tháng sau. Phép thử này vẫn mắc đúng hiện tượng đó, chỉ theo chiều ngược lại, và vẫn không có nhóm nào để so sánh.\nVì sao C đúng: 10 cửa hàng yếu nhất tháng 6 có thể chỉ gặp xui tạm thời (thời tiết, sửa chữa, thiếu nhân viên), nên tháng sau tự hồi phục dù không làm gì. Muốn biết tác động thật của AI, cần so với một nhóm cửa hàng yếu tương tự không dùng AI, tốt nhất là chia ngẫu nhiên."
  },
  {
   "s": "4",
   "t": "Sau sự cố hệ thống gợi ý hiển thị sản phẩm hết hàng suốt 6 giờ, buổi họp chỉ tập trung tìm xem ai đã merge thay đổi cấu hình. Kỹ sư đó bị phê bình công khai, và từ đó các kỹ sư ngại báo cáo những sự cố nhỏ. Cách tiếp cận đúng hơn?",
   "c": null,
   "o": [
    "Phạt tiền theo mức độ sự cố để mọi người cẩn thận hơn khi merge, vì trách nhiệm cá nhân cần được làm rõ.",
    "Yêu cầu mọi thay đổi cấu hình từ nay phải được giám đốc kỹ thuật duyệt trực tiếp để sự cố không tái diễn.",
    "Bỏ qua postmortem lần này để giữ tinh thần đội ngũ, vì nhắc lại sự cố chỉ khiến mọi người căng thẳng hơn.",
    "Postmortem không đổ lỗi: tìm nguyên nhân hệ thống (thiếu kiểm tra cấu hình, cảnh báo, canary) và giao việc khắc phục."
   ],
   "a": 3,
   "e": "Vì sao B sai: một người duyệt mọi thứ sẽ thành nút thắt làm chậm cả team, và vẫn dựa vào mắt người thay vì kiểm tra tự động. Phương án này cũng bỏ qua vấn đề lớn hơn mà đề nêu rõ: kỹ sư ngại báo cáo sự cố. Thêm kiểm soát từ trên xuống còn làm tâm lý sợ sai nặng hơn.\nVì sao D đúng: cấu hình lỗi lọt lên production vì hệ thống thiếu lớp bảo vệ (kiểm tra cấu hình, canary, cảnh báo), không chỉ vì một người. Postmortem không đổ lỗi giúp mọi người dám báo cáo, và việc khắc phục nhắm đúng chỗ hổng."
  }
 ]
});
