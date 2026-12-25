// Xem tuổi hợp đôi — thang 10 điểm minh bạch: 5 tiêu chí × 2 điểm (docs/quy-tac.md §11.3).
import { CAN, CHI, yearCan, yearChi } from './lunar.js';
import { napAmNam, quanHe, cungPhi, cungPhiHop, HANH, CAN_HANH } from './nguhanh.js';
import { isTamHop, isLucHop, isXung, isHai } from './calendar.js';
import { soChuDao } from './thanso.js';

const isHinh = (a, b) => {
  if (a === b) return [4, 6, 9, 11].includes(a); // tự hình
  if ((a === 0 && b === 3) || (a === 3 && b === 0)) return true; // Tý–Mão
  return [[2, 5, 8], [1, 10, 7]].some(x => x.includes(a) && x.includes(b));
};
const isPha = (a, b) => [[0, 9], [6, 3], [8, 5], [2, 11], [4, 1], [10, 7]].some(([x, y]) => (a === x && b === y) || (a === y && b === x));
const canHop = (a, b) => (a + 5) % 10 === b || (b + 5) % 10 === a;
const canXung = (a, b) => Math.abs(a - b) === 6;

export const ketLuanTD = t => t >= 8 ? 'Rất hợp' : t >= 6 ? 'Khá hợp' : t >= 4 ? 'Trung bình' : 'Cần vun đắp nhiều';
const NHOM_SO = [[1, 5, 7], [2, 4, 8], [3, 6, 9]];
const coreNum = n => (n > 9 ? { 11: 2, 22: 4, 33: 6 }[n] : n);

