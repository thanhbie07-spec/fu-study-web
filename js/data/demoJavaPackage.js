export const DEMO_JAVA_PACKAGE = {
  schemaVersion: 1,
  format: 'fu-study-subject-package',
  subject: {
    id: 'DEMO-JAVA',
    code: 'DEMO-JAVA',
    name: 'Java căn bản — Minh họa',
    version: '1.0.0',
    description: 'Gói dữ liệu minh họa phục vụ kiểm thử đa môn (không phải đề cương chính thức).',
    isDemo: true
  },
  modules: [
    {
      id: 'BASICS',
      code: 'Cơ bản',
      name: 'Biến & Vòng lặp (Minh họa)',
      bankId: 'demo-java-basics',
      bankVersion: 1,
      hasAlgorithmLab: false,
      chapters: [
        { id: 1, title: 'Phần 1: Biến, kiểu dữ liệu & vòng lặp' }
      ],
      topics: [
        {
          topic: 'J1. Variables & Data Types',
          chapter: 1,
          code: 'J1',
          shortTitle: 'Biến & Kiểu dữ liệu'
        },
        {
          topic: 'J2. Loops & Control Flow',
          chapter: 1,
          code: 'J2',
          shortTitle: 'Vòng lặp & Điều khiển'
        }
      ],
      lessons: [
        {
          topic: 'J1. Variables & Data Types',
          chapter: 1,
          order: 1,
          title: 'J1. Biến & Kiểu dữ liệu nguyên thủy trong Java',
          summary: 'Làm quen với khai báo biến, kiểu số nguyên (int, long), số thực (double) và phép chia nguyên trong Java.',
          objectives: [
            'Phân biệt các kiểu dữ liệu nguyên thủy phổ biến (int, double, boolean, char).',
            'Nhận biết kết quả phép chia số nguyên so với số thực.'
          ],
          glossary: [
            { en: 'int', vi: 'Số nguyên 32-bit', note: 'Lưu giá trị nguyên từ -2^31 đến 2^31 - 1.' },
            { en: 'double', vi: 'Số thực 64-bit', note: 'Lưu số có phần thập phân.' }
          ],
          rules: [
            {
              title: 'Phép chia nguyên (Integer Division)',
              content: 'Khi cả hai toán hạng đều là int (ví dụ 7 / 2), Java trả về phần nguyên là 3 (bỏ phần thập phân).'
            }
          ],
          workedExample: {
            prompt: 'Giá trị của biến x sau lệnh: int x = 9 / 4; là bao nhiêu?',
            steps: [
              'Cả 9 và 4 đều là kiểu int.',
              '9 chia 4 được 2 dư 1; phép chia nguyên chỉ giữ lại phần thương là 2.'
            ],
            conclusion: 'x = 2.'
          },
          commonMistake: {
            mistake: 'Nhầm 7 / 2 cho ra 3.5 khi gán vào int hoặc tính toán giữa hai số int.',
            fix: 'Ép kiểu ít nhất một toán hạng sang double (ví dụ 7.0 / 2) nếu muốn lấy kết quả thập phân.'
          }
        },
        {
          topic: 'J2. Loops & Control Flow',
          chapter: 1,
          order: 2,
          title: 'J2. Vòng lặp for, while và do-while',
          summary: 'Hiểu số lần lặp của for, sự khác biệt giữa while và do-while, cùng từ khóa break.',
          objectives: [
            'Đếm đúng số lần thực thi của vòng lặp for.',
            'Phân biệt vòng lặp kiểm tra điều kiện trước (while) và sau (do-while).'
          ],
          glossary: [
            { en: 'do-while', vi: 'Vòng lặp hậu kiểm', note: 'Thân vòng lặp luôn chạy ít nhất 1 lần.' },
            { en: 'break', vi: 'Thoát vòng lặp', note: 'Dừng ngay vòng lặp hiện tại.' }
          ],
          rules: [
            {
              title: 'Vòng lặp do-while',
              content: 'Khác với while và for, do-while thực thi thân vòng lặp trước rồi mới kiểm tra điều kiện ở cuối.'
            }
          ],
          workedExample: {
            prompt: 'Vòng lặp for (int i = 0; i < 4; i++) chạy bao nhiêu lần?',
            steps: [
              'i nhận các giá trị: 0, 1, 2, 3.',
              'Khi i = 4, điều kiện i < 4 sai nên vòng lặp dừng.'
            ],
            conclusion: 'Tổng cộng chạy 4 lần.'
          },
          commonMistake: {
            mistake: 'Đếm nhầm số lần lặp bị lệch 1 (off-by-one) giữa < và <=.',
            fix: 'Liệt kê 2 giá trị đầu và giá trị cuối của biến đếm để kiểm tra.'
          }
        }
      ],
      questions: [
        {
          id: 1,
          chapter: 1,
          topic: 'J1. Variables & Data Types',
          question: 'What is the size of the primitive `int` data type in Java?',
          options: ['8 bits', '16 bits', '32 bits', '64 bits'],
          answer: 2,
          explanation: 'Trong Java, kiểu nguyên thủy int luôn có kích thước cố định là 32 bits (4 bytes).'
        },
        {
          id: 'idx_1',
          chapter: 1,
          topic: 'J1. Variables & Data Types',
          question: 'Which of the following is a valid variable declaration and initialization in Java?',
          options: [
            'int count = "10";',
            'double price = 19.5;',
            'boolean flag = 1;',
            'char letter = "A";'
          ],
          answer: 1,
          explanation: 'double price = 19.5; là khai báo hợp lệ. int không nhận chuỗi, boolean chỉ nhận true/false, char dùng nháy đơn.'
        },
        {
          id: 2,
          chapter: 1,
          topic: 'J1. Variables & Data Types',
          question: 'What is the result of the integer expression `7 / 2` in Java?',
          options: ['3.5', '3', '4', '1'],
          answer: 1,
          explanation: 'Vì cả 7 và 2 đều là int, Java thực hiện phép chia nguyên và trả về 3.'
        },
        {
          id: 3,
          chapter: 1,
          topic: 'J2. Loops & Control Flow',
          question: 'How many times does the loop `for (int i = 0; i < 4; i++)` execute its body?',
          options: ['3', '4', '5', '0'],
          answer: 1,
          explanation: 'Biến i chạy qua các giá trị 0, 1, 2, 3 nên thân vòng lặp thực thi đúng 4 lần.'
        },
        {
          id: 4,
          chapter: 1,
          topic: 'J2. Loops & Control Flow',
          question: 'Which loop in Java is guaranteed to execute its body at least once?',
          options: ['for', 'while', 'do-while', 'enhanced for-each'],
          answer: 2,
          explanation: 'Vòng lặp do-while kiểm tra điều kiện sau khi chạy thân vòng lặp, nên luôn chạy tối thiểu 1 lần.'
        },
        {
          id: 5,
          chapter: 1,
          topic: 'J2. Loops & Control Flow',
          question: 'Which keyword immediately exits the nearest enclosing loop in Java?',
          options: ['continue', 'return', 'break', 'exit'],
          answer: 2,
          explanation: 'Từ khóa break dùng để thoát ngay lập tức khỏi vòng lặp (hoặc switch) gần nhất.'
        }
      ],
      flashcards: [
        {
          id: 'dj_fc_1',
          chapter: 1,
          topic: 'J1. Variables & Data Types',
          type: 'Định nghĩa',
          front: 'Kích thước của kiểu int và double trong Java?',
          back: 'int là 32-bit (số nguyên), double là 64-bit (số thực).',
          example: 'int age = 20; double gpa = 8.5;'
        },
        {
          id: 'dj_fc_2',
          chapter: 1,
          topic: 'J1. Variables & Data Types',
          type: 'Quy tắc',
          front: 'Kết quả của 7 / 2 trong Java là gì?',
          back: 'Bằng 3 (phép chia nguyên bỏ phần thập phân).',
          example: '7.0 / 2 cho kết quả 3.5.'
        },
        {
          id: 'dj_fc_3',
          chapter: 1,
          topic: 'J2. Loops & Control Flow',
          type: 'So sánh',
          front: 'Khác biệt chính giữa while và do-while?',
          back: 'while kiểm tra điều kiện trước; do-while chạy thân trước rồi mới kiểm tra điều kiện (chạy ít nhất 1 lần).',
          example: 'do { ... } while (cond);'
        },
        {
          id: 'dj_fc_4',
          chapter: 1,
          topic: 'J2. Loops & Control Flow',
          type: 'Từ khóa',
          front: 'Phân biệt break và continue trong vòng lặp?',
          back: 'break thoát hẳn vòng lặp; continue bỏ qua phần còn lại của lượt hiện tại để sang lượt tiếp theo.',
          example: 'if (x == 0) break;'
        }
      ],
      examConfigs: [
        {
          key: 'java_basics_5',
          badge: 'Minh họa',
          tag: 'Tự luyện Java',
          title: 'Đề tự luyện Java căn bản',
          shortBadge: 'Java 5 câu',
          description: '5 câu trộn ngẫu nhiên kiểm tra biến và vòng lặp (10 phút).',
          questionCount: 5,
          minutes: 10,
          selection: { total: 5, shuffle: true },
          accent: 'blue'
        }
      ]
    }
  ]
};
