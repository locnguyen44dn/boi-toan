// Ngũ hành, nạp âm 60 hoa giáp, cung phi Bát trạch.
import { CAN, CHI, hoaGiap, yearCan, yearChi } from './lunar.js';

// thứ tự tương sinh: Mộc → Hỏa → Thổ → Kim → Thủy → Mộc
export const HANH = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'];
export const HANH_KEY = ['moc', 'hoa', 'tho', 'kim', 'thuy'];
export const CAN_HANH = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4];
export const CHI_HANH = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
export const sinh = e => (e + 1) % 5;      // e sinh ra
export const khac = e => (e + 2) % 5;      // e khắc
export const sinhRa = e => (e + 4) % 5;    // hành sinh ra e
export const biKhac = e => (e + 3) % 5;    // hành khắc e
// quan hệ a → b
export function quanHe(a, b) {
  if (a === b) return 'binh';
  if (sinh(a) === b) return 'sinh';      // a sinh b
  if (sinh(b) === a) return 'duocSinh';  // b sinh a
  if (khac(a) === b) return 'khac';      // a khắc b
  return 'biKhac';                        // b khắc a
}

export const NAP_AM = [
  'Hải Trung Kim', 'Lư Trung Hỏa', 'Đại Lâm Mộc', 'Lộ Bàng Thổ', 'Kiếm Phong Kim',
  'Sơn Đầu Hỏa', 'Giản Hạ Thủy', 'Thành Đầu Thổ', 'Bạch Lạp Kim', 'Dương Liễu Mộc',
  'Tuyền Trung Thủy', 'Ốc Thượng Thổ', 'Tích Lịch Hỏa', 'Tùng Bách Mộc', 'Trường Lưu Thủy',
  'Sa Trung Kim', 'Sơn Hạ Hỏa', 'Bình Địa Mộc', 'Bích Thượng Thổ', 'Kim Bạch Kim',
  'Phú Đăng Hỏa', 'Thiên Hà Thủy', 'Đại Trạch Thổ', 'Thoa Xuyến Kim', 'Tang Đố Mộc',
  'Đại Khê Thủy', 'Sa Trung Thổ', 'Thiên Thượng Hỏa', 'Thạch Lựu Mộc', 'Đại Hải Thủy',
];
export const NAP_AM_NGHIA = {
  'Hải Trung Kim': 'Vàng trong biển', 'Lư Trung Hỏa': 'Lửa trong lò', 'Đại Lâm Mộc': 'Gỗ rừng lớn',
  'Lộ Bàng Thổ': 'Đất ven đường', 'Kiếm Phong Kim': 'Vàng mũi kiếm', 'Sơn Đầu Hỏa': 'Lửa đỉnh núi',
  'Giản Hạ Thủy': 'Nước dưới khe', 'Thành Đầu Thổ': 'Đất trên thành', 'Bạch Lạp Kim': 'Vàng chân đèn',
  'Dương Liễu Mộc': 'Gỗ cây dương liễu', 'Tuyền Trung Thủy': 'Nước giữa dòng suối', 'Ốc Thượng Thổ': 'Đất mái nhà',
  'Tích Lịch Hỏa': 'Lửa sấm sét', 'Tùng Bách Mộc': 'Gỗ tùng bách', 'Trường Lưu Thủy': 'Nước chảy dài',
  'Sa Trung Kim': 'Vàng trong cát', 'Sơn Hạ Hỏa': 'Lửa dưới núi', 'Bình Địa Mộc': 'Gỗ đồng bằng',
  'Bích Thượng Thổ': 'Đất trên vách', 'Kim Bạch Kim': 'Vàng pha bạch kim', 'Phú Đăng Hỏa': 'Lửa ngọn đèn',
  'Thiên Hà Thủy': 'Nước trên trời', 'Đại Trạch Thổ': 'Đất đầm lớn', 'Thoa Xuyến Kim': 'Vàng trang sức',
  'Tang Đố Mộc': 'Gỗ cây dâu', 'Đại Khê Thủy': 'Nước khe lớn', 'Sa Trung Thổ': 'Đất pha cát',
  'Thiên Thượng Hỏa': 'Lửa trên trời', 'Thạch Lựu Mộc': 'Gỗ cây thạch lựu', 'Đại Hải Thủy': 'Nước biển lớn',
};
const HANH_TU_TEN = { Kim: 3, Mộc: 0, Thủy: 4, Hỏa: 1, Thổ: 2 };
export function napAm(c, z) {
  const ten = NAP_AM[Math.floor(hoaGiap(c, z) / 2)];
  const hanh = HANH_TU_TEN[ten.split(' ').pop()];
  return { ten, nghia: NAP_AM_NGHIA[ten], hanh, hanhTen: HANH[hanh] };
}
export const napAmNam = y => napAm(yearCan(y), yearChi(y));

