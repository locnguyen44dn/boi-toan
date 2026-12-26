// Kiểm thử phần tính toán theo docs/quy-tac.md (ca kiểm thử của chuyên gia Tử vi – Phong thủy).
// Chạy: node tests/run.mjs
import * as L from '../js/engine/lunar.js';
import { dayInfo } from '../js/engine/calendar.js';
import { lapBatTu, thapThan } from '../js/engine/battu.js';
import { lapLaSo, viTriTuVi } from '../js/engine/tuvi.js';
import { cungPhi, cungPhiHop, napAm, BAT_TRACH, QUAI } from '../js/engine/nguhanh.js';
import { phanTich, soChuDao, boDau } from '../js/engine/thanso.js';
import { xemHop } from '../js/engine/tinhduyen.js';
import { danhGiaViec } from '../js/engine/calendar.js';
import { lapLaSoTuDuong, MIEU_HAM } from '../js/engine/tuvi.js';
import { mauHop } from '../js/engine/nguhanh.js';
// disclaimer nằm trong ui.js (dùng DOM khi chạy) — đọc nguồn để kiểm câu miễn trừ
import { readFileSync } from 'node:fs';
const disclaimer = () => readFileSync(new URL('../js/ui.js', import.meta.url), 'utf8').match(/export const disclaimer[^\n]+/)[0];

let pass = 0, fail = 0;
const eq = (id, got, exp) => {
  const g = JSON.stringify(got), e = JSON.stringify(exp);
  if (g === e) pass++; else { fail++; console.log(`✕ ${id}: được ${g}, kỳ vọng ${e}`); }
};
const P = s => s.split('/').map(Number);
const lu = s => { const [d, m, y] = P(s); const r = L.solarToLunar(d, m, y); return `${r.day}/${r.month}${r.leap ? 'N' : ''}/${r.year}`; };

// P1 — Âm lịch
const TET = { 2020: '25/1', 2021: '12/2', 2022: '1/2', 2023: '22/1', 2024: '10/2', 2025: '29/1', 2026: '17/2', 2027: '6/2', 2028: '26/1', 2029: '13/2', 2030: '2/2' };
for (const [y, v] of Object.entries(TET)) eq('Tết ' + y, lu(`${v}/${y}`), `1/1/${y}`);
[['23/5/2020', '1/4N/2020'], ['21/6/2020', '1/5/2020'], ['22/3/2023', '1/2N/2023'], ['20/4/2023', '1/3/2023'],
 ['25/7/2025', '1/6N/2025'], ['20/8/2025', '27/6N/2025'], ['23/6/2028', '1/5N/2028'], ['22/12/2033', '1/11N/2033'],
 ['1/1/2000', '25/11/1999'], ['25/12/2026', '17/11/2026']].forEach(([s, e], i) => eq('L' + (12 + i), lu(s), e));
eq('L22', L.lunarToSolar(1, 1, 1985), [21, 1, 1985]);
eq('L23', L.lunarToSolar(1, 1, 2007), [17, 2, 2007]);
eq('L24', L.lunarToSolar(1, 1, 1968), [29, 1, 1968]);
eq('L25', L.lunarToSolar(1, 7, 1987, true), [24, 8, 1987]);
eq('L26', [2017, 2020, 2023, 2025, 2028, 2026].map(y => L.leapMonthOf(y)), [6, 4, 2, 6, 5, 0]);
eq('L27', L.lunarToSolar(1, 6, 2026, true), null);

// P2 — Can chi
const cc = s => { const [d, m, y] = P(s); return dayInfo(d, m, y); };
eq('C01', [L.jdFromDate(1, 1, 2000), cc('1/1/2000').canChiNgay], [2451545, 'Mậu Ngọ']);
const c02 = cc('25/12/2026'); eq('C02', [c02.jd, c02.canChiNgay, c02.canChiThang, c02.canChiNam], [2461400, 'Quý Dậu', 'Canh Tý', 'Bính Ngọ']);
const c03 = cc('1/1/2024'); eq('C03', [c03.canChiNgay, c03.canChiThang, c03.canChiNam], ['Giáp Tý', 'Giáp Tý', 'Quý Mão']);
const c04 = cc('17/2/2026'); eq('C04', [c04.canChiNgay, c04.canChiThang, c04.canChiNam], ['Nhâm Tuất', 'Canh Dần', 'Bính Ngọ']);
const c05 = cc('9/2/2026'); eq('C05', [c05.canChiNgay, c05.canChiThang, c05.canChiNam], ['Giáp Dần', 'Kỷ Sửu', 'Ất Tỵ']);
eq('C06', cc('15/5/1990').canChiNgay, 'Canh Thìn');
eq('C07', [1984, 2026, 1990].map(y => L.canChiName(L.yearCan(y), L.yearChi(y))), ['Giáp Tý', 'Bính Ngọ', 'Canh Ngọ']);
eq('C08', L.canChiName(L.hourCan(6, L.hourToChi(10)), L.hourToChi(10)), 'Tân Tỵ');
eq('C09', L.canChiName(L.hourCan(4, L.hourToChi(12)), L.hourToChi(12)), 'Mậu Ngọ');

