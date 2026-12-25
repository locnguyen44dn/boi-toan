// Bát tự (Tứ trụ): năm đổi tại Lập xuân, tháng đổi tại mỗi "tiết", ngày đổi lúc 23h (đầu giờ Tý).
import {
  CAN, CHI, jdFromDate, dayCan, dayChi, yearCan, yearChi, hourCan, hourToChi, canChiName,
  sunApparentDeg, findSunLongitude, localToJdUT, jdUTToLocal,
} from './lunar.js';
import { HANH, CAN_HANH, CHI_HANH, sinh, khac, sinhRa, biKhac, napAm } from './nguhanh.js';

export const TANG_CAN = [
  [9], [5, 9, 7], [0, 2, 4], [1], [4, 1, 9], [2, 6, 4],
  [3, 5], [5, 3, 1], [6, 8, 4], [7], [4, 7, 3], [8, 0],
];

export const THAP_THAN_NGHIA = {
  'Tỷ Kiên': 'Bản lĩnh, tự lập, anh em bạn bè ngang hàng',
  'Kiếp Tài': 'Cạnh tranh, dám nghĩ dám làm, dễ hao tài',
  'Thực Thần': 'Tài năng, hưởng thụ, phúc lộc, con cái (nữ)',
  'Thương Quan': 'Thông minh, sáng tạo, phá cách, khéo nói',
  'Thiên Tài': 'Tiền bất ngờ, kinh doanh, hào phóng',
  'Chính Tài': 'Tiền lương ổn định, chăm chỉ, vợ (nam)',
  'Thất Sát': 'Áp lực, quyền uy, dũng cảm, thử thách',
  'Chính Quan': 'Danh dự, kỷ luật, sự nghiệp, chồng (nữ)',
  'Thiên Ấn': 'Trực giác, học thuật riêng, tâm linh',
  'Chính Ấn': 'Học vấn, mẹ, che chở, quý nhân',
};
// Thập thần của can x so với nhật chủ dm
export function thapThan(dm, x) {
  const a = CAN_HANH[dm], b = CAN_HANH[x];
  const cungDau = (dm % 2) === (x % 2);
  if (a === b) return cungDau ? 'Tỷ Kiên' : 'Kiếp Tài';
  if (sinh(a) === b) return cungDau ? 'Thực Thần' : 'Thương Quan';
  if (khac(a) === b) return cungDau ? 'Thiên Tài' : 'Chính Tài';
  if (khac(b) === a) return cungDau ? 'Thất Sát' : 'Chính Quan';
  return cungDau ? 'Thiên Ấn' : 'Chính Ấn';
}

function pillar(c, z, dm, label) {
  return {
    label, can: c, chi: z, ten: canChiName(c, z),
    canHanh: HANH[CAN_HANH[c]], chiHanh: HANH[CHI_HANH[z]],
    thapThan: label === 'Ngày' ? 'Nhật chủ' : thapThan(dm, c),
    tang: TANG_CAN[z].map(t => ({ can: t, ten: CAN[t], hanh: HANH[CAN_HANH[t]], thapThan: thapThan(dm, t) })),
    napAm: napAm(c, z).ten,
  };
}

