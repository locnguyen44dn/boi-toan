// Lịch vạn sự: ngày hoàng đạo/hắc đạo, giờ hoàng đạo, 12 trực, 28 tú, ngày kỵ, chấm điểm ngày.
import {
  CAN, CHI, TIET_KHI, THU, jdFromDate, jdToDate, solarToLunar, dayCan, dayChi, yearCan, yearChi,
  monthCan, monthChi, hourCan, canChiName, tietKhiOfDay, tietKhiStarts, weekday, GIO_KHOANG, tietMonthChiAt, TZ,
  findSunLongitude, jdUTToLocal,
} from './lunar.js';
import { tzAm, canNoiSinh } from './muigio.js';

// Lịch năm cũ: âm lịch (và ngày giao tiết, trực) tính theo múi giờ thời đó — +8 trước 1968,
// miền Nam đến 12/6/1975 (QĐ 121-CP). Giai đoạn 1968–1975 chọn lịch miền Bắc/Nam.
let LICH_MIEN = 'bac';
export const setLichMien = m => { LICH_MIEN = m === 'nam' ? 'nam' : 'bac'; };
export const getLichMien = () => LICH_MIEN;
export const tzLich = (d, m, y) => tzAm(d, m, y, LICH_MIEN);
// Ngày thuộc giai đoạn lịch hai miền khác nhau (1968 – 12/6/1975)
export const lichHaiMien = (d, m, y) => canNoiSinh(d, m, y) && y >= 1968;

// Giờ (VN) bắt đầu tiết khí tk trong ngày jd → 'hh:mm'
function gioGiao(tk, jd, tz = TZ) {
  const t = jdUTToLocal(findSunLongitude(tk * 15, jd - 0.5 - tz / 24 - 1), tz);
  return `${String(t.h).padStart(2, '0')}:${String(t.mi).padStart(2, '0')}`;
}

// 12 thần trực nhật (Ngọc Hạp): true = hoàng đạo
export const THAN = [
  ['Thanh Long', true], ['Minh Đường', true], ['Thiên Hình', false], ['Chu Tước', false],
  ['Kim Quỹ', true], ['Kim Đường', true], ['Bạch Hổ', false], ['Ngọc Đường', true],
  ['Thiên Lao', false], ['Huyền Vũ', false], ['Tư Mệnh', true], ['Câu Trận', false],
];
// Thanh Long khởi: tháng 1,7 tại Tý; 2,8 Dần; 3,9 Thìn; 4,10 Ngọ; 5,11 Thân; 6,12 Tuất
export function thanNgay(lunarMonth, chiNgay) {
  const start = ((lunarMonth - 1) % 6) * 2;
  return (chiNgay - start + 12) % 12;
}
// Giờ: chi ngày Tý/Ngọ khởi Thanh Long giờ Thân, Sửu/Mùi giờ Tuất, ... (mỗi cặp +2)
export function thanGio(chiNgay, chiGio) {
  const start = (8 + 2 * (chiNgay % 6)) % 12;
  return (chiGio - start + 12) % 12;
}

