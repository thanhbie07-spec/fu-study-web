import { FE_TOPICS } from './feExams.js';
import { LESSONS } from '../lessons.js';

// Section, PDF start page, concept, method, example, reasoning, result, pitfall, correction.
const notes = [
['1.1',22,'Mệnh đề có giá trị đúng hoặc sai. Phép kéo theo p → q chỉ sai khi p đúng và q sai.','Đổi p → q thành ¬p ∨ q. Phản đảo ¬q → ¬p có cùng giá trị chân lý.','Nếu p sai và q sai, p → q có đúng không?','¬p đúng nên ¬p ∨ q đúng.','Mệnh đề đúng.','Nhầm phản đảo với đảo.','Đảo q → p không luôn tương đương với p → q.'],
['1.3',46,'Hai biểu thức tương đương khi trùng kết quả trên mọi dòng bảng chân trị.','Dùng De Morgan để đẩy phủ định vào trong. Đổi ∧ thành ∨ và ngược lại, phủ định từng vế.','Rút gọn ¬(p → q).','Thay phép kéo theo bằng ¬p ∨ q rồi phủ định cả hai vế theo De Morgan.','p ∧ ¬q.','Kết luận tương đương sau một dòng đúng.','Muốn bác bỏ chỉ cần một phản ví dụ, muốn chứng minh cần bao quát mọi trường hợp.'],
['1.4',57,'Vị từ trở thành mệnh đề khi biến được gán giá trị hoặc được ràng buộc bởi lượng từ.','¬∀x P(x) tương đương ∃x ¬P(x). Với ¬∃, đổi sang ∀ rồi phủ định vị từ.','Phủ định “mọi số nguyên đều dương”.','Đổi “mọi” thành “tồn tại” và phủ định điều kiện dương.','Tồn tại số nguyên không dương, ví dụ 0.','Bỏ qua miền xác định.','Giữ nguyên miền khi phủ định.'],
['1.5',78,'Thứ tự lượng từ quyết định biến nào có thể phụ thuộc vào biến trước.','Với ∀x∃y, chọn y theo x. Với ∃y∀x, phải tìm một y dùng được cho mọi x.','Trên tập số nguyên, ∀x∃y sao cho y lớn hơn x có đúng không?','Với x bất kỳ, lấy y = x + 1.','Đúng. Đổi thứ tự thì sai vì không có số nguyên lớn nhất.','Đổi chỗ hai lượng từ khác loại.','Kiểm tra xem nhân chứng có phụ thuộc biến trước không.'],
['1.6',90,'Suy luận hợp lệ bảo toàn tính đúng từ giả thiết tới kết luận.','Modus ponens dùng p → q và p để suy ra q. Modus tollens dùng p → q và ¬q để suy ra ¬p.','Nếu máy bật thì đèn sáng. Đèn tắt. Suy ra gì?','Đèn tắt là phủ định hệ quả. Áp dụng modus tollens.','Máy không bật theo giả thiết.','Từ q suy ra p.','Tìm tình huống q đúng nhưng p sai để bác bỏ.'],
['2.1',136,'Tập hợp không xét thứ tự hay số lần lặp. Tập lũy thừa chứa mọi tập con.','Với n phần tử phân biệt, mỗi phần tử có hai lựa chọn nên có 2ⁿ tập con.','A = {1,1,2}. Tập lũy thừa có bao nhiêu phần tử?','A có hai phần tử phân biệt nên liệt kê được ∅, {1}, {2}, {1,2}.','Có 4 tập con.','Nhầm ∅ với {∅}.','Tập thứ nhất có 0 phần tử, tập thứ hai có 1.'],
['2.2',148,'Giao chứa phần chung. Hợp chứa phần tử thuộc ít nhất một tập. Hiệu A ∖ B giữ phần chỉ thuộc A.','Với tập hữu hạn, |A ∪ B| = |A| + |B| − |A ∩ B|.','18 bạn học Java, 12 học C, 5 học cả hai. Bao nhiêu bạn học ít nhất một môn?','Cộng 18 và 12 rồi trừ 5 bạn bị đếm hai lần.','25 bạn.','Nhầm ít nhất một với đúng một.','Đúng một cần trừ phần giao thêm lần nữa.'],
['2.3',159,'Hàm toàn ánh phủ hết tập đích. Hàm đơn ánh không cho hai đầu vào khác nhau cùng ảnh.','Kiểm tra đơn ánh bằng f(a) = f(b). Kiểm tra toàn ánh bằng cách giải f(x) = y với mọi y thuộc tập đích.','f(x) = 2x từ ℤ tới ℤ có song ánh không?','2a = 2b kéo theo a = b, nhưng 1 không có nghịch ảnh nguyên.','Đơn ánh, không toàn ánh nên không song ánh.','Đồng nhất tập đích và tập ảnh.','Ghi rõ miền và tập đích trước khi giải.'],
['2.4',177,'Cấp số cộng có hiệu không đổi. Cấp số nhân hình thành bằng cách nhân với công bội r.','Tổng n số hạng từ a tới arⁿ⁻¹ bằng a(1 − rⁿ)/(1 − r) nếu r khác 1.','Tính 3 + 6 + 12 + 24.','Có 4 số hạng, a = 3, r = 2. Thay vào được 3 × (16 − 1).','45.','Lấy chỉ số cuối làm số số hạng.','Từ i đến j tính cả hai đầu có j − i + 1 số hạng.'],
['3.1',212,'Thuật toán cần đầu vào, đầu ra, các bước xác định và kết thúc trên dữ liệu hợp lệ.','Tìm kiếm nhị phân so sánh với phần tử giữa rồi bỏ nửa không thể chứa khóa.','Tìm 8 trong [2,4,6,8,10] bằng cách chọn giữa dưới.','So sánh với 6, giữ [8,10]. Giữa dưới của đoạn mới là 8.','Hai lần thăm phần tử.','Tìm nhị phân trên dãy chưa sắp.','Kiểm tra thứ tự trước khi loại nửa dãy.'],
['3.2',225,'O là chặn trên tiệm cận, Ω là chặn dưới, Θ yêu cầu cả hai.','Tìm hằng số dương chặn tỉ số f(n)/g(n) từ một ngưỡng trở đi.','Xếp bậc 3n² + 7n với n ≥ 1.','Biểu thức nằm giữa 3n² và 10n² vì n ≤ n².','Θ(n²).','Coi O là bậc chặt duy nhất.','Hàm bậc hai cũng là O(n³), nhưng không là Θ(n³).'],
['3.3',239,'Độ phức tạp thời gian mô tả số phép toán theo kích thước đầu vào.','Cộng chi phí các đoạn nối tiếp. Với vòng lồng phụ thuộc chỉ số, lập tổng số lượt thực tế.','Vòng ngoài i từ 1 tới n, vòng trong chạy i lần. Có bao nhiêu lượt trong?','Cộng 1 + 2 + … + n bằng cách ghép đầu và cuối.','n(n + 1)/2 lượt, tức Θ(n²).','Nhân máy móc hai cận.','Viết số lượt của từng vòng theo i.'],
['4.1',258,'Hai số đồng dư modulo m nếu hiệu chia hết cho m.','Với m dương, viết a = mq + r với 0 ≤ r < m.','Tìm −17 mod 5.','Chọn q = −4 để −17 = 5 × (−4) + 3.','Số dư là 3.','Giữ số dư âm.','Cộng m để đưa số dư về miền chuẩn.'],
['4.2',266,'Trong cơ số b, chữ số ở vị trí i từ phải sang có trọng số bⁱ, bắt đầu từ i = 0.','Đổi sang thập phân bằng cách nhân kết quả đang có với b rồi cộng chữ số tiếp theo.','Đổi 10110₂ sang hệ 10.','Đọc từ trái, các kết quả lần lượt là 1, 2, 5, 11, 22.','22.','Đọc các số dư theo thứ tự lấy được khi đổi từ thập phân.','Chia liên tiếp cho cơ số rồi đọc số dư từ cuối lên.'],
['4.3',278,'Ước chung lớn nhất không đổi khi thay số lớn bằng phần dư khi chia cho số nhỏ.','Lặp gcd(a,b) = gcd(b,a mod b) cho tới khi b bằng 0.','Tìm gcd(84,30).','84 mod 30 = 24, 30 mod 24 = 6, 24 mod 6 = 0.','Ước chung lớn nhất là 6.','Lấy số dư cuối là 0 làm đáp án.','Chọn số dư khác 0 cuối cùng nếu có, hoặc số chia ban đầu khi chia hết ngay.'],
['4.5',308,'Đồng dư được dùng trong hàm băm, mã kiểm tra và bộ sinh số giả ngẫu nhiên.','Với dãy đồng dư tuyến tính, x tiếp theo bằng (a × x + c) mod m.','Cho x₀ = 4, a = 3, c = 1, m = 7. Tìm x₂.','x₁ = 13 mod 7 = 6. Sau đó x₂ = 19 mod 7.','x₂ = 5.','Dùng lại x₀ ở mọi bước.','Cập nhật trạng thái sau từng phép lấy dư.'],
['5.1',332,'Quy nạp chứng minh mệnh đề tại mốc đầu và bước chuyển từ k sang k + 1.','Giả sử P(k) đúng, biến đổi vế cần chứng minh cho k + 1 bằng giả thiết đó.','Chứng minh tổng n số lẻ dương đầu tiên bằng n².','Mốc 1 đúng. Cộng số lẻ tiếp theo vào k² được k² + 2k + 1 = (k + 1)².','Đúng với mọi n nguyên dương.','Dùng P(k + 1) làm giả thiết.','Chỉ dùng kết quả đã có tới k.'],
['5.3',365,'Định nghĩa đệ quy cho đối tượng cơ sở và quy tắc dựng đối tượng lớn hơn.','Quy nạp cấu trúc kiểm tra cơ sở rồi chứng minh mỗi phép dựng bảo toàn tính chất.','Chuỗi bắt đầu từ ε và chỉ được nối thêm ab. Độ dài luôn chẵn không?','ε dài 0. Mỗi lần nối làm độ dài tăng 2.','Mọi chuỗi sinh được đều dài chẵn.','Suy ra mọi chuỗi chẵn đều sinh được.','Chuỗi aa dài chẵn nhưng không theo quy tắc dựng.'],
['5.4',381,'Thuật toán đệ quy gọi chính nó trên bài toán nhỏ hơn và dừng ở trường hợp cơ sở.','Theo dõi riêng các lời gọi đi xuống và giá trị trả về khi tháo ngăn xếp.','Với f(0) = 1, f(n) = n × f(n − 1), tìm f(4).','Các giá trị trả về từ f(0) lần lượt là 1, 1, 2, 6, 24.','f(4) = 24 qua 5 lần gọi kể cả lần đầu.','Thiếu điểm dừng.','Kiểm tra tham số luôn tiến gần trường hợp cơ sở.'],
['6.1',406,'Quy tắc cộng áp dụng cho các lựa chọn loại trừ nhau. Quy tắc nhân áp dụng cho chuỗi bước có số lựa chọn xác định.','Tách trường hợp rời nhau, nhân trong từng trường hợp rồi cộng các kết quả.','Mã gồm một trong 3 chữ cái rồi 2 chữ số khác nhau. Có bao nhiêu mã?','Có 3 cách chọn chữ, 10 cách chọn số đầu và 9 cách chọn số sau.','270 mã.','Cho phép lặp khi đề cấm.','Sau mỗi lựa chọn, cập nhật số phần tử còn dùng được.'],
['6.3',428,'Chỉnh hợp xét thứ tự. Tổ hợp chỉ xét nhóm phần tử được chọn.','P(n,r) = n!/(n−r)!. Chia tiếp cho r! để được C(n,r).','Chọn 3 trong 6 người rồi chỉ định một trưởng nhóm.','Có C(6,3) = 20 nhóm. Mỗi nhóm có 3 cách chọn trưởng.','60 cách.','Xếp thứ tự cả hai thành viên thường.','Chỉ phân biệt vai trò mà đề yêu cầu.'],
['8.1',522,'Hệ thức truy hồi liên hệ số cách ở kích thước hiện tại với các kích thước nhỏ hơn.','Chia theo bước cuối sao cho các trường hợp rời nhau và bao phủ mọi khả năng.','Leo 4 bậc, mỗi bước đi 1 hoặc 2 bậc. Có mấy cách?','Bước cuối dài 1 hoặc 2 nên aₙ = aₙ₋₁ + aₙ₋₂. Từ a₀ = a₁ = 1 suy ra 2, 3, 5.','5 cách.','Quên cách rỗng khi còn 0 bậc.','Đặt a₀ = 1 để đếm trường hợp vừa tới đích.'],
['8.3',548,'Thuật toán chia để trị tách bài toán, giải các phần rồi ghép kết quả.','Với n là lũy thừa của 2, tính tổng chi phí từng tầng và cộng chi phí lá.','T(1) = 1, T(n) = 2T(n/2) + n. Tìm T(8).','Ba tầng trước lá đều tốn 8. Có 8 lá, mỗi lá tốn 1.','T(8) = 32. Tổng quát T(n) = n log₂ n + n.','Quên chi phí lá.','Tách riêng tầng đạt trường hợp cơ sở.']
];

