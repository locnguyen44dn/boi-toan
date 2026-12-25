// Trắc nghiệm chỉ tay (docs/quy-tac.md §13). Diễn giải tích cực, không phán tuổi thọ/bệnh tật.
// svg: đường mẫu nhỏ trong thẻ lựa chọn (viewBox 0 0 64 40)
export const BUOC = [
  {
    key: 'hinh', line: null, ten: 'Hình dáng bàn tay', hoi: 'Bàn tay bạn giống kiểu nào nhất?',
    opts: [
      { v: 'kim', ten: 'Vuông vức', mo: 'Lòng vuông, ngón ngay ngắn', svg: 'M14 34V10h36v24z', kq: ['Bàn tay Kim', 'Bạn nguyên tắc, cương nghị, làm việc có kế hoạch và rất đáng tin cậy.'] },
      { v: 'moc', ten: 'Thon dài', mo: 'Ngón dài, khớp xương rõ', svg: 'M22 36V6M32 36V4M42 36V6', kq: ['Bàn tay Mộc', 'Bạn ham hiểu biết, nhân hậu, có chí phát triển và tư duy sâu sắc.'] },
      { v: 'thuy', ten: 'Tròn, mềm', mo: 'Đầy đặn, mềm mại', svg: 'M32 6a16 15 0 1 0 .1 0', kq: ['Bàn tay Thủy', 'Bạn nhạy cảm, giàu trực giác, giao tiếp khéo và dễ thích nghi.'] },
      { v: 'hoa', ten: 'Đầu ngón nhọn', mo: 'Thon, gân hơi lộ', svg: 'M20 36L24 6M32 36V3M40 36L44 6', kq: ['Bàn tay Hỏa', 'Bạn nhiệt huyết, nhanh nhạy, thích hành động và sáng tạo.'] },
      { v: 'tho', ten: 'Dày, chắc', mo: 'Lòng dày, ngón ngắn', svg: 'M12 36V14h40v22z', kq: ['Bàn tay Thổ', 'Bạn thực tế, điềm đạm, chăm chỉ — người khác dễ đặt niềm tin vào bạn.'] },
    ],
  },
  {
    key: 'sinh', line: 'sinh', ten: 'Đường Sinh đạo', hoi: 'Đường cong ôm quanh gốc ngón cái trông thế nào?',
    note: 'Sinh đạo ngắn KHÔNG có nghĩa là đoản thọ — đường này nói về sinh lực và nếp sống.',
    opts: [
      { v: 'dai', ten: 'Dài, sâu, cong rộng', svg: 'M50 4C20 10 14 26 30 38', kq: 'Sinh lực dồi dào, nhiệt huyết, sức bền tốt.' },
      { v: 'ngan', ten: 'Ngắn hoặc mờ', svg: 'M50 4C34 8 28 14 28 20', kq: 'Năng lượng lên xuống theo giai đoạn — hãy giữ nhịp nghỉ ngơi đều đặn.' },
      { v: 'hep', ten: 'Cong hẹp, sát ngón cái', svg: 'M50 4C40 12 40 26 46 38', kq: 'Thận trọng, thích sự ổn định và an toàn.' },
      { v: 'dut', ten: 'Đứt đoạn', svg: 'M50 4C32 8 26 16 26 20M28 26C28 32 30 36 32 38', kq: 'Cuộc sống có những bước ngoặt, thay đổi môi trường sống — mỗi lần đổi là một lần làm mới.' },
      { v: 'chac', ten: 'Chẻ nhánh ở cuối', svg: 'M50 4C22 10 18 26 30 34M30 34L24 39M30 34L36 39', kq: 'Thích di chuyển, khám phá; về sau vẫn năng động.' },
      { v: 'kep', ten: 'Có đường phụ song song', svg: 'M50 4C20 10 14 26 30 38M54 8C28 14 22 26 36 38', kq: 'Có hậu thuẫn tốt từ gia đình, bạn bè; sức bền cao.' },
    ],
  },
  {
    key: 'tri', line: 'tri', ten: 'Đường Trí đạo', hoi: 'Đường ngang giữa lòng bàn tay (trí tuệ) trông thế nào?',
    opts: [
      { v: 'thang', ten: 'Dài, thẳng', svg: 'M6 20H58', kq: 'Tư duy logic, phân tích tốt, tập trung cao.' },
      { v: 'cong', ten: 'Cong xuống', svg: 'M6 14C26 14 44 22 56 36', kq: 'Giàu tưởng tượng, sáng tạo, hợp nghệ thuật.' },
      { v: 'ngan', ten: 'Ngắn', svg: 'M6 20H32', kq: 'Quyết đoán, thực tế, thích bắt tay làm ngay.' },
      { v: 'tach', ten: 'Tách rời Sinh đạo ở đầu', svg: 'M14 20H58M4 30C8 34 10 36 12 38', kq: 'Độc lập sớm, dám nghĩ dám làm.' },
      { v: 'chac', ten: 'Chẻ nhánh ở cuối', svg: 'M6 20H44M44 20L58 14M44 20L58 28', kq: 'Đa tài, nhìn vấn đề từ nhiều phía (“chạc nhà văn”).' },
      { v: 'song', ten: 'Đứt hoặc gợn sóng', svg: 'M6 20C12 14 18 26 24 20S36 14 42 20M48 20H58', kq: 'Nhiều ý tưởng, dễ phân tâm — hợp làm việc theo từng chặng ngắn.' },
    ],
  },
  {
    key: 'tam', line: 'tam', ten: 'Đường Tâm đạo', hoi: 'Đường ngang trên cùng (tình cảm) kết thúc ở đâu, trông thế nào?',
    opts: [
      { v: 'giua', ten: 'Dài, kết thúc giữa ngón trỏ và giữa', svg: 'M58 26C40 24 22 18 16 8', kq: 'Tình cảm cân bằng, chân thành, biết cho và nhận.' },
      { v: 'tro', ten: 'Cong lên dưới ngón trỏ', svg: 'M58 28C36 26 18 20 10 6', kq: 'Lý tưởng hoá tình yêu, chung thuỷ, tận tâm.' },
      { v: 'ngon-giua', ten: 'Kết thúc dưới ngón giữa', svg: 'M58 26C44 24 32 18 28 8', kq: 'Thực tế trong tình cảm, coi trọng bản thân.' },
      { v: 'thang', ten: 'Thẳng, ngắn', svg: 'M58 22H30', kq: 'Kín đáo, ít biểu lộ nhưng tình cảm bền bỉ.' },
      { v: 'chac', ten: 'Chẻ nhánh ở đầu', svg: 'M58 26C40 24 28 20 22 14M22 14L16 6M22 14L12 16', kq: 'Hài hoà lý trí và cảm xúc, dễ mến.' },
      { v: 'nhanh', ten: 'Đứt hoặc nhiều nhánh nhỏ', svg: 'M58 26C48 24 40 22 36 20M30 18C24 14 20 10 18 8M44 23L42 16M36 20L36 14', kq: 'Trải qua nhiều cung bậc cảm xúc, giàu trải nghiệm tình cảm.' },
    ],
  },
  {
    key: 'dinh', line: 'dinh', ten: 'Đường Định mệnh', hoi: 'Đường dọc giữa lòng bàn tay (sự nghiệp) trông thế nào?',
    opts: [
      { v: 'ro', ten: 'Rõ, thẳng lên ngón giữa', svg: 'M32 38V4', kq: 'Định hướng sự nghiệp rõ ràng, kiên định mục tiêu.' },
      { v: 'thaiam', ten: 'Bắt đầu từ mép bàn tay (gò Thái Âm)', svg: 'M50 38C40 28 34 16 32 4', kq: 'Thành công nhờ người khác, công chúng, khách hàng.' },
      { v: 'sinhdao', ten: 'Bắt đầu từ Sinh đạo', svg: 'M18 36C24 28 30 16 32 4', kq: 'Tự lập, được gia đình hỗ trợ lúc ban đầu.' },
      { v: 'dut', ten: 'Đứt đoạn', svg: 'M32 38V26M32 20V4', kq: 'Có những lần đổi nghề, chuyển hướng — linh hoạt trước cơ hội.' },
      { v: 'khong', ten: 'Mờ hoặc không có', svg: 'M32 38V30', kq: 'Tự do, linh hoạt; sự nghiệp do chính bạn định hình.' },
    ],
  },
];
// Đường trên SVG bàn tay (viewBox 0 0 200 240)
export const PALM_LINES = {
  sinh: { d: 'M62 112C44 136 44 176 70 214', n: [52, 150] },
  tri: { d: 'M62 112C92 120 122 132 150 150', n: [140, 140] },
  tam: { d: 'M164 100C140 96 112 92 82 80', n: [168, 90] },
  dinh: { d: 'M106 218C104 180 104 140 102 84', n: [112, 200] },
};
export const PALM_OUTLINE = 'M58 228C40 200 30 170 32 140L22 110C18 98 30 92 38 102L52 124V60C52 50 66 50 66 60V100V40C66 30 82 30 82 40V96V32C82 22 98 22 98 32V96V40C98 30 114 30 114 40V104V64C114 54 128 54 128 64V140C130 176 120 206 110 228Z';