// input: ngày giờ dương lịch giờ VN; h = null nếu không rõ giờ
export function lapBatTu({ d, m, y, h = null, mi = 0, nam = true }) {
  const t = localToJdUT(d, m, y, h ?? 12, mi);
  // năm theo Lập xuân
  const lx = findSunLongitude(315, localToJdUT(1, 1, y));
  const by = t >= lx ? y : y - 1;
  const yc = yearCan(by), yz = yearChi(by);
  // tháng theo tiết
  const deg = sunApparentDeg(t);
  const mi12 = Math.floor((((deg - 315) % 360) + 360) % 360 / 30); // 0 = Dần
  const mc = (yc * 2 + 2 + mi12) % 10, mz = (mi12 + 2) % 12;
  // ngày (từ 23h tính sang ngày hôm sau)
  let jd = jdFromDate(d, m, y);
  if (h != null && h >= 23) jd += 1;
  const dc = dayCan(jd), dz = dayChi(jd);
  const pillars = [pillar(yc, yz, dc, 'Năm'), pillar(mc, mz, dc, 'Tháng'), pillar(dc, dz, dc, 'Ngày')];
  if (h != null) {
    const hz = hourToChi(h);
    pillars.push(pillar(hourCan(dc, hz), hz, dc, 'Giờ'));
  }
  // đếm ngũ hành 8 chữ (can + hành bản khí của chi) — docs/quy-tac.md §8.4
  const count = [0, 0, 0, 0, 0];
  pillars.forEach(p => { count[CAN_HANH[p.can]] += 1; count[CHI_HANH[p.chi]] += 1; });
  const dmH = CAN_HANH[dc];
  const tro = e => e === dmH || e === sinhRa(dmH);
  // điểm trợ thân: can năm/tháng/giờ 1, chi năm 1, chi tháng 3, chi ngày 1.5, chi giờ 1 (không tính can ngày)
  const W = [[1, 1], [1, 3], [0, 1.5], [1, 1]];
  let diem = 0, tongW = 0;
  pillars.forEach((p, i) => {
    tongW += W[i][0] + W[i][1];
    if (i !== 2 && tro(CAN_HANH[p.can])) diem += W[i][0];
    if (tro(CHI_HANH[p.chi])) diem += W[i][1];
  });
  const tyLe = diem / tongW;
  // ≥ 50% vượng, ≤ 35% nhược, còn lại trung hoà
  const muc = tyLe >= 0.5 ? 'vuong' : tyLe <= 0.35 ? 'nhuoc' : 'trungHoa';
  const vuong = muc === 'vuong';
  // dụng thần: thân vượng → hành tiết/hao/khắc (thực thương, tài, quan) yếu nhất; thân nhược → ấn, tỷ
  // trung hoà: bổ cho phía đang nghiêng yếu (< 43% → ấn, tỷ; còn lại → thực thương, tài, quan)
  const nghiengNhuoc = muc === 'nhuoc' || (muc === 'trungHoa' && tyLe < 0.43);
  const nhom = nghiengNhuoc ? [sinhRa(dmH), dmH] : [sinh(dmH), khac(dmH), biKhac(dmH)];
  const hyDung = [...nhom].sort((a, b) => count[a] - count[b]).slice(0, 2);
  // Trung hoà: kỵ = hành nhiều nhất, nhưng không lấy phe trợ thân khi đang nghiêng nhược (< 43%) và ngược lại
  const loai = tyLe < 0.43 ? [dmH, sinhRa(dmH)] : [sinh(dmH), khac(dmH), biKhac(dmH)];
  const kyThan = muc === 'vuong' ? [sinhRa(dmH), dmH] : muc === 'nhuoc' ? [biKhac(dmH), khac(dmH)]
    : [0, 1, 2, 3, 4].filter(e => !loai.includes(e) && !hyDung.includes(e)).sort((a, b) => count[b] - count[a]).slice(0, 1);
  // đại vận
  const duong = yc % 2 === 0;
  const thuan = (duong && nam) || (!duong && !nam);
  const tietGanNhat = thuan
    ? findSunLongitude((315 + (mi12 + 1) * 30) % 360, t)
    : findSunLongitude((315 + mi12 * 30) % 360, t - 35);
  const soNgay = Math.abs(tietGanNhat - t);
  const tuoiKhoi = Math.max(1, Math.round(soNgay / 3));
  const daiVan = [];
  for (let k = 1; k <= 8; k++) {
    const dlt = thuan ? k : -k;
    const c = ((mc + dlt) % 10 + 10) % 10, z = ((mz + dlt) % 12 + 12) % 12;
    daiVan.push({ tu: tuoiKhoi + (k - 1) * 10, den: tuoiKhoi + k * 10 - 1, ten: canChiName(c, z), thapThan: thapThan(dc, c) });
  }
  return {
    pillars, nhatChu: { can: dc, ten: CAN[dc], hanh: dmH, hanhTen: HANH[dmH], duong: dc % 2 === 0 },
    count: count.map((v, i) => ({ hanh: HANH[i], v: Math.round(v * 10) / 10 })),
    vuong, muc, mucTen: { vuong: 'Thân vượng', nhuoc: 'Thân nhược', trungHoa: 'Trung hoà' }[muc], tyLe: Math.round(tyLe * 100), hyDung: hyDung.map(i => HANH[i]), kyThan: kyThan.map(i => HANH[i]),
    namBatTu: by, thuan, tuoiKhoi, daiVan,
    gioRo: h != null, satTiet: satTiet(d, m, y, h, mi, t, mi12),
  };
}

// Sinh sát giờ giao tiết (±1 giờ — phòng giờ sinh ghi nhận không chính xác; không rõ giờ: ngày sinh có giao tiết) → trụ năm/tháng có thể khác
function satTiet(d, m, y, h, mi, t, mi12) {
  const truoc = findSunLongitude((315 + mi12 * 30) % 360, t - 35);
  const sau = findSunLongitude((315 + (mi12 + 1) * 30) % 360, t);
  if (h != null) {
    const gan = Math.min(t - truoc, sau - t);
    return gan < 1 / 24 ? { luc: jdUTToLocal(t - truoc < sau - t ? truoc : sau) } : null;
  }
  const d0 = localToJdUT(d, m, y, 0, 0), d1 = d0 + 1;
  const x = [truoc, sau].find(v => v >= d0 && v < d1);
  return x ? { luc: jdUTToLocal(x) } : null;
}

export { CAN, CHI, jdUTToLocal };