const treePages = {'10.2':672,'10.3':689,'10.4':699,'10.5':714,'10.6':728,
  '11.1':766,'11.2':778,'11.3':793,'11.4':806,'11.5':818};
export const FE_LESSONS = FE_TOPICS.map(({code,topic,chapter,shortTitle},i)=>{
  const note = notes.find(row=>row[0]===code);
  const base = {topic,chapter,order:i+1,title:code+' '+shortTitle};
  if(!note){
    const shared=LESSONS.find(l=>l.topic.startsWith(code+' ') || (code==='10.2' && l.topic.startsWith('10.1–')));
    const workedExample = code==='10.6' ? {
      prompt:'Tam giác vô hướng có AB = 6, AC = 2, CB = 3. Tìm đường ngắn nhất từ A tới B.',
      steps:['Từ A, gán khoảng cách tạm tới B là 6 và tới C là 2.',
        'Chốt C trước. Đi qua C tới B tốn 2 + 3 = 5, nhỏ hơn 6.'],
      conclusion:'Chọn A → C → B với tổng trọng số 5.'
    } : shared.workedExample;
    return {...shared,...base,pdfPage:treePages[code],workedExample,hasDijkstraLab:false};
  }
  const [,pdfPage,summary,method,prompt,reason,conclusion,mistake,fix]=note;
  return {...base,pdfPage,summary,objectives:['Giải thích và tự giải bài toán sau khi đọc ví dụ. '+prompt],
    glossary:[{en:topic.slice(code.length+1),vi:shortTitle,note:summary}],
    rules:[{title:'Cách giải',content:method}],
    workedExample:{prompt,steps:[reason],conclusion},commonMistake:{mistake,fix}};
});
export const FE_CARDS = FE_LESSONS.map(l=>({
  id:'fe_example_'+l.topic.split(' ')[0].replace('.','_'),topic:l.topic,chapter:l.chapter,
  type:'Ví dụ',front:l.workedExample.prompt,back:l.workedExample.conclusion,example:l.workedExample.steps.join(' ')
}));
