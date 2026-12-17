/**
 * Báo cáo kiểm duyệt khi mở rộng ngân hàng câu hỏi từ Web_on_thi/index.html (45 câu)
 * kết hợp với bộ gốc fuflex-pt3.html (45 câu).
 * - Đưa vào hoạt động: 34 câu đã xác minh (ID ổn định 'idx_*').
 * - Loại do trùng / gần trùng với fuflex-pt3.html: 9 câu.
 * - Giữ lại chưa đưa vào ngân hàng hoạt động (cần kiểm duyệt): 2 câu.
 */

export const CURATION_REPORT = {
  coreCount: 45,
  importedCount: 34,
  totalActiveCount: 79,
  excludedDuplicates: [
    { sourceId: 'idx:22', matchedCoreId: 8, reason: 'Trùng nội dung ý nghĩa phần tử (i,j) của A^3' },
    { sourceId: 'idx:23', matchedCoreId: 10, reason: 'Trùng nội dung bất biến đồ thị (Graph invariant)' },
    { sourceId: 'idx:24', matchedCoreId: 15, reason: 'Trùng điều kiện chu trình Euler của K_{m,n}' },
    { sourceId: 'idx:26', matchedCoreId: 18, reason: 'Trùng định lý Dirac (bậc >= n/2)' },
    { sourceId: 'idx:28', matchedCoreId: 21, reason: 'Trùng bài toán đồ thị phẳng 20 đỉnh bậc 3 -> 12 miền' },
    { sourceId: 'idx:30', matchedCoreId: 23, reason: 'Trùng bất đẳng thức e <= 2v - 4 cho đồ thị phẳng không tam giác' },
    { sourceId: 'idx:39', matchedCoreId: 36, reason: 'Trùng bài toán duyệt Postorder cây 7 đỉnh a..g' },
    { sourceId: 'idx:40', matchedCoreId: 37, reason: 'Trùng bài toán duyệt Inorder cây 7 đỉnh a..g' },
    { sourceId: 'idx:41', matchedCoreId: 38, reason: 'Trùng biểu thức tiền tố + - * 2 3 5 / 8 4' }
  ],
  heldForReview: [
    {
      sourceId: 'idx:3',
      reason: 'Lời giải ghi chú còn phân vân trọng số cạnh BC ("hoặc 7 nếu cạnh BC=5") trong đồ thị Dijkstra A-Z.'
    },
    {
      sourceId: 'idx:15',
      reason: 'Hình vẽ cut_edges_graph tô đỏ sẵn 2 cạnh cầu (lộ đáp án ngay trên hình) và gần trùng với câu fuflex:11.'
    }
  ]
};
