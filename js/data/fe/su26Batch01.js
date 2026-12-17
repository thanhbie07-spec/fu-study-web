/**
 * Đề SU26 B5 FE — Lô 1 (Q01–Q10)
 */

export const SU26_BATCH_01_QUESTIONS = [
  {
    id: 'fe_su26_q01',
    stableId: 'FE-SU26-B5-Q01',
    examCode: 'SU26-B5',
    sourceNumber: 1,
    sourceImage: './assets/fe/sources/su26_b5/Q01.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 1,
    topic: '1.1 Propositional Logic',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Given the propositions<br>$p =$ “You pass this course”<br>$q =$ “Your average grade is above 5”<br>$r =$ “You turn in assignment by the deadline”<br>Express the following sentence into a logical expression:<br><em>“You turned in the assignment by the deadline and have an average grade above 5, but you still did not pass this course.”</em><br>(i) $q \\land r \\land \\neg p$<br>(ii) $q \\land r \\to \\neg p$<br>(iii) $p \\land r \\land \\neg q$<br>(iv) $\\neg p \\to (\\neg q \\lor \\neg r)$',
    options: [
      '(i)',
      '(ii)',
      '(iii)',
      '(iv)',
      'None of the other choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 1.1, Propositional Logic (Def. 1–4), trang in 2–6 (PDF p.23–27)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>1.1 Propositional Logic</em> (Chương 1).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>1.1 Propositional Logic</code> (Chương 1 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Trong logic mệnh đề, các liên từ “and” và “but” đều biểu diễn phép hội ($\\land$), còn phủ định biểu diễn bằng $\\neg$.<br><br>1. Nộp bài đúng hạn: $r$; điểm trung bình trên 5: $q$; không qua môn: $\\neg p$.<br>2. Kết hợp bằng phép hội: $r \\land q \\land \\neg p \\equiv q \\land r \\land \\neg p$, khớp với <code>(i)</code>.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>(i)</code>. Loại trừ các nhiễu: <code>(ii)</code> dùng phép kéo theo $\\to$ (sai vì câu khẳng định cả 3 sự kiện cùng xảy ra); <code>(iii)</code> đảo dấu $p$ và $q$.<br><strong>⑤ Kết luận:</strong> Chọn <code>(i)</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra nhanh bằng bảng chân trị rút gọn hoặc thử 1 bộ giá trị phản ví dụ; với lượng từ, luôn kiểm tra miền giá trị ($\\mathbb{Z}$, $\\mathbb{R}$, người) và điều kiện phân biệt ($x \\ne y$) nếu cần.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 1.1, Propositional Logic (Def. 1–4), trang in 2–6 (PDF p.23–27)."
  },
  {
    id: 'fe_su26_q02',
    stableId: 'FE-SU26-B5-Q02',
    examCode: 'SU26-B5',
    sourceNumber: 2,
    sourceImage: './assets/fe/sources/su26_b5/Q02.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 1,
    topic: '1.1 Propositional Logic',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Find the value of the expression<br>$$(101101 \\lor 110001) \\oplus 001101$$',
    options: [
      '101100',
      '110000',
      '001101',
      '111101',
      'None of the other choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 1,
    answer: 1,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 1.1, Bit Operations (Def. 7 & Ex. 19), trang in 11–12 (PDF p.32–33)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>1.1 Propositional Logic</em> (Chương 1).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>1.1 Propositional Logic</code> (Chương 1 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Phép OR ($\\lor$) cho <code>1</code> nếu có ít nhất một bit bằng <code>1</code>; phép XOR ($\\oplus$) cho <code>1</code> nếu hai bit khác nhau.<br><br>1. $101101 \\lor 110001 = 111101$.<br>2. $111101 \\oplus 001101 = 110000$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>110000</code>. Loại trừ các nhiễu: <code>111101</code> là kết quả trước khi XOR; <code>101100</code> nhầm ở 2 bit đầu.<br><strong>⑤ Kết luận:</strong> Chọn <code>110000</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra nhanh bằng bảng chân trị rút gọn hoặc thử 1 bộ giá trị phản ví dụ; với lượng từ, luôn kiểm tra miền giá trị ($\\mathbb{Z}$, $\\mathbb{R}$, người) và điều kiện phân biệt ($x \\ne y$) nếu cần.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 1.1, Bit Operations (Def. 7 & Ex. 19), trang in 11–12 (PDF p.32–33)."
  },
  {
    id: 'fe_su26_q03',
    stableId: 'FE-SU26-B5-Q03',
    examCode: 'SU26-B5',
    sourceNumber: 3,
    sourceImage: './assets/fe/sources/su26_b5/Q03.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 1,
    topic: '1.3 Propositional Equivalences',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Which of the following compound propositions are tautologies?<br>(i) $(p \\oplus q) \\longrightarrow (p \\lor q)$<br>(ii) $(p \\lor q) \\longrightarrow (p \\oplus q)$',
    options: [
      'Only (i)',
      'Both (i) and (ii)',
      'Only (ii)',
      'None of them is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 1.3, Tautology (Def. 1), trang in 25–26 (PDF p.46–47); Section 1.1, Table 4 (XOR), trang in 6 (PDF p.27)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>1.3 Propositional Equivalences</em> (Chương 1).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>1.3 Propositional Equivalences</code> (Chương 1 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Hằng đúng (tautology) là mệnh đề luôn nhận giá trị <code>T</code> với mọi bộ chân trị.<br><br>1. Xét <code>(i)</code>: Nếu $p \\oplus q$ đúng thì có đúng một trong hai biến là <code>T</code>, suy ra $p \\lor q$ chắc chắn là <code>T</code>. Vậy <code>(i)</code> luôn đúng.<br>2. Xét <code>(ii)</code>: Khi $p = \\text{T}, q = \\text{T}$ thì $p \\lor q = \\text{T}$ nhưng $p \\oplus q = \\text{F}$, nên phép kéo theo cho <code>F</code>.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>Only (i)</code>. Loại trừ các nhiễu: Chỉ có <code>(i)</code> là hằng đúng.<br><strong>⑤ Kết luận:</strong> Chọn <code>Only (i)</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra nhanh bằng bảng chân trị rút gọn hoặc thử 1 bộ giá trị phản ví dụ; với lượng từ, luôn kiểm tra miền giá trị ($\\mathbb{Z}$, $\\mathbb{R}$, người) và điều kiện phân biệt ($x \\ne y$) nếu cần.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 1.3, Tautology (Def. 1), trang in 25–26 (PDF p.46–47); Section 1.1, Table 4 (XOR), trang in 6 (PDF p.27)."
  },
  {
    id: 'fe_su26_q04',
    stableId: 'FE-SU26-B5-Q04',
    examCode: 'SU26-B5',
    sourceNumber: 4,
    sourceImage: './assets/fe/sources/su26_b5/Q04.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 1,
    topic: '1.4 Predicates and Quantifiers',
    difficulty: 'medium',
    diagramId: null,
    cropImage: null,
    question:
      'Which of the following statements are <strong>TRUE</strong>, where $x$ represents an integer?<br>(M) $\\exists x\\, [(x > 0) \\land (x^3 < 1)]$<br>(N) $\\forall x\\, [(x > 0) \\lor (x^3 < 0)]$',
    options: [
      'None of the other choices is correct',
      'Only (M) is True',
      'Only (N) is True',
      'Both (M), (N) are True'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 1.4, Quantifiers (Def. 1–2 & Table 1), trang in 41–44 (PDF p.62–65)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>1.4 Predicates and Quantifiers</em> (Chương 1).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>1.4 Predicates and Quantifiers</code> (Chương 1 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Miền giá trị là tập số nguyên $\\mathbb{Z}$.<br><br>1. Xét <code>(M)</code>: Với $x \\in \\mathbb{Z}$ và $x > 0$, ta có $x \\ge 1 \\implies x^3 \\ge 1$, nên không tồn tại $x$ để $x^3 < 1$. Vậy <code>(M)</code> sai.<br>2. Xét <code>(N)</code>: Chọn phản ví dụ $x = 0$: cả $0 > 0$ và $0^3 < 0$ đều sai. Vậy <code>(N)</code> sai.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>None of the other choices is correct</code>. Loại trừ các nhiễu: Vì cả hai đều sai nên chọn <code>None of the other choices is correct</code>.<br><strong>⑤ Kết luận:</strong> Chọn <code>None of the other choices is correct</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra nhanh bằng bảng chân trị rút gọn hoặc thử 1 bộ giá trị phản ví dụ; với lượng từ, luôn kiểm tra miền giá trị ($\\mathbb{Z}$, $\\mathbb{R}$, người) và điều kiện phân biệt ($x \\ne y$) nếu cần.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 1.4, Quantifiers (Def. 1–2 & Table 1), trang in 41–44 (PDF p.62–65)."
  },
  {
    id: 'fe_su26_q05',
    stableId: 'FE-SU26-B5-Q05',
    examCode: 'SU26-B5',
    sourceNumber: 5,
    sourceImage: './assets/fe/sources/su26_b5/Q05.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 1,
    topic: '1.4 Predicates and Quantifiers',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Let<br>$C(x) =$ “$x$ is a student”,<br>$D(x) =$ “$x$ studies Discrete Mathematics”,<br>where the domain of $x$ consists of all people.<br>Translate the sentence into a logical expression:<br><strong>“Every student studies Discrete Mathematics”</strong><br>(i) $\\forall x\\, (C(x) \\to D(x))$<br>(ii) $\\forall x\\, (C(x) \\land D(x))$<br>(iii) $\\exists x\\, (C(x) \\to D(x))$<br>(iv) $\\exists x\\, (C(x) \\land D(x))$',
    options: [
      '(i)',
      '(ii)',
      '(iii)',
      '(iv)'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 1.4, Translating from English into Logical Expressions (Ex. 23), trang in 48–49 (PDF p.69–70)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>1.4 Predicates and Quantifiers</em> (Chương 1).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>1.4 Predicates and Quantifiers</code> (Chương 1 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Khi giới hạn miền của lượng từ phổ quát $\\forall x$ trên toàn bộ con người, ta dùng phép kéo theo $\\to$.<br>“Mọi sinh viên đều học Toán rời rạc” nghĩa là với mọi người $x$, nếu $x$ là sinh viên thì $x$ học Toán rời rạc: $\\forall x\\,(C(x) \\to D(x))$, tức <code>(i)</code>.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>(i)</code>. Loại trừ các nhiễu: <code>(ii)</code> nói mọi người đều là sinh viên và đều học Toán rời rạc; <code>(iii)</code>, <code>(iv)</code> dùng lượng từ tồn tại $\\exists$.<br><strong>⑤ Kết luận:</strong> Chọn <code>(i)</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra nhanh bằng bảng chân trị rút gọn hoặc thử 1 bộ giá trị phản ví dụ; với lượng từ, luôn kiểm tra miền giá trị ($\\mathbb{Z}$, $\\mathbb{R}$, người) và điều kiện phân biệt ($x \\ne y$) nếu cần.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 1.4, Translating from English into Logical Expressions (Ex. 23), trang in 48–49 (PDF p.69–70)."
  },
  {
    id: 'fe_su26_q06',
    stableId: 'FE-SU26-B5-Q06',
    examCode: 'SU26-B5',
    sourceNumber: 6,
    sourceImage: './assets/fe/sources/su26_b5/Q06.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 1,
    topic: '1.5 Nested Quantifiers',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Translate the sentence into a logical expression with the domain consisting of all real numbers:<br>“The quotient of any two positive real numbers is also positive”<br>(i) $\\forall x \\forall y \\left((x > 0) \\land (y > 0) \\longrightarrow \\left(\\dfrac{x}{y} > 0\\right)\\right)$<br>(ii) $\\forall x \\forall y \\left((x > 0) \\land (y > 0) \\land \\left(\\dfrac{x}{y} > 0\\right)\\right)$<br>(iii) $(x > 0) \\land (y > 0) \\longrightarrow \\left(\\dfrac{x}{y} > 0\\right)$<br>(iv) $\\exists x \\exists y \\left((x > 0) \\land (y > 0) \\longrightarrow \\left(\\dfrac{x}{y} > 0\\right)\\right)$',
    options: [
      '(iv)',
      '(ii)',
      '(iii)',
      '(i)',
      'None of the other choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 3,
    answer: 3,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 1.5, Nested Quantifiers (Ex. 9), trang in 61–62 (PDF p.82–83)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>1.5 Nested Quantifiers</em> (Chương 1).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>1.5 Nested Quantifiers</code> (Chương 1 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Phép dịch câu “với mọi cặp số thỏa điều kiện” trên miền $\\mathbb{R}$ dùng $\\forall x \\forall y\\, (P(x, y) \\to Q(x, y))$.<br>Với mọi số thực $x, y$, nếu $x > 0$ và $y > 0$ thì $x/y > 0$, khớp với <code>(i)</code>.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>(i)</code>. Loại trừ các nhiễu: <code>(ii)</code> sai vì dùng $\\land$ (khẳng định mọi số thực đều dương); <code>(iii)</code> thiếu lượng từ; <code>(iv)</code> dùng $\\exists$.<br><strong>⑤ Kết luận:</strong> Chọn <code>(i)</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra nhanh bằng bảng chân trị rút gọn hoặc thử 1 bộ giá trị phản ví dụ; với lượng từ, luôn kiểm tra miền giá trị ($\\mathbb{Z}$, $\\mathbb{R}$, người) và điều kiện phân biệt ($x \\ne y$) nếu cần.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 1.5, Nested Quantifiers (Ex. 9), trang in 61–62 (PDF p.82–83)."
  },
  {
    id: 'fe_su26_q08',
    stableId: 'FE-SU26-B5-Q08',
    examCode: 'SU26-B5',
    sourceNumber: 8,
    sourceImage: './assets/fe/sources/su26_b5/Q08.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 1,
    topic: '1.6 Rules of Inference',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Recall some rules of inference:<table style="border-collapse:collapse; margin:8px 0;"><thead><tr><th style="border:1px solid var(--border); padding:4px 10px; text-align:left;">Rule</th><th style="border:1px solid var(--border); padding:4px 10px; text-align:left;">Tautology</th></tr></thead><tbody><tr><td style="border:1px solid var(--border); padding:4px 10px;">Modus ponens</td><td style="border:1px solid var(--border); padding:4px 10px;">$p \\land (p \\to q) \\to q$</td></tr><tr><td style="border:1px solid var(--border); padding:4px 10px;">Modus tollens</td><td style="border:1px solid var(--border); padding:4px 10px;">$\\neg q \\land (p \\to q) \\to \\neg p$</td></tr><tr><td style="border:1px solid var(--border); padding:4px 10px;">Hypothetical syllogism</td><td style="border:1px solid var(--border); padding:4px 10px;">$(p \\to q) \\land (q \\to r) \\to (p \\to r)$</td></tr><tr><td style="border:1px solid var(--border); padding:4px 10px;">Disjunctive syllogism</td><td style="border:1px solid var(--border); padding:4px 10px;">$[(p \\lor q) \\land \\neg p] \\to q$</td></tr></tbody></table>Determine the rule used in the argument:<br><em>“If I wake up early then I will read a book. I woke up early today. Therefore I will read a book.</em>',
    options: [
      'Modus ponens',
      'Modus tollens',
      'Hypothetical syllogism',
      'Disjunctive syllogism',
      'None of the other choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 1.6, Rules of Inference (Table 1 & Ex. 1), trang in 72 (PDF p.93)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>1.6 Rules of Inference</em> (Chương 1).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>1.6 Rules of Inference</code> (Chương 1 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Quy tắc khẳng định (Modus ponens): từ $p \\to q$ và $p$, suy ra $q$.<br>Đặt $p$: “I wake up early”, $q$: “I will read a book”. Lập luận có dạng $p \\to q$ và $p$, kết luận $q$ $\\Rightarrow$ <code>Modus ponens</code>.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>Modus ponens</code>. Loại trừ các nhiễu: Modus tollens cần $\\neg q$; Hypothetical syllogism nối hai kéo theo; Disjunctive syllogism dùng phép tuyển $\\lor$.<br><strong>⑤ Kết luận:</strong> Chọn <code>Modus ponens</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra nhanh bằng bảng chân trị rút gọn hoặc thử 1 bộ giá trị phản ví dụ; với lượng từ, luôn kiểm tra miền giá trị ($\\mathbb{Z}$, $\\mathbb{R}$, người) và điều kiện phân biệt ($x \\ne y$) nếu cần.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 1.6, Rules of Inference (Table 1 & Ex. 1), trang in 72 (PDF p.93)."
  },
  {
    id: 'fe_su26_q09',
    stableId: 'FE-SU26-B5-Q09',
    examCode: 'SU26-B5',
    sourceNumber: 9,
    sourceImage: './assets/fe/sources/su26_b5/Q09.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 2,
    topic: '2.1 Sets',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Find the cardinality of the set<br>$\\{1, \\{1\\}, 1, 3, \\{1, 3\\}\\}$',
    options: [
      '2',
      '3',
      '5',
      '4',
      'None of the other choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 3,
    answer: 3,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 2.1, Cardinality of Sets (Def. 5 & Ex. 11), trang in 120–121 (PDF p.141–142)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>2.1 Sets</em> (Chương 2).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>2.1 Sets</code> (Chương 2 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Lực lượng $|S|$ là số phần tử <strong>phân biệt</strong> của tập $S$; phần tử lặp chỉ tính một lần, và $1 \\ne \\{1\\}$.<br>Các phần tử phân biệt gồm $1$, $\\{1\\}$, $3$, và $\\{1, 3\\}$ $\\Rightarrow$ có <code>4</code> phần tử.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>4</code>. Loại trừ các nhiễu: <code>5</code> là lỗi đếm trùng số $1$; <code>2</code> hoặc <code>3</code> bỏ sót tập con.<br><strong>⑤ Kết luận:</strong> Chọn <code>4</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với chuỗi bit, đặt thẳng hàng các bit theo vị trí $1..n$; với hàm số, kiểm tra tính đơn ánh bằng phản ví dụ $f(a)=f(b)$ và toàn ánh bằng cách giải $f(x)=y$.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 2.1, Cardinality of Sets (Def. 5 & Ex. 11), trang in 120–121 (PDF p.141–142)."
  },
  {
    id: 'fe_su26_q10',
    stableId: 'FE-SU26-B5-Q10',
    examCode: 'SU26-B5',
    sourceNumber: 10,
    sourceImage: './assets/fe/sources/su26_b5/Q10.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 2,
    topic: '2.2 Set Operations',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Let $U = \\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$. Find the bit string representation of the subset $\\{2, 5, 7, 9\\}$.',
    options: [
      '1001010100',
      '0101010010',
      '1011010101',
      '0100101010',
      'None of the other choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 3,
    answer: 3,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 2.2, Computer Representation of Sets (Ex. 18), trang in 134 (PDF p.155)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>2.2 Set Operations</em> (Chương 2).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>2.2 Set Operations</code> (Chương 2 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Bit thứ $i$ (từ trái sang phải, $i = 1..10$) bằng <code>1</code> nếu $i$ thuộc tập hợp và <code>0</code> nếu ngược lại.<br>Bật bit <code>1</code> tại các vị trí $2, 5, 7, 9$ $\\Rightarrow$ <code>0100101010</code>.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>0100101010</code>. Loại trừ các nhiễu: <code>1001010100</code> ứng với $\\{1,4,6,8\\}$; <code>0101010010</code> ứng với $\\{2,4,6,9\\}$.<br><strong>⑤ Kết luận:</strong> Chọn <code>0100101010</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với chuỗi bit, đặt thẳng hàng các bit theo vị trí $1..n$; với hàm số, kiểm tra tính đơn ánh bằng phản ví dụ $f(a)=f(b)$ và toàn ánh bằng cách giải $f(x)=y$.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 2.2, Computer Representation of Sets (Ex. 18), trang in 134 (PDF p.155)."
  }
];

export const SU26_BATCH_01_SLOTS = [
  ...SU26_BATCH_01_QUESTIONS.slice(0, 6).map((q) => ({
    slotNumber: q.sourceNumber,
    sourceKey: q.stableId,
    sourceImage: q.sourceImage,
    sourceAnswer: null,
    status: 'ready',
    questionId: q.id
  })),
  {
    slotNumber: 7,
    sourceKey: 'FE-SU26-B5-Q07',
    sourceImage: './assets/fe/sources/su26_b5/Q07.webp',
    sourceAnswer: null,
    status: 'pending',
    auditStatus: 'AMBIGUOUS',
    label: 'Gây tranh cãi (Ambiguous)',
    chapter: 1,
    topic: '1.5 Nested Quantifiers',
    reason:
      'Ảnh nguồn SU26 không in khóa đáp án. Câu lấy từ Rosen 7th Ed. Sec. 1.5 Ex. 7(e) (in 65 / PDF p.86) & đáp án sau sách S-7 (PDF p.956) dịch ∃x∃z∀y(T(x,y) ↔ T(z,y)) là “two students...” dù bỏ sót x ≠ y (erratum Rosen) → chọn (i); nhưng theo logic vị từ chặt chẽ (và Rosen Ex. 5(f), 7(d) cùng trang) bắt buộc có x ≠ y → chọn None of the other choices is correct. Tạm loại khỏi mẫu số điểm để tránh sai lệch ôn thi.'
  },
  ...SU26_BATCH_01_QUESTIONS.slice(6).map((q) => ({
    slotNumber: q.sourceNumber,
    sourceKey: q.stableId,
    sourceImage: q.sourceImage,
    sourceAnswer: null,
    status: 'ready',
    questionId: q.id
  }))
];