export const TRUC = [
  { ten: 'Kiến', loai: 0, nen: 'xuất hành, nhậm chức, gặp quý nhân', ky: 'động thổ, đào giếng, khai kho' },
  { ten: 'Trừ', loai: 1, nen: 'chữa bệnh, dọn dẹp, cúng giải hạn, bỏ thói xấu', ky: 'cưới hỏi, xuất vốn, đi xa' },
  { ten: 'Mãn', loai: 1, nen: 'cầu tài, khai trương, nhập kho, cúng tế', ky: 'kiện tụng, nhậm chức, chữa bệnh' },
  { ten: 'Bình', loai: 0, nen: 'sửa đường, sơn sửa nhà, việc nhỏ hằng ngày', ky: 'đào mương, khai trương lớn' },
  { ten: 'Định', loai: 1, nen: 'cưới hỏi, ký kết, nhập học, mua gia súc', ky: 'kiện tụng, xuất hành xa, chữa bệnh' },
  { ten: 'Chấp', loai: 0, nen: 'xây dựng, trồng cây, tuyển người, sửa chữa', ky: 'xuất vốn, dọn nhà, đi xa' },
  { ten: 'Phá', loai: -1, nen: 'phá dỡ nhà cũ, chữa bệnh, dọn dẹp', ky: 'cưới hỏi, khai trương, ký kết, xuất hành' },
  { ten: 'Nguy', loai: -1, nen: 'cúng bái, tu tâm, việc thiện', ky: 'leo cao, đi thuyền, việc mạo hiểm, khởi công lớn' },
  { ten: 'Thành', loai: 1, nen: 'cưới hỏi, khai trương, nhập trạch, ký kết, nhập học', ky: 'kiện tụng, tranh chấp' },
  { ten: 'Thu', loai: 0, nen: 'thu nợ, thu hoạch, nhập kho, mua sắm', ky: 'khai trương, an táng, xuất vốn' },
  { ten: 'Khai', loai: 1, nen: 'khai trương, nhậm chức, xuất hành, cưới hỏi, động thổ', ky: 'an táng, chặt cây' },
  { ten: 'Bế', loai: -1, nen: 'đắp đê, lấp hố, xây tường, an táng', ky: 'khai trương, chữa mắt, xuất hành, cưới hỏi' },
];
// Trực: Kiến trùng chi tháng TIẾT KHÍ (Lập xuân → Dần...). Xét lúc cuối ngày nên ngày giao tiết lặp lại trực hôm trước.
export const trucNgay = (jd, chiNgay, tz = TZ) => (chiNgay - tietMonthChiAt(jd + 0.5 - tz / 24) + 12) % 12;

// 28 tú: [tên, tốt?, con vật, ngũ hành-thất diệu]
export const TU28 = [
  ['Giác', true, 'Giao (thuồng luồng)', 'Mộc'], ['Cang', false, 'Long (rồng)', 'Kim'], ['Đê', false, 'Lạc (lạc đà)', 'Thổ'],
  ['Phòng', true, 'Thố (thỏ)', 'Nhật'], ['Tâm', false, 'Hồ (cáo)', 'Nguyệt'], ['Vĩ', true, 'Hổ (cọp)', 'Hỏa'],
  ['Cơ', true, 'Báo', 'Thủy'], ['Đẩu', true, 'Giải (cua)', 'Mộc'], ['Ngưu', false, 'Ngưu (trâu)', 'Kim'],
  ['Nữ', false, 'Bức (dơi)', 'Thổ'], ['Hư', false, 'Thử (chuột)', 'Nhật'], ['Nguy', false, 'Yến (én)', 'Nguyệt'],
  ['Thất', true, 'Trư (lợn)', 'Hỏa'], ['Bích', true, 'Du (rái cá)', 'Thủy'], ['Khuê', false, 'Lang (sói)', 'Mộc'],
  ['Lâu', true, 'Cẩu (chó)', 'Kim'], ['Vị', true, 'Trĩ (chim trĩ)', 'Thổ'], ['Mão', false, 'Kê (gà)', 'Nhật'],
  ['Tất', true, 'Ô (quạ)', 'Nguyệt'], ['Chủy', false, 'Hầu (khỉ)', 'Hỏa'], ['Sâm', true, 'Viên (vượn)', 'Thủy'],
  ['Tỉnh', true, 'Hãn (chó rừng)', 'Mộc'], ['Quỷ', false, 'Dương (dê)', 'Kim'], ['Liễu', false, 'Chương (hoẵng)', 'Thổ'],
  ['Tinh', false, 'Mã (ngựa)', 'Nhật'], ['Trương', true, 'Lộc (hươu)', 'Nguyệt'], ['Dực', false, 'Xà (rắn)', 'Hỏa'],
  ['Chẩn', true, 'Dẫn (giun)', 'Thủy'],
];
// mốc: 1/1/2025 (JD 2460677) sao Sâm (thứ tư — Thủy) → (jd + 11) % 28
export const tuNgay = jd => (jd + 11) % 28;

