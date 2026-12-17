import { FE_TOPICS } from './feExams.js';

const items = [
  ['1.3','Which assignment makes (p → q) and (q → p) differ?',
    ['Both true','p true, q false','Both false','No such assignment'],1,
    'Khi p đúng và q sai, chiều thuận sai và chiều đảo đúng. Khi p và q bằng nhau, cả hai chiều đều đúng.'],
  ['1.5','Over the integers, which statement is false?',
    ['∀x ∃y (x + y = 0)','∃y ∀x (xy = 0)','∀x ∃y (y > x)','∃y ∀x (y > x)'],3,
    'Không số nguyên nào lớn hơn chính nó. Với bất kỳ y được chọn, lấy x = y để bác bỏ. Các mệnh đề còn lại lần lượt dùng y = −x, 0 và x + 1.'],
  ['1.6','Given p → q, q → r and ¬r, which conclusion must follow?',
    ['¬p','p','q','p ∨ q'],0,
    'Từ q → r và ¬r suy ra ¬q. Dùng modus tollens lần nữa với p → q suy ra ¬p.'],
  ['2.3','If g ∘ f is injective, what must be true for arbitrary functions f and g with compatible domains?',
    ['g is injective','f is surjective','f is injective','g is surjective'],2,
    'Nếu f(a) = f(b) thì g(f(a)) = g(f(b)), suy ra a = b. Ngoài ảnh của f, g có thể lặp giá trị. Hai hàm cũng không bắt buộc phủ hết tập đích.'],
  ['3.2','Which is a tight asymptotic bound for n log₂ n + n√n?',
    ['Θ(n log n)','Θ(n√n)','Θ(n²)','Θ(√n)'],1,
    'Khi n đủ lớn, log₂ n nhỏ hơn √n. Tổng được chặn giữa n√n và 2n√n.'],
  ['4.5','For h(k) = (3k + 2) mod 11, which key collides with key 4?',
    ['5','7','14','15'],3,
    'Hai khóa chênh 11 có cùng số dư. h(4) = 14 mod 11 = 3 và h(15) = 47 mod 11 = 3.'],
  ['5.1','P(2) is true. For every integer k ≥ 2, P(k) implies P(k + 2). Which set is guaranteed to satisfy P?',
    ['All even integers ≥ 2','All integers ≥ 2','All odd integers ≥ 3','All nonnegative integers'],0,
    'Bắt đầu tại 2 và tăng 2 mỗi lần chỉ đến 2, 4, 6, … Muốn chứng minh cả số lẻ cần thêm mốc 3.'],
  ['5.3','A language starts with the empty string and is closed only under wrapping w as 0w1. Which string is generated?',
    ['0101','0110','000111','1010'],2,
    'Mỗi lần dựng thêm một 0 ở đầu và một 1 ở cuối. Sau ba lượt ta có 000111.'],
  ['5.4','For positive integer n, F(1) returns 1. For n > 1, F(n) returns 1 + F(⌊n/2⌋). How many calls including the first occur for F(31)?',
    ['4','5','6','16'],1,
    'Các đối số lần lượt là 31, 15, 7, 3, 1. Có bốn bước giảm nhưng năm lần gọi.'],
  ['8.3','For n ≥ 4 a power of 2, T(n) = 4T(n/2) + n and T(1) = 1. Which level has the largest total cost, counting the leaves?',
    ['Root','All levels tie','First level below root for all n ≥ 4','Leaf level'],3,
    'Tầng i có 4ⁱ nút, mỗi nút tốn n/2ⁱ. Chi phí tầng bằng n × 2ⁱ, tăng gấp đôi cho tới lá.']
];

export const FE_REASONING = items.map(([code,question,options,answer,explanation])=>{
  const {topic,chapter}=FE_TOPICS.find(t=>t.code===code);
  return {id:'fe_reason_'+code.replace('.','_'),topic,chapter,question,options,answer,
    explanation,origin:'self_authored',originLabel:'Tự luyện suy luận',questionType:'single',
    difficulty:'medium',verifiedAnswer:answer,verificationStatus:'verified',rosenRef:'Rosen 7e §'+code};
});
