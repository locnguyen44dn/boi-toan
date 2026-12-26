// Quy đổi giờ sinh lịch sử ở Việt Nam về giờ chuẩn hiện nay (UTC+7) và chọn múi giờ tính âm lịch.
// Nguồn: IANA tzdata (Asia/Ho_Chi_Minh; backzone Asia/Hanoi) theo Trần Tiến Bình, "Lịch Việt Nam
// thế kỷ XX–XXI" (2005) và các số Công báo; âm lịch: Quyết định 121-CP (8/8/1967) — miền Bắc tính
// âm lịch theo múi giờ 7 từ năm 1968, miền Nam vẫn theo lịch múi giờ 8 (Tết Mậu Thân: 29/1 và 30/1/1968).
import { jdFromDate, jdToDate, solarToLunar, lunarToSolar, CHI, hourToChi, pad } from './lunar.js';

const K = (d, m, y, h = 0, mi = 0) => jdFromDate(d, m, y) * 1440 + h * 60 + mi; // phút theo đồng hồ địa phương
const PLMT = 7 + 6.5 / 60; // giờ Phù Liễn 7:06:30
// [mốc bắt đầu (giờ đồng hồ trước khi đổi), độ lệch UTC (giờ)]
const CHUNG = [[-Infinity, PLMT], [K(1, 5, 1911), 7], [K(31, 12, 1942, 23), 8], [K(14, 3, 1945, 23), 9], [K(2, 9, 1945), 7], [K(1, 4, 1947), 8]];
const BANG = {
  bac: [...CHUNG, [K(1, 10, 1954), 7]],
  nam: [...CHUNG, [K(1, 7, 1955, 1), 7], [K(31, 12, 1959, 23), 8], [K(13, 6, 1975), 7]],
};
const JD_KC0 = jdFromDate(1, 4, 1947), JD_19450902 = jdFromDate(2, 9, 1945), JD_TACH = jdFromDate(1, 10, 1954), JD_NHAP = jdFromDate(13, 6, 1975), JD_AM7 = jdFromDate(1, 1, 1968);

export const MIEN = { bac: 'miền Bắc', nam: 'miền Nam' };
// Ngày sinh rơi vào giai đoạn hai miền dùng giờ / lịch âm khác nhau → cần biết nơi sinh
export function canNoiSinh(d, m, y) { const jd = jdFromDate(d, m, y); return jd >= JD_TACH && jd < JD_NHAP; }

// Độ lệch UTC (giờ) của đồng hồ chính thức tại thời điểm (giờ địa phương); thiếu nơi sinh → theo miền Bắc
export function doLech(d, m, y, h = 12, mi = 0, mien = null) {
  const t = K(d, m, y, h, mi), bang = BANG[mien === 'nam' ? 'nam' : 'bac'];
  let off = 7;
  for (const [tu, o] of bang) if (t >= tu) off = o;
  return off;
}
// 6.883 → "6h53"
const gioKhoang = x => { x = ((x % 24) + 24) % 24; let h = Math.floor(x), m = Math.round((x - h) * 60); if (m === 60) { h = (h + 1) % 24; m = 0; } return m ? `${h}h${pad(m)}` : `${h}h`; };
const tenMui = o => o === PLMT ? 'giờ Phù Liễn, UTC+7:06' : `UTC+${o}`;

// Múi giờ dùng để tính âm lịch cho ngày dương (d,m,y)
export function tzAm(d, m, y, mien = null) {
  const jd = jdFromDate(d, m, y);
  return jd < JD_AM7 || (mien === 'nam' && jd < JD_NHAP) ? 8 : 7;
}
// Múi giờ âm lịch ước theo năm âm (khi người dùng nhập ngày âm)
export const tzNamAm = (y, mien = null) => (y < 1968 || (mien === 'nam' && y < 1975) ? 8 : 7);

export const duongSangAm = (d, m, y, mien = null) => solarToLunar(d, m, y, tzAm(d, m, y, mien));
export function amSangDuong(d, m, y, leap = false, mien = null) {
  const r = lunarToSolar(d, m, y, leap, tzNamAm(y, mien));
  if (!r) return null;
  const tz = tzAm(...r, mien);
  return tz === tzNamAm(y, mien) ? r : lunarToSolar(d, m, y, leap, tz);
}

