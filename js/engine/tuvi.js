// Tử Vi Đẩu Số — an lá số theo trường phái phổ biến tại Việt Nam.
// Vị trí cung đánh số theo địa chi: 0 = Tý ... 11 = Hợi.
import { CAN, CHI, canChiName, yearCan, yearChi, jdFromDate, jdToDate, solarToLunar, hourToChi } from './lunar.js';
import { napAm, HANH } from './nguhanh.js';

export const CUNG = ['Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch', 'Quan Lộc', 'Nô Bộc',
  'Thiên Di', 'Tật Ách', 'Tài Bạch', 'Tử Tức', 'Phu Thê', 'Huynh Đệ'];
const CUC = { 4: ['Thủy nhị cục', 2], 0: ['Mộc tam cục', 3], 3: ['Kim tứ cục', 4], 2: ['Thổ ngũ cục', 5], 1: ['Hỏa lục cục', 6] };
const md = n => ((n % 12) + 12) % 12;

// Miếu (M) Vượng (V) Đắc (Đ) Bình (B) Hãm (H) — thứ tự Tý..Hợi
export const MIEU_HAM = {
  'Tử Vi': 'BĐMBVMMĐMBVB',
  'Thiên Cơ': 'ĐĐHMMVĐĐVMMH',
  'Thái Dương': 'HĐVVVMMĐHHHH',
  'Vũ Khúc': 'VMVĐMHVMVĐMH',
  'Thiên Đồng': 'VHMĐHĐHHMHHĐ',
  'Liêm Trinh': 'VĐVHMHVĐVHMH',
  'Thiên Phủ': 'MBMBVĐMĐMBVĐ',
  'Thái Âm': 'VĐHHHHHĐVMMM',
  'Tham Lang': 'HMĐHVHHMĐHVH',
  'Cự Môn': 'VHVMHHVHĐMHĐ',
  'Thiên Tướng': 'VĐMHVĐVĐMHVĐ',
  'Thiên Lương': 'VĐVVMHMĐVHMH',
  'Thất Sát': 'MĐMHHVMĐMHHV',
  'Phá Quân': 'MVHHĐHMVHHĐH',
};
export const MH_TEN = { M: 'Miếu', V: 'Vượng', Đ: 'Đắc', B: 'Bình', H: 'Hãm' };

const LOC_TON = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
const KHOI_VIET = { 0: [1, 7], 4: [1, 7], 1: [0, 8], 5: [0, 8], 2: [11, 9], 3: [11, 9], 6: [6, 2], 7: [6, 2], 8: [3, 5], 9: [3, 5] };
const TU_HOA = [
  ['Liêm Trinh', 'Phá Quân', 'Vũ Khúc', 'Thái Dương'],
  ['Thiên Cơ', 'Thiên Lương', 'Tử Vi', 'Thái Âm'],
  ['Thiên Đồng', 'Thiên Cơ', 'Văn Xương', 'Liêm Trinh'],
  ['Thái Âm', 'Thiên Đồng', 'Thiên Cơ', 'Cự Môn'],
  ['Tham Lang', 'Thái Âm', 'Hữu Bật', 'Thiên Cơ'],
  ['Vũ Khúc', 'Tham Lang', 'Thiên Lương', 'Văn Khúc'],
  ['Thái Dương', 'Vũ Khúc', 'Thái Âm', 'Thiên Đồng'],
  ['Cự Môn', 'Thái Dương', 'Văn Khúc', 'Văn Xương'],
  ['Thiên Lương', 'Tử Vi', 'Tả Phù', 'Vũ Khúc'],
  ['Phá Quân', 'Cự Môn', 'Thái Âm', 'Tham Lang'],
];
const HOA_TEN = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'];
const TRANG_SINH = ['Tràng Sinh', 'Mộc Dục', 'Quan Đới', 'Lâm Quan', 'Đế Vượng', 'Suy', 'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng'];
// khởi Tràng Sinh theo hành cục
const TS_KHOI = { 4: 8, 2: 8, 0: 11, 3: 5, 1: 2 };
const tamHopGroup = z => [8, 0, 4].includes(z) ? 0 : [2, 6, 10].includes(z) ? 1 : [5, 9, 1].includes(z) ? 2 : 3;
// [Thân Tý Thìn, Dần Ngọ Tuất, Tỵ Dậu Sửu, Hợi Mão Mùi]
const THIEN_MA = [2, 8, 11, 5];
const DAO_HOA = [9, 3, 6, 0];
const HOA_LINH = [[2, 10], [1, 3], [3, 10], [9, 10]]; // khởi Hỏa tinh, Linh tinh (giờ Tý)

// Vị trí Tử Vi theo cục & ngày âm
export function viTriTuVi(cuc, day) {
  let q = Math.ceil(day / cuc);
  const du = q * cuc - day;
  let pos = 2 + q - 1;
  pos += du % 2 === 0 ? du : -du;
  return md(pos);
}

/**
 * @param {object} p {lunarDay, lunarMonth, lunarYear, hourChi (0..11), nam (bool), ten}
 */
