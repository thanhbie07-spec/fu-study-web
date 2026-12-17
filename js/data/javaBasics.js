// Locally installable self-study material. IDs are shared with saved attempts.
const units = [
  {
    name:'Số nguyên và biểu thức', term:'Integer division', meaning:'Phép chia nguyên',
    rule:'Khi hai toán hạng là số nguyên, phép chia bỏ phần thập phân về phía 0. Nhân, chia, lấy dư cùng mức ưu tiên và được tính từ trái sang phải.',
    example:'7 / 2 * 3', steps:['7 / 2 cho 3.', 'Nhân 3 với 3 được 9.'],
    error:'Gán kết quả 7 / 2 cho double rồi mong nhận 3.5.', fix:'Đổi một toán hạng thành 7.0 hoặc 2.0 trước khi chia.',
    questions:[
      ['Giá trị của 17 / 5?',3,[2,3.4,4],'17 = 3 × 5 + 2. Thương nguyên là 3.'],
      ['Giá trị của -11 / 4?',-2,[-3,-2.75,2],'Bỏ phần lẻ của −2.75 về phía 0 được −2.'],
      ['Giá trị của 23 % 6?',5,[3,4,6],'23 = 3 × 6 + 5 nên phần dư là 5.'],
      ['Giá trị của 2 + 3 * 4?',14,[20,24,9],'Tính 3 × 4 trước rồi cộng 2.'],
      ['Giá trị của 9 / 2.0?',4.5,[4,5,0],'2.0 có kiểu double nên phép chia giữ phần thập phân.']
    ]
  },
  {
    name:'Điều kiện và logic', term:'Short-circuit evaluation', meaning:'Đánh giá ngắn mạch',
    rule:'Với &&, vế phải chỉ được tính nếu vế trái đúng. Với ||, vế phải chỉ được tính nếu vế trái sai.',
    example:'int x = 0; boolean ok = x != 0 && 10 / x > 1; Giá trị ok?',
    steps:['x khác 0 là sai.', 'Bỏ qua phép chia, ok nhận false.'],
    error:'Nhầm = với ==.', fix:'Dùng == khi so sánh hai giá trị int. Dùng = để gán.',
    questions:[
      ['Giá trị của !(3 > 2) || 4 == 4?', 'true',['false','0','1'],'Phủ định đầu tiên cho false. Vế thứ hai đúng nên phép OR cho true.'],
      ['int x = 1; boolean b = true || ++x > 2; Sau đó x bằng bao nhiêu?',1,[2,0,3],'Vế trái đúng nên ++x không chạy.'],
      ['int x = 7; int y = x % 2 == 0 ? 10 : 20; Giá trị y?',20,[10,7,1],'7 chia 2 dư 1 nên chọn nhánh sau dấu hai chấm.'],
      ['Toán tử nào biểu diễn AND ngắn mạch?', '&&',['||','&','!'],'&& có thể bỏ qua vế phải. & với boolean luôn tính cả hai vế.'],
      ['int a = 3; if (a >= 3) a++; else a--; Giá trị cuối của a?',4,[2,3,5],'Điều kiện đúng cả khi bằng 3, nên tăng một lần.']
    ]
  },
  {
    name:'Vòng lặp', term:'Loop counter', meaning:'Biến đếm vòng lặp',
    rule:'Vòng for khởi tạo một lần, kiểm tra điều kiện trước mỗi lượt và cập nhật sau thân vòng lặp. break thoát vòng gần nhất, continue chuyển sang lượt tiếp theo.',
    example:'int s = 0; for (int i = 1; i <= 3; i++) s += i; Giá trị s?',
    steps:['i lần lượt nhận 1, 2 và 3.', 'Tổng 1 + 2 + 3 bằng 6.'],
    error:'Tính cả cận trên khi điều kiện là i < n.', fix:'Ghi giá trị đầu và giá trị cuối thỏa điều kiện.',
    questions:[
      ['for (int i = 2; i < 9; i += 2) { } chạy mấy lượt?',4,[3,5,7],'Các giá trị là 2, 4, 6, 8.'],
      ['int x = 8; while (x > 1) x /= 2; Giá trị cuối của x?',1,[0,2,4],'x giảm từ 8 xuống 4, 2 rồi 1 và dừng.'],
      ['int x = 0; do { x++; } while (false); Giá trị x?',1,[0,2,3],'do chạy thân vòng một lần trước khi kiểm tra điều kiện.'],
      ['int s = 0; for (int i = 1; i <= 4; i++) { if (i == 2) continue; s += i; } Giá trị s?',8,[10,7,1],'Bỏ qua 2 nên tổng là 1 + 3 + 4.'],
      ['int i = 0; while (true) { i++; if (i == 3) break; } Giá trị i?',3,[2,4,0],'break thoát vòng ngay khi i đạt 3.']
    ]
  },
  {
    name:'Mảng một chiều', term:'Array index', meaning:'Chỉ số mảng',
    rule:'Mảng dài n có chỉ số từ 0 đến n − 1. Thuộc tính length là số phần tử. Hai biến có thể cùng tham chiếu một mảng.',
    example:'int[] a = {4, 7, 9}; Giá trị a[a.length - 1]?',
    steps:['Độ dài là 3, chỉ số cuối là 2.', 'Phần tử a[2] bằng 9.'],
    error:'Truy cập a[a.length].', fix:'Dùng a.length - 1 để lấy phần tử cuối khi mảng khác rỗng.',
    questions:[
      ['int[] a = {5, 9, 2}; Giá trị a[1]?',9,[5,2,1],'Chỉ số 1 ứng với phần tử thứ hai.'],
      ['int[] a = new int[6]; Giá trị a.length?',6,[5,7,0],'Mảng được cấp đủ 6 phần tử.'],
      ['int[] a = new int[4]; Giá trị ban đầu của a[3]?',0,[-1,3,4],'Phần tử kiểu int của mảng mới có giá trị mặc định 0.'],
      ['int[] a = {2, 4}; int[] b = a; b[0] = 8; Giá trị a[0]?',8,[2,4,0],'Hai biến trỏ tới cùng một mảng nên thay đổi qua b cũng thấy qua a.'],
      ['int[] a = {3, 5, 2}; int s = 0; for (int v : a) s += v; Giá trị s?',10,[3,8,2],'Vòng for duyệt từng giá trị. Tổng là 3 + 5 + 2.']
    ]
  }
];

