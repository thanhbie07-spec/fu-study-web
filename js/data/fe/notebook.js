import { FE_TOPICS } from './feExams.js';

const rows = [
  [1,"1.1","easy","truth","Which expression has no fixed truth value until x is assigned or quantified over ℤ?",["x + 1 = 2","∃x (x + 1 = 2)","∀x (x = x)","2 = 3"],0,"Biến x tự do khiến câu đúng khi x = 1 và sai khi x = 0. Câu sai vẫn là mệnh đề."],
  [2,"1.1","easy","xor","For p false and q true, evaluate (p ⊕ q, p ↔ q).",["False, true","True, true","False, false","True, false"],3,"Hai giá trị khác nhau nên XOR đúng và tương đương hai chiều sai."],
  [3,"1.3","medium","simplify","Reduce ¬(p → q) ∨ (p ∧ q).",["q","¬p","p","p ∧ q"],2,"Phủ định kéo theo là p ∧ ¬q. Đặt p ra ngoài được p ∧ (¬q ∨ q) = p."],
  [4,"1.4","medium","scope","Negate “Every student solved at least one task.”",["No student solved any task","Some student solved no tasks","Some task was solved by nobody","Every student missed a task"],1,"Đổi ∀x∃y B(x,y) thành ∃x∀y ¬B(x,y). Phải giữ cùng một sinh viên cho mọi bài."],
  [5,"1.5","hard","witness","Which integer n is the greatest witness for ∀m ∈ ℤ, n < m²?",["−1","0","1","−2"],0,"Thế m = 0 buộc n âm. Vì mọi bình phương đều không âm nên mọi số nguyên âm đều thỏa, lớn nhất là −1."],
  [6,"1.5","hard","parity","Which pair (s,d) makes x+y=s and x−y=d impossible over ℤ?",["4,1","5,1","4,2","3,−1"],0,"Cộng rồi trừ hai phương trình được 2x=s+d và 2y=s−d. Cả s+d và s−d đều phải chẵn nên s và d phải cùng tính chẵn lẻ."],
  [7,"1.6","medium","tollens","Given s → d, t → d and ¬d, which must hold?",["s ⊕ t","s ∨ t","s ∧ t","¬s ∧ ¬t"],3,"Áp dụng modus tollens riêng cho từng tiền đề được ¬s và ¬t. Ghép bằng phép hội."],
  [8,"1.6","medium","counter","Which (p,q) refutes the inference from p → q and ¬p to ¬q?",["F,F","T,F","F,T","T,T"],2,"Muốn kết luận ¬q sai phải có q đúng. Chọn p sai để cả hai giả thiết đều đúng."],
  [9,"2.1","easy","empty","How many subsets does {∅} have?",["0","2","1","4"],1,"Tập có một phần tử. Hai tập con là ∅ và chính {∅}."],
  [11,"2.2","medium","mask","In order 1 through 9, encode the symmetric difference of {2,4,6,8} and {1,2,3}.",["101101010","111101010","010000000","101001010"],0,"Loại 2 vì thuộc cả hai tập. Đặt bit 1 ở các vị trí 1, 3, 4, 6, 8."],
  [12,"2.3","hard","onto","Classify f: ℤ² → ℤ, f(m,n)=2m−n.",["Onto only","One-to-one only","Bijective","Neither"],0,"Với mọi y chọn (0,−y). Hai cặp (0,0) và (1,2) cùng cho 0 nên hàm không đơn ánh."],
  [12,"2.3","hard","residues","Which target cannot be written as m²−n² for integers m,n?",["7","8","9","6"],3,"Bình phương chia 4 dư 0 hoặc 1 nên hiệu không thể dư 2. Ba giá trị kia là 16−9, 9−1 và 9−0."],
  [13,"2.4","medium","sum","Evaluate ∑ᵢ₌₁³ ∑ⱼ₌₀² iʲ.",["20","18","23","14"],2,"Mỗi hàng bằng 1+i+i². Cộng ba hàng được 3+7+13=23."],
  [14,"6.1","easy","product","A meal has one of three drinks and one of four foods. One specific pairing is unavailable. How many meals remain?",["12","11","7","6"],1,"Có 3×4 cặp. Loại đúng một cặp còn 11."],
  [14,"6.3","hard","roles","From 7 students choose a chair and two unordered helpers. Two particular students refuse to serve together. How many assignments remain?",["90","100","75","105"],0,"Có 7×C(6,2)=105 cách. Với cả hai người đó, chọn thêm một trong 5 người rồi chọn chủ tọa trong 3 người. Trừ 15."],
  [15,"3.1","easy","max","How many element-to-element comparisons find the maximum of 17 values by scanning after initializing with the first?",["16","17","33","8"],0,"Mỗi phần tử sau phần tử đầu được so sánh một lần. Không tính kiểm tra điều kiện vòng lặp."],
  [15,"3.2","medium","growth","Which grows strictly faster than n log₂ n but strictly slower than n²?",["n(log₂ 8)","n² + n","√n log₂ n","n√n"],3,"Chia cả ba hàm cho n. Ta có log₂ n tăng chậm hơn √n và √n tăng chậm hơn n."],
  [15,"3.3","hard","loops","For n=2ᵏ, a loop takes i=1,2,4,…,n and performs exactly i comparisons per iteration. Total comparisons?",["n log₂ n","n+1","2n−1","n(n+1)/2"],2,"Có k+1 lượt với chi phí khác nhau. Tổng cấp số nhân 1+2+…+2ᵏ bằng 2ᵏ⁺¹−1."],
  [16,"4.1","easy","division","For −8=5q+r with 0 ≤ r < 5, find (q,r).",["(−1,−3)","(−2,2)","(−2,−2)","(−1,3)"],1,"Lấy q=⌊−8/5⌋=−2 rồi r=−8+10=2."],
  [17,"4.2","hard","power","Find 7¹⁰²⁶ mod 13 using repeated squaring.",["12","10","1","4"],0,"7² ≡ 10, 7⁴ ≡ 9 nên 7⁶ ≡ 90 ≡ −1. Vì 1026=6×171 nên dư −1, tức 12."],
  [17,"4.3","medium","coprime","Which triple has gcd 1 but no coprime pair?",["6,10,15","6,10,14","3,4,5","4,8,16"],0,"Các ước chung lớn nhất từng cặp là 2, 3, 5. Không có số nguyên tố nào là ước chung của cả ba số 6, 10, 15."],
  [18,"4.5","medium","generator","Starting at x₀=3, set xₖ₊₁=(5xₖ+1) mod 8. When does 3 first return?",["k=4","k=3","k=6","k=8"],3,"Lấy dư sau mỗi bước cho dãy 3 → 0 → 1 → 6 → 7 → 4 → 5 → 2 → 3. Có tám lần cập nhật."],
  [19,"5.1","medium","factor","In the sum-of-squares induction step, factor k(2k+1)+6(k+1).",["(k+1)(2k+3)","(k+3)(2k+1)","(k+2)(2k+3)","(k+2)(2k+1)"],2,"Khai triển được 2k²+7k+6. Tách 7k thành 4k+3k rồi nhóm nhân tử."],
  [19,"5.3","hard","initial","For aₙ=n(n+1), complete aₙ=2aₙ₋₁−aₙ₋₂+c for n≥3. Give (a₁,a₂,c).",["(2,4,2)","(2,6,2)","(2,6,1)","(2,6,0)"],1,"Hai số đầu là 2 và 6. Hiệu aₙ−aₙ₋₁=2n nên hiệu hai lần liên tiếp bằng 2."],
  [20,"5.4","medium","euclid","Euclid calls gcd(a,b) → gcd(b,a mod b) until b=0. How many calls include the initial and terminal calls for (48,18)?",["4","3","5","6"],0,"Các cặp lần lượt là (48,18), (18,12), (12,6), (6,0). Có ba lần chuyển và bốn lần gọi."],
  [20,"8.1","hard","strings","How many length-7 binary strings avoid 00 and end in 0?",["13","21","34","8"],0,"Đuôi buộc là 10. Năm bit đầu tùy ý miễn tránh 00. Tách theo đầu 1 hoặc 01 cho Sₙ=Sₙ₋₁+Sₙ₋₂, từ 2,3 suy ra 5,8,13."],
  [21,"8.3","hard","merge","For T(1)=1 and T(n)=2T(n/2)+n on powers of two, what is T(32)?",["160","64","1024","192"],3,"Có 5 tầng chia, mỗi tầng tổng chi phí 32. Thêm 32 lá giá 1 được 5×32+32=192."],
  [22,"10.2","easy","wheel","A wheel is formed from a 7-cycle by adding a hub and all spokes. How many vertices and edges?",["(7,12)","(8,7)","(8,14)","(7,14)"],2,"Thêm một đỉnh và bảy nan hoa vào chu trình có bảy cạnh."],
  [23,"10.2","hard","cube","How many edges of Q₅ join strings of weight 2 to strings of weight 3?",["60","30","15","80"],1,"Chọn hai vị trí bit 1 có C(5,2)=10 cách. Đổi một trong ba bit 0. Mỗi cạnh có đúng một đầu trọng số 2 nên không chia đôi."],
  [24,"10.3","medium","incidence","A 0/1 undirected incidence matrix has 8 columns with 14 ones. A loop contributes one 1. How many loops?",["2","1","4","0"],0,"Nếu cả tám cạnh đều có hai đầu khác nhau thì có 16 số 1. Mỗi khuyên giảm một số 1 nên có hai khuyên."],
  [25,"10.4","hard","cut","In the undirected graph with edges 12,23,25,16,65,59,97,54,48 (single-digit vertices), which are all cut vertices?",["2,4,5,9","2,4,5,7","2,5,9","1,2,4,5,6,9"],0,"Đỉnh 2 nối lá 3. Đỉnh 5 nối hai nhánh 9–7 và 4–8 với chu trình 1–2–5–6. Bỏ 9 hoặc 4 tách lá tương ứng. Bỏ lá 7 không làm tăng số thành phần."],
  [26,"10.5","hard","circuits","For n≥3, which family always has a Hamilton circuit but never an Euler circuit?",["Cycle Cₙ","Complete graph Kₙ","Complete bipartite Kₙ,ₙ","Wheel Wₙ with n rim vertices"],3,"Ở bánh xe, thay một cạnh vành bằng hai cạnh qua tâm để đi qua mọi đỉnh. Mỗi đỉnh vành bậc 3 nên không có chu trình Euler. Cₙ, K₃ và K₄,₄ đều có chu trình Euler."],
  [27,"10.4","hard","walks","With adjacency rows (0,3,2), (3,1,1), (2,1,2), how many length-4 walks go from vertex 1 to 3?",["243","183","199","7"],2,"Hàng đầu của A² là (13,5,7), cột ba là (7,9,9). Nhân vô hướng được 91+45+63=199. Bước đi được phép lặp cạnh."],
  [27,"10.6","hard","route","Undirected weights are AB4, AD2, BD1, BC2, DC1, BE3, DE5, CE6, CZ3, EZ2. Which shortest route from A to Z does Dijkstra give?",["A–B–C–Z","A–D–C–Z","A–D–E–Z","A–D–B–E–Z"],1,"Từ A chốt D ở 2, cập nhật B và C về 3. Qua C đến Z mất 6. Qua E tốt nhất là 6+2=8."],
  [28,"11.1","easy","root","Root 4 has children 1,5,9. Vertex 5 has children 6,7,8. Which is an ancestor of 8 but not its parent?",["4","5","7","1"],0,"Đường từ gốc là 4 → 5 → 8. Đỉnh 5 là cha trực tiếp, còn 4 là ông của 8."],
  [29,"11.1","hard","arity","Which values of m≥2 permit a full m-ary tree with 76 leaves and height exactly 3 (root at level 0)?",["6 and 16 only","4 and 6 only","16 and 26 only","6 only"],0,"Với i đỉnh trong, (m−1)i=75. Cần i≥3 và m³≥76 nên chỉ còn (m,i)=(6,15),(16,5). Số đỉnh trong theo tầng có thể là (1,6,8) hoặc (1,1,3)."],
  [29,"11.2","medium","prefix","Given e=00, s=01, t=10, a=11, decode 10001101.",["seat","east","eats","teas"],3,"Đọc từng cặp 10, 00, 11, 01 tương ứng t, e, a, s."],
  [30,"11.3","medium","postfix","Evaluate postfix 3 2 × 2 ↑ 5 3 − 8 4 / × − where ↑ means exponentiation.",["36","4","32","28"],2,"Vế trái là (3×2)²=36. Vế phải là (5−3)×(8/4)=4. Phép trừ cuối cho 32."],
  [31,"11.4","hard","bfs","For undirected edges ab,ai,ib,if,bf,bc,cd,ce,de, BFS starts at a and scans neighbors alphabetically. Who discovers f and at what distance from a?",["i at 2","b at 2","b at 1","i at 3"],1,"Từ a đưa b rồi i vào hàng đợi. Xử lý b trước nên đánh dấu f ở khoảng cách 2 trước khi xét i."],
  [31,"11.5","hard","kruskal","Kruskal scans AB1, BC2, AC3, CD4, BD5, AD6 on four vertices. What is the first rejected edge and final tree weight?",["AC, 7","CD, 6","AC, 8","BD, 7"],0,"Chọn AB và BC. AC khép tam giác nên bị bỏ. CD nối đỉnh cuối, tổng 1+2+4=7."]
];

const topics = new Map(FE_TOPICS.map(t => [t.code,t]));
export const NOTEBOOK = rows.map(([photo,code,difficulty,family,question,options,answer,explanation]) => {
  const {topic,chapter} = topics.get(code);
  return {id:'note_'+family,topic,chapter,family,photo,difficulty,question,options,answer,explanation,
    origin:'self_authored',originLabel:'Theo vở · ảnh '+photo,questionType:'single',
    rosenRef:'Rosen 7e §'+code,verifiedAnswer:answer,verificationStatus:'verified'};
});