// Ngày kỵ nặng: không bao giờ xếp "Tốt"
export const KY_NANG = ['Thọ Tử', 'Dương Công Kỵ Nhật'];
// Ngày kỵ theo âm lịch
const TAM_NUONG = [3, 7, 13, 18, 22, 27];
const NGUYET_KY = [5, 14, 23];
const DUONG_CONG = { 1: [13], 2: [11], 3: [9], 4: [7], 5: [5], 6: [3], 7: [8, 29], 8: [27], 9: [25], 10: [23], 11: [21], 12: [19] };
// Sát chủ (theo tháng âm → chi ngày)
const SAT_CHU = { 1: 0, 2: 1, 3: 1, 4: 10, 5: 4, 6: 4, 7: 1, 8: 4, 9: 1, 10: 4, 11: 7, 12: 4 };
// Sát chủ âm (theo tháng âm → chi ngày): T1 Tỵ, T2 Tý, T3 Mùi, T4 Mão, T5 Thân, T6 Tuất, T7 Hợi, T8 Sửu, T9 Ngọ, T10 Dậu, T11 Dần, T12 Thìn
const SAT_CHU_AM = { 1: 5, 2: 0, 3: 7, 4: 3, 5: 8, 6: 10, 7: 11, 8: 1, 9: 6, 10: 9, 11: 2, 12: 4 };
// Thọ tử (theo tháng âm → chi ngày)
const THO_TU = { 1: 10, 2: 4, 3: 11, 4: 5, 5: 0, 6: 6, 7: 1, 8: 7, 9: 2, 10: 8, 11: 3, 12: 9 };

export function ngayKy(lu, chiNgay) {
  const out = [];
  if (TAM_NUONG.includes(lu.day)) out.push({ ten: 'Tam Nương', mota: 'Kỵ cưới hỏi, khởi công, xuất hành, khai trương.' });
  if (NGUYET_KY.includes(lu.day)) out.push({ ten: 'Nguyệt Kỵ', mota: '“Mùng năm, mười bốn, hai ba — đi chơi cũng thiệt nữa là đi buôn”. Kỵ đi xa, làm việc lớn.' });
  if ((DUONG_CONG[lu.month] || []).includes(lu.day)) out.push({ ten: 'Dương Công Kỵ Nhật', mota: 'Một trong 13 ngày kỵ lớn trong năm — nên cân nhắc, ưu tiên chọn ngày khác cho việc lớn.' });
  if (SAT_CHU[lu.month] === chiNgay) out.push({ ten: 'Sát Chủ', mota: 'Kỵ xây nhà, cưới hỏi, nhập trạch, mua bán lớn — nên cân nhắc việc lớn.' });
  if (SAT_CHU_AM[lu.month] === chiNgay) out.push({ ten: 'Sát Chủ Âm', mota: 'Kỵ việc âm phần: an táng, sửa mộ — nên chọn ngày khác cho các việc này.' });
  if (THO_TU[lu.month] === chiNgay) out.push({ ten: 'Thọ Tử', mota: 'Dân gian kiêng làm việc lớn (khởi công, cưới hỏi) — nên cân nhắc, ưu tiên chọn ngày khác.' });
  return out;
}

// Tuổi xung ngày: chi xung (đối) + can xung/khắc
export function tuoiXung(cNgay, zNgay) {
  const z = (zNgay + 6) % 12;
  return [(cNgay + 6) % 10, (cNgay + 4) % 10].map(c => canChiName(c, z));
}

// Lễ, tết
const LE_DUONG = {
  '1/1': 'Tết Dương lịch', '3/2': 'Thành lập Đảng CSVN', '14/2': 'Lễ Tình nhân', '8/3': 'Quốc tế Phụ nữ', '30/4': 'Giải phóng miền Nam',
  '1/5': 'Quốc tế Lao động', '19/5': 'Sinh nhật Bác Hồ', '1/6': 'Quốc tế Thiếu nhi', '27/7': 'Thương binh – Liệt sĩ', '2/9': 'Quốc khánh', '20/10': 'Phụ nữ Việt Nam',
  '20/11': 'Nhà giáo Việt Nam', '22/12': 'Quân đội Nhân dân', '24/12': 'Đêm Giáng sinh', '25/12': 'Lễ Giáng sinh',
};
const LE_AM = {
  '1/1': 'Tết Nguyên Đán', '2/1': 'Mùng 2 Tết', '3/1': 'Mùng 3 Tết', '15/1': 'Rằm tháng Giêng',
  '3/3': 'Tết Hàn thực', '10/3': 'Giỗ Tổ Hùng Vương', '15/4': 'Lễ Phật đản', '5/5': 'Tết Đoan ngọ',
  '15/7': 'Lễ Vu Lan', '15/8': 'Tết Trung thu', '9/9': 'Tết Trùng cửu', '23/12': 'Ông Công ông Táo',
};
export function leTet(d, m, lu) {
  const out = [];
  if (LE_DUONG[`${d}/${m}`]) out.push(LE_DUONG[`${d}/${m}`]);
  if (!lu.leap && LE_AM[`${lu.day}/${lu.month}`]) out.push(LE_AM[`${lu.day}/${lu.month}`]);
  if (!lu.leap && lu.month === 12 && lu.day === lu.monthLen) out.push('Giao thừa');
  return out;
}

