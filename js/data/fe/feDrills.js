// Stable variant numbers are part of saved progress. Append new families only.
export function buildFeDrills(base) {
  const rows = [];
  for (let i = 0; i < 10; i++) {
    const n = i + 3, m = i + 2, a = n + 4;
    function add(key, section, question, value, explanation, distractors = [value-1, value+1, value+2]) {
      const topic = base.find(q => q.topic.startsWith(section+' ')).topic;
      const answer = (i + key.length) % 4;
      const options = distractors.map(String);
      options.splice(answer, 0, String(value));
      const rosenRef = 'Rosen 7th Ed., §' + section;
      rows.push({
        id: 'fe_drill_'+key+'_'+n, family: key, chapter: Number(section.split('.')[0]), topic,
        difficulty: 'easy', origin: 'self_authored', originLabel: 'Tự luyện theo dạng bài',
        isCoreBank: false, questionType: 'single', question, options, answer,
        verifiedAnswer: answer, verificationStatus: 'verified', rosenRef,
        explanation: explanation+'<br><strong>Kết quả</strong> '+value+' · '+rosenRef
      });
    }
    add('truth','1.1',`How many rows are in a complete truth table for ${n} distinct variables?`,2**n,
      `Mỗi biến có hai giá trị độc lập. Nhân 2 tổng cộng ${n} lần, ta được 2^${n} dòng.`,[2**n+1,2**m,2**n-1]);
    add('subset','2.1',`How many nonempty proper subsets does a set of ${n} elements have?`,2**n-2,
      `Có 2^${n} tập con. Loại tập rỗng và chính tập ban đầu nên còn ${2**n} − 2.`);
    add('union','2.2',`If |A| = ${a}, |B| = ${2*n} and |A ∩ B| = ${m}, find |A ∪ B|.`,a+2*n-m,
      `Cộng hai kích thước rồi trừ phần giao bị đếm hai lần. Ta có ${a} + ${2*n} − ${m}.`);
    add('maps','2.3',`How many functions map a three-element set into a set with ${n} elements?`,n**3,
      `Mỗi phần tử trong miền xác định chọn độc lập một trong ${n} ảnh. Có ${n} × ${n} × ${n} cách.`,[n**3-1,n*(n-1)*(n-2),n*n]);
    add('sum','2.4',`Compute the sum of the first ${n} positive multiples of ${m}.`,m*n*(n+1)/2,
      `Đặt ${m} ra ngoài tổng. Tổng từ 1 đến ${n} bằng ${n} × ${n+1} / 2, rồi nhân với ${m}.`);
    add('search','3.1',`A linear search checks ${a} distinct entries from left to right. How many equality tests against entries are made if the key is absent?`,a,
      `Không gặp khóa nên phải kiểm tra cả ${a} phần tử. Điều kiện dừng vòng lặp không so sánh khóa với phần tử.`);
    add('loops','3.3',`For i = 1 through ${a}, a loop prints once for each j = 1 through i. How many prints occur?`,a*(a+1)/2,
      `Lần thứ i in i lần. Cộng 1 đến ${a} bằng ${a} × ${a+1} / 2.`);
    add('mod','4.1',`Find the least nonnegative residue of −${3*a+3} modulo ${a}.`,a-3,
      `Cộng 4 × ${a} vào −${3*a+3} để đưa kết quả vào đoạn từ 0 đến ${a-1}.`,[3,a,a+1]);
    add('binary','4.2',`Convert the binary numeral ${(4*n+1).toString(2)} to decimal.`,4*n+1,
      `Cộng các trọng số ứng với bit 1. Các số hạng là ${[32,16,8,4,2,1].filter(b=>b & (4*n+1)).join(' + ')}.`);
    add('gcd','4.3',`Find gcd(${5*n}, ${8*n}).`,n,
      `Đặt thừa số chung ${n} ra ngoài. Thuật toán Euclid cho 8 mod 5 = 3, 5 mod 3 = 2, 3 mod 2 = 1 nên gcd(8,5) = 1.`);
    add('code','6.1',`A code has two letters from an alphabet of size ${n}, followed by one decimal digit. Repetition is allowed. How many codes exist?`,10*n*n,
      `Hai vị trí đầu đều có ${n} lựa chọn. Chữ số cuối có 10 lựa chọn nên nhân ${n} × ${n} × 10.`,[10*n*m,10*n+1,n*n]);
    add('pairs','6.3',`How many unordered pairs of different people can be selected from ${a} people?`,a*(a-1)/2,
      `Chọn lần lượt có ${a} × ${a-1} cách. Đổi chỗ hai người vẫn là một cặp nên chia 2.`);
    add('recur','8.1',`If a₀ = ${n} and each term is twice the preceding term plus 1, find a₃.`,8*n+7,
      `Thay lần lượt vào truy hồi. Ba số tiếp theo là ${2*n+1}, ${4*n+3}, ${8*n+7}.`);
    add('bipartite','10.2',`How many edges are in the complete bipartite graph with parts of sizes ${n} and ${a}?`,n*a,
      `Mỗi đỉnh trong nhóm ${n} đỉnh nối với cả ${a} đỉnh nhóm kia. Đếm từ một phía nên không chia đôi.`);
    add('matrix','10.3',`A simple undirected graph has ${a} edges. How many ones occur in its adjacency matrix?`,2*a,
      `Mỗi cạnh uv tạo hai ô bằng 1 ở (u,v) và (v,u). Có ${a} cạnh và không có khuyên.`);
    add('forest','10.4',`An undirected forest has ${3*a} vertices and ${n} connected components. How many edges does it have?`,3*a-n,
      `Mỗi thành phần là cây nên số cạnh ít hơn số đỉnh một đơn vị. Tổng số cạnh bằng ${3*a} − ${n}.`);
    add('leaves','11.1',`A full ternary rooted tree has ${n} internal vertices. How many leaves are there?`,2*n+1,
      `Đếm theo nút cha có ${3*n} cạnh, nên có ${3*n+1} đỉnh. Trừ ${n} đỉnh trong để lấy số lá.`);
    add('span','11.4',`A connected simple graph has ${a} vertices and ${2*a+n} edges. How many edges must be removed to leave a spanning tree?`,a+n+1,
      `Cây khung giữ ${a} đỉnh nên có ${a-1} cạnh. Số cạnh bỏ đi bằng ${2*a+n} − ${a-1}.`);
  }
  return rows;
}