// P4 — Hoàng đạo
[['1/1/2000', 'Tư Mệnh', 'Tý,Sửu,Mão,Ngọ,Thân,Dậu'], ['1/1/2024', 'Kim Quỹ', 'Tý,Sửu,Mão,Ngọ,Thân,Dậu'],
 ['25/12/2026', 'Minh Đường', 'Tý,Dần,Mão,Ngọ,Mùi,Dậu'], ['17/2/2026', 'Tư Mệnh', 'Dần,Thìn,Tỵ,Thân,Dậu,Hợi'],
 ['7/2/2026', 'Thiên Hình', 'Tý,Sửu,Mão,Ngọ,Thân,Dậu'], ['9/2/2026', 'Kim Quỹ', 'Tý,Sửu,Thìn,Tỵ,Mùi,Tuất'],
 ['3/3/2026', 'Thanh Long', 'Tý,Sửu,Mão,Ngọ,Thân,Dậu'], ['16/4/2026', 'Bạch Hổ', 'Tý,Sửu,Thìn,Tỵ,Mùi,Tuất'],
 ['23/5/2020', 'Thiên Lao', 'Tý,Sửu,Thìn,Tỵ,Mùi,Tuất'], ['24/2/2026', 'Kim Đường', 'Sửu,Thìn,Ngọ,Mùi,Tuất,Hợi'],
].forEach(([s, than, gio], i) => { const x = cc(s); eq('H' + (i + 1), [x.than.ten, x.gioTot.map(g => g.ten).join(',')], [than, gio]); });

// P5 — Trực, 28 tú, ngày kỵ
[['1/1/2000', 'Phá', 'Vị', []], ['1/1/2024', 'Kiến', 'Tất', []], ['25/12/2026', 'Thu', 'Lâu', []],
 ['7/2/2026', 'Khai', 'Đê', []], ['9/2/2026', 'Kiến', 'Tâm', ['Tam Nương']], ['13/2/2026', 'Định', 'Ngưu', []],
 ['17/2/2026', 'Thành', 'Thất', ['Thọ Tử']], ['6/12/2026', 'Bình', 'Tinh', []], ['7/12/2026', 'Bình', 'Trương', []],
 ['29/1/2025', 'Thu', 'Sâm', ['Thọ Tử']], ['19/2/2026', 'Khai', 'Khuê', ['Tam Nương', 'Sát Chủ']],
 ['21/2/2026', 'Kiến', 'Vị', ['Nguyệt Kỵ']], ['24/2/2026', 'Bình', 'Chủy', ['Sát Chủ Âm']],
 ['1/3/2026', 'Thành', 'Tinh', ['Tam Nương', 'Dương Công Kỵ Nhật', 'Thọ Tử']], ['3/3/2026', 'Khai', 'Dực', ['Sát Chủ']],
].forEach(([s, truc, tu, ky], i) => { const x = cc(s); eq('T' + pad2(i + 1), [x.truc.ten, x.tu.ten, x.ky.map(k => k.ten)], [truc, tu, ky]); });
function pad2(n) { return String(n).padStart(2, '0'); }