// Việc cần xem ngày: trực phù hợp, sao phải tốt, kiêng ngày nào
export const VIEC = {
  'cuoi-hoi': { ten: 'Cưới hỏi', icon: '💍', truc: ['Định', 'Thành', 'Khai', 'Mãn'], kyTruc: ['Phá', 'Bế', 'Nguy', 'Trừ'] },
  'dong-tho': { ten: 'Động thổ, xây nhà', icon: '🏗️', truc: ['Chấp', 'Thành', 'Khai', 'Định'], kyTruc: ['Kiến', 'Phá', 'Nguy', 'Bế'] },
  'khai-truong': { ten: 'Khai trương', icon: '🏪', truc: ['Mãn', 'Thành', 'Khai', 'Định'], kyTruc: ['Phá', 'Bế', 'Thu', 'Nguy'] },
  'xuat-hanh': { ten: 'Xuất hành, đi xa', icon: '🧳', truc: ['Kiến', 'Khai', 'Thành', 'Mãn'], kyTruc: ['Phá', 'Bế', 'Nguy', 'Chấp', 'Trừ', 'Thu'] },
  'nhap-trach': { ten: 'Nhập trạch (về nhà mới)', icon: '🏠', truc: ['Thành', 'Khai', 'Định', 'Mãn'], kyTruc: ['Phá', 'Nguy', 'Bế', 'Chấp'] },
  'ky-ket': { ten: 'Ký hợp đồng, giao dịch', icon: '📝', truc: ['Định', 'Thành', 'Khai', 'Mãn'], kyTruc: ['Phá', 'Bế', 'Nguy'] },
  'cau-tai': { ten: 'Cầu tài, mua sắm lớn', icon: '💰', truc: ['Mãn', 'Thu', 'Thành', 'Khai'], kyTruc: ['Phá', 'Nguy', 'Bế'] },
};

// Quan hệ chi
export const TAM_HOP = [[8, 0, 4], [2, 6, 10], [5, 9, 1], [11, 3, 7]];
export const isTamHop = (a, b) => a !== b && TAM_HOP.some(g => g.includes(a) && g.includes(b));
export const isLucHop = (a, b) => (a + b) % 12 === 1; // Tý-Sửu, Dần-Hợi, Mão-Tuất, Thìn-Dậu, Tỵ-Thân, Ngọ-Mùi
export const isXung = (a, b) => (a - b + 12) % 12 === 6;
export const isHai = (a, b) => (a + b) % 12 === 7; // Tý-Mùi, Sửu-Ngọ, Dần-Tỵ, Mão-Thìn, Thân-Hợi, Dậu-Tuất

// Ngưỡng thống nhất toàn app (thang 10): Tốt ≥ 7, TB 4–6.9, Xấu < 4
export const mucDiem = d => d >= 7 ? 'tot' : d >= 4 ? 'tb' : 'xau';
export const MUC_TEN = { tot: 'Tốt', tb: 'Trung bình', xau: 'Xấu' };