// a, b: {ten, nam, year (năm âm), d, m, y}
export function xemHop(a, b) {
  // cung phi xét theo chiều nam → nữ (cùng giới: người thứ nhất → người thứ hai)
  const [x, y] = !a.nam && b.nam ? [b, a] : [a, b];
  const ca = yearCan(a.year), cb = yearCan(b.year), za = yearChi(a.year), zb = yearChi(b.year);
  const na = napAmNam(a.year), nb = napAmNam(b.year);
  const tc = [];

  // ① Mệnh nạp âm
  const q1 = quanHe(na.hanh, nb.hanh);
  const s1 = q1 === 'sinh' || q1 === 'duocSinh' ? 2 : q1 === 'binh' ? 1 : 0;
  tc.push({ ten: 'Ngũ hành bản mệnh', a: `${na.ten} (${na.hanhTen})`, b: `${nb.ten} (${nb.hanhTen})`, diem: s1, max: 2,
    nhan: s1 === 2 ? 'Tương sinh' : s1 === 1 ? 'Bình hoà' : 'Tương khắc',
    giai: s1 === 2 ? `${na.hanhTen} và ${nb.hanhTen} tương sinh — hỗ trợ, bù đắp cho nhau.` : s1 === 1 ? `Cùng hành ${na.hanhTen} — đồng điệu, dễ hiểu nhau, cần nhường nhịn.` : `${na.hanhTen} và ${nb.hanhTen} tương khắc — dễ khác biệt, cần dung hoà.` });

  // ② Thiên can năm sinh
  let s2, n2, g2;
  const q2 = quanHe(CAN_HANH[ca], CAN_HANH[cb]);
  if (canHop(ca, cb)) { s2 = 2; n2 = 'Hợp'; g2 = `${CAN[ca]} – ${CAN[cb]} tương hợp — tâm đầu ý hợp.`; }
  else if (canXung(ca, cb) || q2 === 'khac' || q2 === 'biKhac') { s2 = 0; n2 = canXung(ca, cb) ? 'Xung' : 'Khắc'; g2 = `${CAN[ca]} – ${CAN[cb]} ${canXung(ca, cb) ? 'tương xung' : 'tương khắc'} — dễ khác quan điểm, nên lắng nghe nhau.`; }
  else if (q2 === 'sinh' || q2 === 'duocSinh') { s2 = 1.5; n2 = 'Tương sinh'; g2 = `${CAN[ca]} – ${CAN[cb]} tương sinh — biết nâng đỡ nhau.`; }
  else { s2 = 1; n2 = 'Bình'; g2 = `${CAN[ca]} – ${CAN[cb]} bình hoà.`; }
  tc.push({ ten: 'Thiên can', a: CAN[ca], b: CAN[cb], diem: s2, max: 2, nhan: n2, giai: g2 });

  // ③ Địa chi năm sinh — ưu tiên xung > hợp > hại/phá/hình
  let s3, n3, g3;
  const hp = `${CHI[za]} – ${CHI[zb]}`;
  if (isXung(za, zb)) { s3 = 0; n3 = 'Lục xung'; g3 = `${hp} lục xung (tứ hành xung) — dễ va chạm, cần nhẫn nại và thấu hiểu.`; }
  else if (isTamHop(za, zb)) { s3 = 2; n3 = 'Tam hợp'; g3 = `${hp} tam hợp — cùng chí hướng, rất hợp.`; }
  else if (isLucHop(za, zb)) {
    const kem = isHinh(za, zb) || isPha(za, zb);
    s3 = kem ? 1.5 : 2; n3 = 'Lục hợp'; g3 = `${hp} lục hợp — gắn bó, che chở cho nhau${kem ? ', nhưng kèm hình/phá nên đôi khi bất đồng' : ''}.`;
  }
  else if (isHai(za, zb) || isPha(za, zb) || isHinh(za, zb)) {
    s3 = 0.5; n3 = isHai(za, zb) ? 'Lục hại' : isPha(za, zb) ? 'Lục phá' : 'Tương hình';
    g3 = `${hp} ${n3.toLowerCase()} — dễ hiểu lầm, nên thẳng thắn và mềm mỏng.`;
  }
  else { s3 = 1; n3 = 'Bình'; g3 = `${hp} bình thường, không xung không hợp.`; }
  tc.push({ ten: 'Địa chi (con giáp)', a: CHI[za], b: CHI[zb], diem: s3, max: 2, nhan: n3, giai: g3 });

  // ④ Cung phi (du niên)
  const px = cungPhi(x.year, x.nam), py = cungPhi(y.year, y.nam);
  const dn = cungPhiHop(px.so, py.so);
  const s4 = { 'Sinh Khí': 2, 'Diên Niên': 2, 'Thiên Y': 1.5, 'Phục Vị': 1.5, 'Họa Hại': 0.5, 'Lục Sát': 0.5, 'Ngũ Quỷ': 0, 'Tuyệt Mệnh': 0 }[dn.ten];
  const pa = a === x ? px : py, pb = a === x ? py : px;
  tc.push({ ten: 'Cung phi', a: `${pa.ten} (${pa.hanhTen})`, b: `${pb.ten} (${pb.hanhTen})`, diem: s4, max: 2, nhan: dn.ten,
    giai: `${px.ten} – ${py.ten} được ${dn.ten} — ${dn.tot ? 'thuận cho hôn nhân, gia đạo.' : 'chưa thuận; nên chọn hướng nhà, ngày cưới kỹ hơn.'}` });

  // ⑤ Thiên mệnh (ngũ hành quái phi)
  const q5 = quanHe(px.hanh, py.hanh);
  const s5 = q5 === 'sinh' || q5 === 'duocSinh' ? 2 : q5 === 'binh' ? 1 : 0;
  tc.push({ ten: 'Thiên mệnh (hành cung phi)', a: pa.hanhTen, b: pb.hanhTen, diem: s5, max: 2,
    nhan: s5 === 2 ? 'Tương sinh' : s5 === 1 ? 'Bình hoà' : 'Tương khắc',
    giai: s5 === 2 ? `${px.hanhTen} – ${py.hanhTen} tương sinh.` : s5 === 1 ? `Cùng hành ${px.hanhTen}.` : `${px.hanhTen} – ${py.hanhTen} tương khắc — cần bù trừ bằng sự quan tâm.` });

  const tong = Math.round(tc.reduce((s, t) => s + t.diem, 0) * 10) / 10;
  // Thần số (tham khảo, không tính điểm)
  let thanSo = null;
  if (a.d && b.d) {
    const sa = soChuDao(a.d, a.m, a.y).so, sb = soChuDao(b.d, b.m, b.y).so;
    const cung = NHOM_SO.some(g => g.includes(coreNum(sa)) && g.includes(coreNum(sb)));
    thanSo = { a: sa, b: sb, cungNhom: cung, giai: cung ? `Số ${sa} và ${sb} cùng nhóm năng lượng — dễ đồng cảm.` : `Số ${sa} và ${sb} khác nhóm — bổ sung cho nhau nếu biết lắng nghe.` };
  }
  return { tong, ketLuan: ketLuanTD(tong), tieuChi: tc, thanSo };
}

export { HANH };