/**
 * Giờ sinh chuẩn hoá: quy đổi giờ đồng hồ lúc sinh về UTC+7.
 * p: {d,m,y,h,mi,noiSinh,daQuyDoi,gioKieu} → {d,m,y,h,mi, tzAm, lech (phút), muiGoc, thieuNoiSinh, ghiChu}
 */
export function sinhChuan(p) {
  const mien = p.noiSinh || null;
  const thieuNoiSinh = !mien && canNoiSinh(p.d, p.m, p.y);
  const out = { d: p.d, m: p.m, y: p.y, h: p.h, mi: p.mi || 0, lech: 0, muiGoc: 7, thieuNoiSinh, ghiChu: '' };
  if (p.h != null && !p.daQuyDoi) {
    const off = doLech(p.d, p.m, p.y, p.h, p.mi || 0, mien);
    out.muiGoc = off;
    out.lech = Math.round((off - 7) * 60);
    if (out.lech) {
      const t = K(p.d, p.m, p.y, p.h, p.mi || 0) - out.lech;
      const jd = Math.floor(t / 1440), phut = t - jd * 1440;
      [out.d, out.m, out.y] = jdToDate(jd);
      out.h = Math.floor(phut / 60); out.mi = phut % 60;
      const mui = `${tenMui(off)}${mien ? ', ' + MIEN[mien] : ''}`;
      const ngay = out.d !== p.d ? ` ngày ${out.d}/${out.m}` : '';
      if (p.gioKieu === 'canh') {
        // canh giờ lưu giờ giữa (Thìn = 8h, khoảng 7h–9h): đổi cả khoảng 2 tiếng
        const c = hourToChi(p.h), dau = p.h - 1 - out.lech / 60;
        const a = hourToChi(((Math.floor(dau) % 24) + 24) % 24), b = hourToChi(((Math.ceil(dau + 2) - 1) % 24 + 24) % 24);
        out.ghiChu = `Giờ ${CHI[c]} (${gioKhoang(p.h - 1)}–${gioKhoang(p.h + 1)}) theo đồng hồ lúc đó (${mui}) = ${gioKhoang(dau)}–${gioKhoang(dau + 2)}${ngay} giờ chuẩn hiện nay (UTC+7)`
          + (Math.abs(out.lech) < 30 ? `, vẫn thuộc giờ ${CHI[c]} (lệch ${Math.abs(out.lech)} phút, không ảnh hưởng).`
            : a === b ? `, tức giờ ${CHI[a]}.`
            : `, tức giờ ${CHI[a]} hoặc ${CHI[b]}. Đang tính theo giờ ${CHI[hourToChi(out.h)]} (mốc giữa ${gioKhoang(out.h + out.mi / 60)} nằm ở đầu giờ ${CHI[hourToChi(out.h)]}); nếu biết giờ phút cụ thể, hãy nhập để chính xác hơn.`);
      } else {
        out.ghiChu = `Giờ sinh ${pad(p.h)}:${pad(p.mi || 0)} theo đồng hồ lúc đó (${mui}) = ${pad(out.h)}:${pad(out.mi)}${ngay} giờ chuẩn hiện nay (UTC+7).`;
      }
      const jdG = jdFromDate(p.d, p.m, p.y);
      if (off === 8 && jdG >= JD_KC0 && jdG < JD_TACH)
        out.ghiChu += ' Giai đoạn 1947–1954 giờ +8 áp dụng ở vùng Pháp kiểm soát; nếu sinh ở vùng kháng chiến và gia đình ghi theo giờ +7, hãy chọn “Giờ này đã được quy đổi sẵn” khi sửa hồ sơ.';
    }
  }
  out.tzAm = tzAm(out.d, out.m, out.y, mien);
  out.amTruoc1945 = jdFromDate(out.d, out.m, out.y) < JD_19450902;
  return out;
}