// Gợi ý theo hành
export const HANH_INFO = [
  { mau: ['Xanh lá', 'Xanh lục'], mauHex: ['#3f9d5a', '#2e7d4f'], so: [3, 4], huong: 'Đông, Đông Nam', vat: 'Cây xanh, đồ gỗ, tranh phong cảnh rừng', tinhCach: 'nhân hậu, phóng khoáng, thích phát triển' },
  { mau: ['Đỏ', 'Hồng', 'Tím'], mauHex: ['#d9443a', '#e07a9a', '#8e5bd0'], so: [9], huong: 'Nam', vat: 'Đèn, nến, đá thạch anh hồng, tranh mặt trời', tinhCach: 'nhiệt huyết, sáng tạo, quyết đoán' },
  { mau: ['Vàng', 'Nâu đất'], mauHex: ['#d4a72c', '#9b6b3d'], so: [2, 5, 8], huong: 'Trung tâm, Đông Bắc, Tây Nam', vat: 'Gốm sứ, đá tự nhiên, thạch anh vàng', tinhCach: 'điềm đạm, đáng tin, chu đáo' },
  { mau: ['Trắng', 'Xám', 'Ánh kim'], mauHex: ['#e8e8ec', '#9aa0a8'], so: [6, 7], huong: 'Tây, Tây Bắc', vat: 'Đồ kim loại, chuông gió, đồng hồ', tinhCach: 'cương nghị, nguyên tắc, có chí lớn' },
  { mau: ['Đen', 'Xanh dương'], mauHex: ['#2a2f45', '#2f6fd0'], so: [1], huong: 'Bắc', vat: 'Bể cá, thác nước, tranh sông biển', tinhCach: 'thông minh, linh hoạt, giao tiếp tốt' },
];
// màu hợp = màu hành bản mệnh + hành sinh ra mình; kỵ = hành khắc mình
export function mauHop(hanh) {
  return {
    tuongSinh: HANH_INFO[sinhRa(hanh)].mau, hoaHop: HANH_INFO[hanh].mau,
    ky: HANH_INFO[biKhac(hanh)].mau, hanhSinh: HANH[sinhRa(hanh)], hanhKhac: HANH[biKhac(hanh)],
  };
}