// Thông tin đầy đủ của 1 ngày dương lịch
export function dayInfo(d, m, y) {
  const jd = jdFromDate(d, m, y);
  const tz = tzLich(d, m, y);
  const lu = solarToLunar(d, m, y, tz);
  const c = dayCan(jd), z = dayChi(jd);
  const mc = monthCan(lu.month, lu.year), mz = monthChi(lu.month);
  const yc = yearCan(lu.year), yz = yearChi(lu.year);
  const than = thanNgay(lu.month, z);
  const truc = trucNgay(jd, z, tz);
  const tu = tuNgay(jd);
  const ky = ngayKy(lu, z);
  const gio = CHI.map((ten, h) => {
    const t = thanGio(z, h);
    return { chi: h, ten, canChi: canChiName(hourCan(c, h), h), khoang: GIO_KHOANG[h], than: THAN[t][0], tot: THAN[t][1] };
  });
  const tk = tietKhiOfDay(jd, tz);
  // điểm: 0..10
  let diem = 5;
  diem += THAN[than][1] ? 2 : -2;
  diem += TRUC[truc].loai;
  diem += TU28[tu][1] ? 1 : -1;
  // Sát Chủ Âm chỉ kỵ việc âm phần → trừ nhẹ; Thọ Tử / Dương Công kỵ nặng → tối đa mức Trung bình
  diem -= ky.reduce((s, k) => s + (k.ten === 'Sát Chủ Âm' ? 0.5 : 1.5), 0);
  if (ky.some(k => KY_NANG.includes(k.ten))) diem = Math.min(diem, 6.5);
  diem = Math.max(0, Math.min(10, Math.round(diem * 2) / 2));
  const muc = mucDiem(diem);
  return {
    d, m, y, jd, thu: THU[weekday(jd)], lunar: lu,
    canChiNgay: canChiName(c, z), canChiThang: canChiName(mc, mz), canChiNam: canChiName(yc, yz),
    can: c, chi: z,
    than: { ten: THAN[than][0], hoangDao: THAN[than][1] },
    truc: TRUC[truc], tu: { ten: TU28[tu][0], tot: TU28[tu][1], vat: TU28[tu][2], hanh: TU28[tu][3] },
    ky, gio, gioTot: gio.filter(g => g.tot),
    tietKhi: TIET_KHI[tk], giaoTiet: tietKhiStarts(jd, tz), gioGiaoTiet: tietKhiStarts(jd, tz) ? gioGiao(tk, jd, tz) : null,
    tz, lichMien: lichHaiMien(d, m, y) ? LICH_MIEN : null,
    xung: tuoiXung(c, z), le: leTet(d, m, lu), diem, muc,
  };
}

// Đánh giá ngày cho 1 việc + tuổi người xem (chi năm sinh, có thể null)
export function danhGiaViec(info, viecKey, chiTuoi = null) {
  const v = VIEC[viecKey];
  let s = 0; const ly = [];
  if (info.than.hoangDao) { s += 3; ly.push(`Ngày ${info.than.ten} hoàng đạo`); } else { s -= 3; ly.push(`Ngày ${info.than.ten} hắc đạo`); }
  if (v.truc.includes(info.truc.ten)) { s += 3; ly.push(`Trực ${info.truc.ten} hợp việc`); }
  else if (v.kyTruc.includes(info.truc.ten)) { s -= 3; ly.push(`Trực ${info.truc.ten} kỵ việc này`); }
  if (info.tu.tot) { s += 1; ly.push(`Sao ${info.tu.ten} tốt`); } else { s -= 1; ly.push(`Sao ${info.tu.ten} xấu`); }
  for (const k of info.ky) { if (k.ten === 'Sát Chủ Âm') continue; s -= 4; ly.push(`Phạm ${k.ten}`); }
  if (chiTuoi != null) {
    if (isXung(chiTuoi, info.chi)) { s -= 4; ly.push(`Ngày ${CHI[info.chi]} xung tuổi ${CHI[chiTuoi]}`); }
    else if (isHai(chiTuoi, info.chi)) { s -= 1; ly.push(`Ngày lục hại với tuổi`); }
    else if (isTamHop(chiTuoi, info.chi) || isLucHop(chiTuoi, info.chi)) { s += 2; ly.push(`Ngày ${CHI[info.chi]} hợp tuổi ${CHI[chiTuoi]}`); }
  }
  if (viecKey === 'cuoi-hoi' && info.lunar.month === 7) { s -= 2; ly.push('Tháng 7 âm (tháng Ngâu) dân gian kiêng cưới'); }
  // quy về thang 10: điểm thô tối đa +9
  let diem10 = Math.max(0, Math.min(10, Math.round((5 + s * 5 / 9) * 2) / 2));
  if (info.ky.some(k => KY_NANG.includes(k.ten))) diem10 = Math.min(diem10, 6.5);
  return { diem: diem10, tho: s, muc: mucDiem(diem10), ly };
}

export function timNgayTot(fromJd, soNgay, viecKey, chiTuoi = null) {
  const out = [];
  for (let i = 0; i < soNgay; i++) {
    const [d, m, y] = jdToDate(fromJd + i);
    const info = dayInfo(d, m, y);
    const r = danhGiaViec(info, viecKey, chiTuoi);
    out.push({ info, ...r });
  }
  return out.sort((a, b) => b.diem - a.diem || a.info.jd - b.info.jd);
}

export { CAN, CHI };