export function lapLaSo({ lunarDay, lunarMonth, lunarYear, hourChi, nam, ten = '' }) {
  const yc = yearCan(lunarYear), yz = yearChi(lunarYear);
  const amDuong = yc % 2 === 0 ? 'Dương' : 'Âm';
  const thuan = (yc % 2 === 0) === nam; // dương nam, âm nữ → thuận
  const menh = md(2 + lunarMonth - 1 - hourChi);
  const than = md(2 + lunarMonth - 1 + hourChi);
  // can các cung (Ngũ hổ độn)
  const canDan = (yc * 2 + 2) % 10;
  const canCung = z => (canDan + md(z - 2)) % 10;
  const na = napAm(canCung(menh), menh);
  const [cucTen, cucSo] = CUC[na.hanh];
  const cung = Array.from({ length: 12 }, (_, z) => ({
    chi: z, chiTen: CHI[z], can: canCung(z), canChi: canChiName(canCung(z), z),
    ten: CUNG[md(z - menh)], than: z === than, chinh: [], phu: [], hoa: [], trangSinh: '', daiHan: 0,
  }));
  const add = (z, star, chinh = false) => (chinh ? cung[md(z)].chinh : cung[md(z)].phu).push(star);

  // 14 chính tinh
  const tv = viTriTuVi(cucSo, lunarDay);
  [['Tử Vi', 0], ['Thiên Cơ', -1], ['Thái Dương', -3], ['Vũ Khúc', -4], ['Thiên Đồng', -5], ['Liêm Trinh', -8]]
    .forEach(([s, o]) => add(tv + o, s, true));
  const tp = md(4 - tv);
  [['Thiên Phủ', 0], ['Thái Âm', 1], ['Tham Lang', 2], ['Cự Môn', 3], ['Thiên Tướng', 4], ['Thiên Lương', 5], ['Thất Sát', 6], ['Phá Quân', 10]]
    .forEach(([s, o]) => add(tp + o, s, true));
  cung.forEach(c => {
    c.chinh = c.chinh.map(s => ({ ten: s, mh: MIEU_HAM[s][c.chi] }));
  });

  // phụ tinh
  const lt = LOC_TON[yc];
  add(lt, 'Lộc Tồn'); add(lt + 1, 'Kình Dương'); add(lt - 1, 'Đà La');
  add(KHOI_VIET[yc][0], 'Thiên Khôi'); add(KHOI_VIET[yc][1], 'Thiên Việt');
  add(10 - hourChi, 'Văn Xương'); add(4 + hourChi, 'Văn Khúc');
  add(4 + lunarMonth - 1, 'Tả Phù'); add(10 - (lunarMonth - 1), 'Hữu Bật');
  add(11 + hourChi, 'Địa Kiếp'); add(11 - hourChi, 'Địa Không');
  const g = tamHopGroup(yz);
  const [hk, lk] = HOA_LINH[g];
  add(thuan ? hk + hourChi : hk - hourChi, 'Hỏa Tinh');
  add(thuan ? lk - hourChi : lk + hourChi, 'Linh Tinh');
  add(THIEN_MA[g], 'Thiên Mã'); add(DAO_HOA[g], 'Đào Hoa');
  add(3 - yz, 'Hồng Loan'); add(3 - yz + 6, 'Thiên Hỷ');
  add(yz, 'Thái Tuế');
  // Tứ hóa
  TU_HOA[yc].forEach((s, i) => {
    const c = cung.find(c => c.chinh.some(x => x.ten === s) || c.phu.includes(s));
    if (c) c.hoa.push({ ten: HOA_TEN[i], sao: s });
  });
  // Tràng sinh
  const ts = TS_KHOI[na.hanh];
  TRANG_SINH.forEach((s, i) => { cung[md(thuan ? ts + i : ts - i)].trangSinh = s; });
  // Đại hạn
  for (let i = 0; i < 12; i++) cung[md(thuan ? menh + i : menh - i)].daiHan = cucSo + i * 10;

  // Tuần (Tuần Trung Không Vong): 2 chi trống của tuần giáp chứa năm sinh.
  // Triệt (Triệt Lộ Không Vong): theo can năm — Giáp Kỷ Thân Dậu · Ất Canh Ngọ Mùi · Bính Tân Thìn Tỵ · Đinh Nhâm Dần Mão · Mậu Quý Tý Sửu.
  const tuan = [md(yz - yc + 10), md(yz - yc + 11)];
  const triet = [8 - 2 * (yc % 5), 9 - 2 * (yc % 5)];
  cung.forEach(c => { c.tuan = tuan.includes(c.chi); c.triet = triet.includes(c.chi); });

  // Cung vô chính diệu mượn sao cung xung chiếu
  cung.forEach(c => { c.voChinhDieu = c.chinh.length === 0; c.muon = c.voChinhDieu ? cung[md(c.chi + 6)].chinh.map(s => s.ten) : []; });

  const thanCung = cung[than].ten;
  return {
    ten, nam, lunarDay, lunarMonth, lunarYear, hourChi,
    namCanChi: canChiName(yc, yz), amDuong: `${amDuong} ${nam ? 'Nam' : 'Nữ'}`, thuan,
    banMenh: napAm(yc, yz), cuc: cucTen, cucSo, cucHanh: HANH[na.hanh],
    menh, than, thanCu: thanCung, cung, tuan, triet, tuanTrietTrung: String(tuan) === String(triet),
  };
}

// Lập lá số từ ngày giờ dương lịch (giờ VN). Sinh từ 23h → tính sang ngày âm hôm sau, giờ Tý.
export function lapLaSoTuDuong({ d, m, y, h, mi = 0, nam, ten = '', tz = 7 }) {
  let [dd, mm, yy] = [d, m, y];
  if (h >= 23) [dd, mm, yy] = jdToDate(jdFromDate(d, m, y) + 1);
  const lu = solarToLunar(dd, mm, yy, tz);
  return { ...lapLaSo({ lunarDay: lu.day, lunarMonth: lu.month, lunarYear: lu.year, hourChi: hourToChi(h), nam, ten }), lunarLeap: lu.leap };
}

export { CAN, CHI };