// ---- Bát trạch ----
export const QUAI = {
  1: { ten: 'Khảm', hanh: 4, huong: 'Bắc' }, 2: { ten: 'Khôn', hanh: 2, huong: 'Tây Nam' },
  3: { ten: 'Chấn', hanh: 0, huong: 'Đông' }, 4: { ten: 'Tốn', hanh: 0, huong: 'Đông Nam' },
  6: { ten: 'Càn', hanh: 3, huong: 'Tây Bắc' }, 7: { ten: 'Đoài', hanh: 3, huong: 'Tây' },
  8: { ten: 'Cấn', hanh: 2, huong: 'Đông Bắc' }, 9: { ten: 'Ly', hanh: 1, huong: 'Nam' },
};
export const DONG_TU = [1, 3, 4, 9];
// Quái số theo năm âm lịch (năm sinh tính từ Tết hoặc Lập xuân tuỳ trường phái — app dùng năm âm lịch)
export function quaiSo(year, nam) {
  let k = nam ? (11 - (year % 9)) % 9 : (year % 9 + 4) % 9;
  if (k === 0) k = 9;
  if (k === 5) k = nam ? 2 : 8;
  return k;
}
export const DU_NIEN = ['Sinh Khí', 'Thiên Y', 'Diên Niên', 'Phục Vị', 'Họa Hại', 'Ngũ Quỷ', 'Lục Sát', 'Tuyệt Mệnh'];
export const DU_NIEN_NGHIA = {
  'Sinh Khí': 'Thu hút tài lộc, danh tiếng, thăng tiến — tốt nhất cho cửa chính, bàn làm việc.',
  'Thiên Y': 'Cải thiện sức khoẻ, có quý nhân phù trợ — tốt cho phòng ngủ, bếp hướng về.',
  'Diên Niên': 'Bền vững các mối quan hệ, gia đạo hoà thuận — tốt cho phòng ngủ vợ chồng.',
  'Phục Vị': 'Củng cố tinh thần, bình an, học hành — tốt cho bàn học, bàn thờ.',
  'Họa Hại': 'Dễ thị phi, thất bại nhỏ — nên đặt nhà vệ sinh, kho.',
  'Ngũ Quỷ': 'Dễ mất mát, cãi vã — tránh đặt cửa chính, phòng ngủ.',
  'Lục Sát': 'Ảnh hưởng tình cảm, kiện tụng — tránh đặt giường, bàn làm việc.',
  'Tuyệt Mệnh': 'Hướng kém nhất — nên tránh đặt cửa chính, giường ngủ; có thể đặt nhà vệ sinh, kho.',
};
// [Sinh Khí, Thiên Y, Diên Niên, Phục Vị, Họa Hại, Ngũ Quỷ, Lục Sát, Tuyệt Mệnh]
export const BAT_TRACH = {
  1: ['Đông Nam', 'Đông', 'Nam', 'Bắc', 'Tây', 'Đông Bắc', 'Tây Bắc', 'Tây Nam'],
  9: ['Đông', 'Đông Nam', 'Bắc', 'Nam', 'Đông Bắc', 'Tây', 'Tây Nam', 'Tây Bắc'],
  3: ['Nam', 'Bắc', 'Đông Nam', 'Đông', 'Tây Nam', 'Tây Bắc', 'Đông Bắc', 'Tây'],
  4: ['Bắc', 'Nam', 'Đông', 'Đông Nam', 'Tây Bắc', 'Tây Nam', 'Tây', 'Đông Bắc'],
  6: ['Tây', 'Đông Bắc', 'Tây Nam', 'Tây Bắc', 'Đông Nam', 'Đông', 'Bắc', 'Nam'],
  2: ['Đông Bắc', 'Tây', 'Tây Bắc', 'Tây Nam', 'Đông', 'Đông Nam', 'Nam', 'Bắc'],
  8: ['Tây Nam', 'Tây Bắc', 'Tây', 'Đông Bắc', 'Nam', 'Bắc', 'Đông', 'Đông Nam'],
  7: ['Tây Bắc', 'Tây Nam', 'Đông Bắc', 'Tây', 'Bắc', 'Nam', 'Đông Nam', 'Đông'],
};
export const HUONG8 = ['Bắc', 'Đông Bắc', 'Đông', 'Đông Nam', 'Nam', 'Tây Nam', 'Tây', 'Tây Bắc'];

export function cungPhi(year, nam) {
  const k = quaiSo(year, nam);
  const q = QUAI[k];
  const huong = BAT_TRACH[k].map((h, i) => ({ huong: h, ten: DU_NIEN[i], tot: i < 4, nghia: DU_NIEN_NGHIA[DU_NIEN[i]] }));
  return { so: k, ...q, hanhTen: HANH[q.hanh], nhom: DONG_TU.includes(k) ? 'Đông tứ mệnh' : 'Tây tứ mệnh', huong };
}
// Quan hệ 2 cung phi theo Bát trạch (du niên của b trong bảng của a)
export function cungPhiHop(ka, kb) {
  const huongB = QUAI[kb].huong;
  const i = BAT_TRACH[ka].indexOf(huongB);
  return { ten: DU_NIEN[i], tot: i < 4 };
}

export { CAN, CHI };