// P8 — Bát tự
const bt = (d, m, y, h, mi, nam = true) => lapBatTu({ d, m, y, h, mi, nam }).pillars.map(p => p.ten).join(' · ');
eq('B01', bt(15, 5, 1990, 10, 30), 'Canh Ngọ · Tân Tỵ · Canh Thìn · Tân Tỵ');
eq('B02', bt(3, 2, 1995, 14, 0, false), 'Giáp Tuất · Đinh Sửu · Ất Sửu · Quý Mùi');
eq('B03', bt(4, 2, 1995, 20, 0), 'Ất Hợi · Mậu Dần · Bính Dần · Mậu Tuất');
eq('B04', bt(1, 1, 2000, 23, 30), 'Kỷ Mão · Bính Tý · Kỷ Mùi · Giáp Tý');
eq('B05', bt(1, 1, 2000, 12, 0), 'Kỷ Mão · Bính Tý · Mậu Ngọ · Mậu Ngọ');
eq('B06', bt(25, 12, 2026, 9, 0), 'Bính Ngọ · Canh Tý · Quý Dậu · Đinh Tỵ');
eq('B07', bt(10, 2, 2024, 0, 30), 'Giáp Thìn · Bính Dần · Giáp Thìn · Giáp Tý');
eq('B08', [thapThan(6, 2), thapThan(6, 3), thapThan(1, 9)], ['Thất Sát', 'Chính Quan', 'Thiên Ấn']);