const topics = units.map((u,i)=>({
  chapter:i+1, code:'J'+(i+1), topic:'J'+(i+1)+'. '+u.name, shortTitle:u.name
}));
const moduleData = {
  id:'BASIC', code:'BASIC', name:'Java căn bản', bankId:'java-basic-v1', bankVersion:1,
  chapters:topics.map(t=>({id:t.chapter,title:t.shortTitle})), topics,
  lessons:units.map((u,i)=>({
    topic:topics[i].topic, chapter:i+1, order:i+1, title:topics[i].topic, summary:u.rule,
    objectives:['Giải thích '+u.meaning.toLowerCase(), 'Tự tính kết quả đoạn mã'],
    glossary:[{en:u.term,vi:u.meaning,note:u.rule}],
    rules:[{title:'Cách kiểm tra',content:u.fix}],
    workedExample:{prompt:u.example, steps:u.steps.slice(0,-1), conclusion:u.steps.at(-1)},
    commonMistake:{mistake:u.error,fix:u.fix}
  })),
  questions:units.flatMap((u,i)=>u.questions.map(([question,correct,wrong,explanation],j)=>{
    const answer = [2,0,3,1,2,1,3,0,0,2,1,3,2,0,1,3,1,0,2,3][5*i+j];
    const options = wrong.map(String);
    options.splice(answer,0,String(correct));
    return {id:5*i+j+1,topic:topics[i].topic,chapter:i+1,question,answer,options,explanation};
  })),
  flashcards:units.flatMap((u,i)=>[[u.term,u.meaning+'. '+u.rule],[u.example,u.steps.join(' ')]].map(([front,back],j)=>({
    id:'java_'+i+'_'+j, chapter:i+1, topic:topics[i].topic, type:j?'Ví dụ':'Định nghĩa',
    front,back,example:j?u.fix:u.example
  }))),
  examConfigs:[{key:'java10',badge:'Java',tag:'Tự luyện',title:'Kiểm tra Java căn bản',
    shortBadge:'Java 10 câu',description:'10 câu từ bốn chuyên đề', questionCount:10,
    minutes:15,selection:{total:10,shuffle:true},accent:'blue'}]
};

export const JAVA_BASICS = {
  schemaVersion:1,format:'fu-study-subject-package',
  subject:{id:'JAVA-BASIC',code:'JAVA-BASIC',name:'Lập trình Java căn bản',version:'1.0.0',
    description:'Tài liệu tự luyện về biểu thức, điều kiện, vòng lặp và mảng.'},
  modules:[moduleData]
};