// P9 — Tử vi
const pos = (ls, sao) => L.CHI[ls.cung.findIndex(c => c.chinh.some(s => s.ten === sao) || c.phu.includes(sao))];
const v1 = lapLaSo({ lunarDay: 13, lunarMonth: 2, lunarYear: 1984, hourChi: 4, nam: true });
eq('V01 Mệnh/Thân/Cục', [L.CHI[v1.menh], v1.cung[v1.menh].canChi, L.CHI[v1.than], v1.thanCu, v1.cuc], ['Hợi', 'Ất Hợi', 'Mùi', 'Tài Bạch', 'Hỏa lục cục']);
eq('V01 chính tinh', ['Tử Vi', 'Thiên Cơ', 'Thái Dương', 'Vũ Khúc', 'Thiên Đồng', 'Liêm Trinh', 'Thiên Phủ', 'Thái Âm', 'Tham Lang', 'Cự Môn', 'Thiên Tướng', 'Thiên Lương', 'Thất Sát', 'Phá Quân'].map(s => pos(v1, s)),
  ['Hợi', 'Tuất', 'Thân', 'Mùi', 'Ngọ', 'Mão', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi', 'Mão']);
eq('V01 phụ tinh', ['Lộc Tồn', 'Kình Dương', 'Đà La', 'Văn Xương', 'Văn Khúc', 'Tả Phù', 'Hữu Bật', 'Thiên Khôi', 'Thiên Việt', 'Địa Kiếp', 'Địa Không', 'Hỏa Tinh', 'Linh Tinh'].map(s => pos(v1, s)),
  ['Dần', 'Mão', 'Sửu', 'Ngọ', 'Thân', 'Tỵ', 'Dậu', 'Sửu', 'Mùi', 'Mão', 'Mùi', 'Ngọ', 'Ngọ']);
const hoa = ls => Object.fromEntries(ls.cung.flatMap(c => c.hoa.map(h => [h.ten, h.sao])));
eq('V01 tứ hóa', hoa(v1), { 'Hóa Lộc': 'Liêm Trinh', 'Hóa Quyền': 'Phá Quân', 'Hóa Khoa': 'Vũ Khúc', 'Hóa Kỵ': 'Thái Dương' });
eq('V01 tràng sinh + đại hạn', [L.CHI[v1.cung.findIndex(c => c.trangSinh === 'Tràng Sinh')], v1.cung[v1.menh].daiHan], ['Dần', 6]);
const v2 = lapLaSo({ lunarDay: 7, lunarMonth: 10, lunarYear: 1993, hourChi: 1, nam: true });
eq('V02', [L.CHI[v2.menh], v2.cung[v2.menh].canChi, L.CHI[v2.than], v2.cuc, ...['Tử Vi', 'Thiên Cơ', 'Thái Dương', 'Vũ Khúc', 'Thiên Đồng', 'Liêm Trinh', 'Thiên Phủ', 'Thái Âm', 'Tham Lang', 'Cự Môn', 'Thiên Tướng', 'Thiên Lương', 'Thất Sát', 'Phá Quân'].map(s => pos(v2, s)),
  L.CHI[v2.cung.findIndex(c => c.trangSinh === 'Tràng Sinh')], v2.cung[10].daiHan, v2.cung[9].daiHan],
  ['Tuất', 'Nhâm Tuất', 'Tý', 'Thủy nhị cục', 'Thìn', 'Mão', 'Sửu', 'Tý', 'Hợi', 'Thân', 'Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Tuất', 'Thân', 2, 12]);
const v3 = lapLaSo({ lunarDay: 21, lunarMonth: 4, lunarYear: 1990, hourChi: 5, nam: false });
eq('V03', [L.CHI[v3.menh], v3.cung[v3.menh].canChi, L.CHI[v3.than], v3.cuc, ...['Tử Vi', 'Thiên Phủ', 'Thiên Cơ', 'Thái Dương', 'Vũ Khúc', 'Thiên Đồng', 'Liêm Trinh', 'Thái Âm', 'Tham Lang', 'Cự Môn', 'Thiên Tướng', 'Thiên Lương', 'Thất Sát', 'Phá Quân'].map(s => pos(v3, s)), v3.cung[0].daiHan, v3.cung[11].daiHan],
  ['Tý', 'Mậu Tý', 'Tuất', 'Hỏa lục cục', 'Dần', 'Dần', 'Sửu', 'Hợi', 'Tuất', 'Dậu', 'Ngọ', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Tý', 6, 16]);
// S01 giờ giao tiết khí: đối chiếu USNO (phân điểm, UTC) & Đài Thiên văn Hồng Kông (24 tiết, UTC+8) — sai ≤ 2 phút (quy-tac §3)
{
  const REF = [[1901,3,21,7,23,0],[1901,9,23,18,9,0],[1950,3,21,4,35,0],[1950,9,23,14,43,0],[1965,3,20,20,5,0],[1965,9,23,6,6,0],[1980,3,20,11,10,0],[1980,9,22,21,9,0],[1990,3,20,21,19,0],[1990,9,23,6,56,0],[2000,3,20,7,35,0],[2000,9,22,17,28,0],[2010,3,20,17,32,0],[2010,9,23,3,9,0],[2019,1,5,23,39,8],[2019,2,19,7,4,8],[2019,4,5,9,51,8],[2019,5,21,15,59,8],[2019,7,7,17,21,8],[2019,8,23,18,2,8],[2019,10,8,22,6,8],[2019,11,22,22,59,8],[2024,1,6,4,49,8],[2024,2,19,12,13,8],[2024,4,4,15,2,8],[2024,5,20,21,0,8],[2024,7,6,22,20,8],[2024,8,22,22,55,8],[2024,10,8,3,0,8],[2024,11,22,3,56,8],[2026,1,5,16,23,8],[2026,2,18,23,52,8],[2026,4,5,2,40,8],[2026,5,21,8,37,8],[2026,7,7,9,57,8],[2026,8,23,10,19,8],[2026,10,8,14,29,8],[2026,11,22,15,23,8],[2028,1,6,3,55,8],[2028,2,19,11,26,8],[2028,4,4,14,3,8],[2028,5,20,20,10,8],[2028,7,6,21,30,8],[2028,8,22,22,1,8],[2028,10,8,2,9,8],[2028,11,22,2,54,8]];
  const errs = REF.map(([y, m, d, h, mi, tz]) => {
    const jd = L.jdFromDate(d, m, y) - 0.5 + (h + mi / 60 - tz) / 24;
    const deg = Math.round(L.sunApparentDeg(jd) / 15) * 15 % 360;
    return Math.abs(L.findSunLongitude(deg, jd - 5) - jd) * 1440;
  });
  eq('S01 giờ giao tiết sai ≤ 2 phút (' + REF.length + ' mốc, max ' + Math.max(...errs).toFixed(1) + '′)', errs.every(e => e <= 2), true);
  eq('S02 dayInfo giờ giao tiết 2026', [[4, 2], [20, 3], [5, 5], [22, 12]].map(([d, m]) => dayInfo(d, m, 2026).gioGiaoTiet), ['03:02', '21:46', '18:49', '03:50']);
  eq('S03 ngày thường không có giờ giao tiết', dayInfo(25, 12, 2026).gioGiaoTiet, null);
}
// M — quy đổi giờ lịch sử (IANA tzdata) & âm lịch theo thời kỳ (QĐ 121-CP)
{
  const M = await import('../js/engine/muigio.js');
  const am = (d, m, y, mien) => { const l = M.duongSangAm(d, m, y, mien); return `${l.day}/${l.month}`; };
  eq('M01 Tết Mậu Thân 1968: Bắc 29/1, Nam 30/1', [am(29, 1, 1968, 'bac'), am(29, 1, 1968, 'nam'), am(30, 1, 1968, 'nam')], ['1/1', '30/12', '1/1']);
  eq('M01 ngày âm → dương theo miền', [M.amSangDuong(1, 1, 1968, false, 'bac'), M.amSangDuong(1, 1, 1968, false, 'nam')].map(String), ['29,1,1968', '30,1,1968']);
  eq('M02 độ lệch đồng hồ theo thời kỳ', [
    M.doLech(1, 6, 1908), M.doLech(1, 6, 1930), M.doLech(1, 6, 1944), M.doLech(1, 6, 1945), M.doLech(1, 6, 1946), M.doLech(1, 6, 1950),
    M.doLech(1, 6, 1957, 12, 0, 'bac'), M.doLech(1, 6, 1957, 12, 0, 'nam'), M.doLech(31, 12, 1959, 22, 59, 'nam'), M.doLech(1, 1, 1960, 0, 30, 'nam'),
    M.doLech(1, 6, 1965, 12, 0, 'bac'), M.doLech(1, 6, 1965, 12, 0, 'nam'), M.doLech(12, 6, 1975, 12, 0, 'nam'), M.doLech(13, 6, 1975, 12, 0, 'nam'), M.doLech(1, 6, 1990)],
    [7 + 6.5 / 60, 7, 8, 9, 7, 8, 7, 7, 7, 8, 7, 8, 8, 7, 7]);
  const s1 = M.sinhChuan({ d: 1, m: 6, y: 1945, h: 0, mi: 30 });
  eq('M03 quy đổi qua nửa đêm (UTC+9 → +7)', [s1.d, s1.m, s1.y, s1.h, s1.mi, s1.lech], [31, 5, 1945, 22, 30, 120]);
  const s2 = M.sinhChuan({ d: 15, m: 3, y: 1965, h: 9, mi: 30, noiSinh: 'nam' }), s3 = M.sinhChuan({ d: 15, m: 3, y: 1965, h: 9, mi: 30, noiSinh: 'nam', daQuyDoi: true });
  eq('M04 miền Nam 1965 trừ 1 giờ; đã quy đổi thì giữ nguyên', [s2.h, s2.mi, s3.h, s3.lech, M.sinhChuan({ d: 15, m: 3, y: 1965, h: 9, mi: 30 }).thieuNoiSinh], [8, 30, 9, 0, true]);
  eq('M05 cần nơi sinh chỉ 1/10/1954–12/6/1975', [M.canNoiSinh(30, 9, 1954), M.canNoiSinh(1, 10, 1954), M.canNoiSinh(12, 6, 1975), M.canNoiSinh(13, 6, 1975)], [false, true, true, false]);
  const tvB = lapLaSoTuDuong({ d: 30, m: 1, y: 1968, h: 10, nam: true, tz: 7 }), tvN = lapLaSoTuDuong({ d: 30, m: 1, y: 1968, h: 10, nam: true, tz: 8 });
  eq('M06 lá số theo lịch âm từng miền', [tvB.lunarDay, tvN.lunarDay], [2, 1]);
  // M07 đối chiếu bảng múi giờ với dữ liệu IANA trong ICU của Node (Asia/Ho_Chi_Minh), 1912–1989
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Ho_Chi_Minh', timeZoneName: 'longOffset' });
  let sai = 0;
  for (let jd = L.jdFromDate(1, 1, 1912); jd < L.jdFromDate(1, 1, 1990); jd += 7) {
    const [d, m, y] = L.jdToDate(jd), off = M.doLech(d, m, y, 12, 0, 'nam');
    const z = fmt.formatToParts(new Date(Date.UTC(y, m - 1, d, 12) - off * 3600e3)).find(x => x.type === 'timeZoneName').value;
    if (+z.slice(3, 6) !== off) sai++;
  }
  const lu = (d, m, y, tz) => { const l = L.solarToLunar(d, m, y, tz); return `${l.day}/${l.month}${l.leap ? 'N' : ''}`; };
  eq('M08 sóc sát nửa đêm không ra "ngày 0"', [lu(22, 3, 1947, 8), lu(23, 3, 1947, 8), lu(19, 4, 1939, 8), lu(7, 5, 2054, 7), lu(9, 4, 2062, 7), L.solarToLunar(22, 3, 1947, 8).monthLen], ['30/2', '1/2N', '30/2', '30/3', '30/2', 30]);
  eq('M09 âm lịch 1900–2100 (múi 7 & 8): ngày 1–30, đổi qua lại khớp', (() => { for (const tz of [7, 8]) for (let jd = L.jdFromDate(1, 1, 1900); jd < L.jdFromDate(1, 1, 2101); jd += 1) {
    const [d, m, y] = L.jdToDate(jd), l = L.solarToLunar(d, m, y, tz);
    if (l.day < 1 || l.day > 30) return `${d}/${m}/${y} tz${tz}`;
    if (l.day === 1 || l.day >= 29) { const r = L.lunarToSolar(l.day, l.month, l.year, l.leap, tz); if (!r || r.join() !== [d, m, y].join()) return `rt ${d}/${m}/${y} tz${tz}`; } }
    return 'ok'; })(), 'ok');
  {
    const C = await import('../js/engine/calendar.js');
    const di = (d, m, y) => { const i = C.dayInfo(d, m, y); return `${i.lunar.day}/${i.lunar.month}|${i.le.join(',')}|tz${i.tz}|${i.lichMien}`; };
    C.setLichMien('bac');
    const bac = [di(29, 1, 1968), di(30, 1, 1968), di(29, 1, 1903), di(1, 1, 1990)];
    C.setLichMien('nam');
    const nam = [di(29, 1, 1968), di(30, 1, 1968), di(1, 6, 1975), di(13, 6, 1975)];
    C.setLichMien('bac');
    eq('M10 lịch năm cũ: Bắc', bac, ['1/1|Tết Nguyên Đán|tz7|bac', '2/1|Mùng 2 Tết|tz7|bac', '1/1|Tết Nguyên Đán|tz8|null', `${L.solarToLunar(1, 1, 1990).day}/${L.solarToLunar(1, 1, 1990).month}|Tết Dương lịch|tz7|null`]);
    eq('M10 lịch năm cũ: Nam', nam.map(x => x.split('|').slice(0, 1).concat(x.split('|').slice(2)).join('|')), ['30/12|tz8|nam', '1/1|tz8|nam', `${L.solarToLunar(1, 6, 1975, 8).day}/${L.solarToLunar(1, 6, 1975, 8).month}|tz8|nam`, `${L.solarToLunar(13, 6, 1975).day}/${L.solarToLunar(13, 6, 1975).month}|tz7|null`]);
    // ngày giao tiết theo múi lịch: số ngày giao tiết mỗi năm vẫn đủ 24 cho năm cũ
    let n = 0; for (let jd = L.jdFromDate(1, 1, 1960); jd < L.jdFromDate(1, 1, 1961); jd++) { const [d, m, y] = L.jdToDate(jd); if (C.dayInfo(d, m, y).giaoTiet) n++; }
    eq('M11 năm 1960 (múi +8) đủ 24 ngày giao tiết', n, 24);
  }
  eq('M07 khớp IANA/ICU Asia/Ho_Chi_Minh 1912–1989', sai, 0);
}
// V06 Tuần/Triệt (quy-tac §9.2, ca 19)
const tt = ls => [ls.tuan, ls.triet].map(x => x.map(z => L.CHI[z]).join('-'));
eq('V06 Tuần/Triệt Giáp Tý', tt(v1), ['Tuất-Hợi', 'Thân-Dậu']);
eq('V06 Tuần/Triệt Quý Dậu', tt(v2), ['Tuất-Hợi', 'Tý-Sửu']);
eq('V06 Tuần/Triệt Canh Ngọ', tt(v3), ['Tuất-Hợi', 'Ngọ-Mùi']);
const v6 = lapLaSo({ lunarDay: 1, lunarMonth: 1, lunarYear: 1994, hourChi: 0, nam: true });
eq('V06 Tuần/Triệt trùng Giáp Tuất', [...tt(v6), v6.tuanTrietTrung, v1.tuanTrietTrung], ['Thân-Dậu', 'Thân-Dậu', true, false]);
eq('V06 số năm trùng / 60', Array.from({ length: 60 }, (_, i) => lapLaSo({ lunarDay: 1, lunarMonth: 1, lunarYear: 1984 + i, hourChi: 0, nam: true }).tuanTrietTrung).filter(Boolean).length, 10);
eq('V06 Tuần/Triệt 60 năm', (() => { const ok = []; for (let y = 1984; y < 2044; y++) { const ls = lapLaSo({ lunarDay: 1, lunarMonth: 1, lunarYear: y, hourChi: 0, nam: true });
  const c = (y + 6) % 10, z = (y + 8) % 12, dau = ((z - c) % 12 + 12) % 12; // chi đầu tuần Giáp
  const expTuan = [(dau + 10) % 12, (dau + 11) % 12], expTriet = { 0: [8, 9], 1: [6, 7], 2: [4, 5], 3: [2, 3], 4: [0, 1] }[c % 5];
  ok.push(String(ls.tuan) === String(expTuan) && String(ls.triet) === String(expTriet) && ls.cung.filter(x => x.tuan).length === 2 && ls.cung.filter(x => x.triet).length === 2); }
  return ok.every(Boolean); })(), true);
// V05 bất biến
let okV5 = true;
for (let m = 1; m <= 12; m++) for (let h = 0; h < 12; h++) {
  const ls = lapLaSo({ lunarDay: 10, lunarMonth: m, lunarYear: 2000, hourChi: h, nam: true });
  if (!['Mệnh', 'Phúc Đức', 'Quan Lộc', 'Thiên Di', 'Tài Bạch', 'Phu Thê'].includes(ls.cung[ls.than].ten)) okV5 = false;
}
for (const c of [2, 3, 4, 5, 6]) for (let d = 1; d <= 30; d++) { const tv = viTriTuVi(c, d); if (tv < 0 || tv > 11) okV5 = false; }
eq('V05', okV5, true);

// P10 — Bát trạch & nạp âm
const cp = (y, nam) => cungPhi(y, nam).ten;
eq('F01', [cp(1990, true), cp(1990, false), cungPhi(1990, true).nhom, cungPhi(1990, false).nhom], ['Khảm', 'Cấn', 'Đông tứ mệnh', 'Tây tứ mệnh']);
eq('F02', [cp(1995, true), cp(1995, false)], ['Khôn', 'Khảm']);
eq('F03', [cp(2000, true), cp(2000, false)], ['Ly', 'Càn']);
eq('F04', [cp(1984, true), cp(1984, false)], ['Đoài', 'Cấn']);
eq('F05', [cp(1986, false), cp(1986, true)], ['Khảm', 'Khôn']);
eq('F06', [cp(2024, false), cp(2024, true)], ['Chấn', 'Chấn']);
eq('F07', BAT_TRACH[1], ['Đông Nam', 'Đông', 'Nam', 'Bắc', 'Tây', 'Đông Bắc', 'Tây Bắc', 'Tây Nam']);
eq('F08', BAT_TRACH[6], ['Tây', 'Đông Bắc', 'Tây Nam', 'Tây Bắc', 'Đông Nam', 'Đông', 'Bắc', 'Nam']);
eq('F09', [cungPhiHop(1, 9).ten, cungPhiHop(7, 8).ten, cungPhiHop(1, 7).ten], ['Diên Niên', 'Diên Niên', 'Họa Hại']);
eq('F10', [[0, 0], [4, 6], [9, 9], [2, 6], [6, 6], [8, 10]].map(([c, z]) => napAm(c, z).ten), ['Hải Trung Kim', 'Thiên Thượng Hỏa', 'Kiếm Phong Kim', 'Thiên Hà Thủy', 'Lộ Bàng Thổ', 'Đại Hải Thủy']);
// bảng bát trạch: mỗi quái có đủ 8 hướng khác nhau; Phục Vị = hướng của chính quái
eq('F11', Object.entries(BAT_TRACH).every(([k, a]) => new Set(a).size === 8 && a[3] === QUAI[k].huong), true);

eq('F12', [xemHop({ nam: true, year: 1990 }, { nam: false, year: 1992 }).tong, xemHop({ nam: true, year: 1984 }, { nam: false, year: 1990 }).tong], [7, 6]);
eq('B01 mức', lapBatTu({ d: 15, m: 5, y: 1990, h: 10, mi: 30, nam: true }).muc, 'trungHoa');

// P12 — Thần số học
const ns = (ten, d, m, y) => { const a = phanTich({ ten, d, m, y, namNay: 2026 }); return [a.chuDao, a.suMenh, a.linhHon, a.nhanCach, a.ngaySinh, a.namCaNhan]; };
eq('N01', ns('Nguyễn Văn An', 15, 5, 1990), [3, 3, 8, 4, 6, 3]);
eq('N02', ns('Trần Thị Thúy Hằng', 29, 11, 1984), [8, 5, 3, 11, 11, 5]);
eq('N03', ns('Lê Minh Đức', 4, 7, 2002), [6, 8, 8, 9, 4, 3]);
eq('N04', ns('Phạm Ngọc Yến', 9, 9, 1999), [1, 4, 1, 3, 9, 1]);
eq('N05', [soChuDao(7, 7, 1981).so, soChuDao(25, 11, 1982).so, soChuDao(5, 11, 1986).so], [6, 2, 22]);
eq('N06', boDau('Đặng Thùy Dương').toUpperCase().replace(/[^A-Z]/g, ''), 'DANGTHUYDUONG');

// Ca bổ sung X01–X16 (docs/tham-dinh.md)
eq('X01', ['Thiên Mã', 'Đào Hoa', 'Hồng Loan', 'Thiên Hỷ', 'Thái Tuế'].map(s => pos(v1, s)), ['Dần', 'Dậu', 'Mão', 'Dậu', 'Tý']);
const HOA4 = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'];
const hoaPos = ls => { const m = Object.fromEntries(ls.cung.flatMap(c => c.hoa.map(h => [h.ten, L.CHI[c.chi]]))); return Object.fromEntries(HOA4.map(k => [k, m[k]])); };
eq('X02', [...['Thiên Mã', 'Đào Hoa', 'Hồng Loan', 'Thiên Hỷ', 'Thiên Khôi', 'Thiên Việt'].map(s => pos(v3, s)), hoaPos(v3)],
  ['Thân', 'Mão', 'Dậu', 'Mão', 'Ngọ', 'Dần', { 'Hóa Lộc': 'Hợi', 'Hóa Quyền': 'Tuất', 'Hóa Khoa': 'Mão', 'Hóa Kỵ': 'Dậu' }]);
eq('X03', Object.values(MIEU_HAM).every(v => [...v].length === 12), true);
const x4 = lapLaSoTuDuong({ d: 16, m: 2, y: 2026, h: 23, mi: 30, nam: true });
eq('X04', [x4.lunarDay, x4.lunarMonth, x4.lunarYear, x4.namCanChi, x4.hourChi], [1, 1, 2026, 'Bính Ngọ', 0]);
const dv = (d, m, y, h, mi, nam) => { const b = lapBatTu({ d, m, y, h, mi, nam }); return [b.thuan, b.tuoiKhoi, ...b.daiVan.slice(0, 3).map(x => x.ten)]; };
eq('X05', dv(15, 5, 1990, 10, 30, true), [true, 7, 'Nhâm Ngọ', 'Quý Mùi', 'Giáp Thân']);
eq('X06', dv(15, 5, 1990, 10, 30, false), [false, 3, 'Canh Thìn', 'Kỷ Mão', 'Mậu Dần']);
eq('X07', dv(3, 2, 1995, 14, 0, false).slice(0, 3), [false, 9, 'Bính Tý']);
eq('X08', dv(4, 2, 1995, 20, 0, true).slice(0, 3), [false, 1, 'Đinh Sửu']);
eq('X09', !!lapBatTu({ d: 4, m: 2, y: 2026, h: 3, mi: 0, nam: true }).satTiet, true);
eq('X10', [cc('17/2/2026').muc !== 'tot', cc('1/3/2026').muc !== 'tot', danhGiaViec(cc('17/2/2026'), 'cuoi-hoi', 6).muc !== 'tot'], [true, true, true]);
eq('X11', danhGiaViec(cc('24/2/2026'), 'cuoi-hoi').ly.some(l => l.includes('Sát Chủ Âm')), false);
eq('X12', [cc('25/12/2026').xung, cc('1/1/2024').xung], [['Kỷ Mão', 'Đinh Mão'], ['Canh Ngọ', 'Mậu Ngọ']]);
eq('X13', [cc('16/2/2026').le, L.lunarToSolar(10, 3, 2026) && cc(L.lunarToSolar(10, 3, 2026).join('/')).le.includes('Giỗ Tổ Hùng Vương')], [['Giao thừa'], true]);
eq('X14', [2017, 2020, 2023, 2025, 2026, 2028, 2033].map(y => L.leapMonthOf(y)), [6, 4, 2, 6, 0, 5, 11]);
eq('X15', [mauHop(3).tuongSinh, mauHop(3).ky], [['Vàng', 'Nâu đất'], ['Đỏ', 'Hồng', 'Tím']]);
eq('X16', disclaimer().includes('tham khảo – giải trí'), true);

console.log(`\n${pass} đạt, ${fail} lỗi`);
process.exit(fail ? 1 : 0);
