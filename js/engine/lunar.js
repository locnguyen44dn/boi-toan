// Âm lịch Việt Nam — thuật toán Hồ Ngọc Đức (múi giờ +7), can chi, tiết khí.
// Module thuần, chạy được cả trình duyệt lẫn node.

const PI = Math.PI;
export const TZ = 7;

export const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
export const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
export const CON_GIAP = ['Chuột', 'Trâu', 'Hổ', 'Mèo', 'Rồng', 'Rắn', 'Ngựa', 'Dê', 'Khỉ', 'Gà', 'Chó', 'Lợn'];
export const THU = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
// 24 tiết khí, bắt đầu từ Xuân phân (kinh độ mặt trời 0°), mỗi tiết 15°
export const TIET_KHI = ['Xuân phân', 'Thanh minh', 'Cốc vũ', 'Lập hạ', 'Tiểu mãn', 'Mang chủng',
  'Hạ chí', 'Tiểu thử', 'Đại thử', 'Lập thu', 'Xử thử', 'Bạch lộ',
  'Thu phân', 'Hàn lộ', 'Sương giáng', 'Lập đông', 'Tiểu tuyết', 'Đại tuyết',
  'Đông chí', 'Tiểu hàn', 'Đại hàn', 'Lập xuân', 'Vũ thủy', 'Kinh trập'];

export function jdFromDate(dd, mm, yy) {
  const a = Math.floor((14 - mm) / 12);
  const y = yy + 4800 - a;
  const m = mm + 12 * a - 3;
  let jd = dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
  if (jd < 2299161) jd = dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - 32083;
  return jd;
}

export function jdToDate(jd) {
  let b, c;
  if (jd > 2299160) {
    const a = jd + 32044;
    b = Math.floor((4 * a + 3) / 146097);
    c = a - Math.floor((b * 146097) / 4);
  } else { b = 0; c = jd + 32082; }
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  const day = e - Math.floor((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * Math.floor(m / 10);
  const year = b * 100 + d - 4800 + Math.floor(m / 10);
  return [day, month, year];
}

function newMoon(k) {
  const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = PI / 180;
  let jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
  jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
  C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
  C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
  C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
  C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
  C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
  C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
  const deltat = T < -11
    ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
    : -0.000278 + 0.000265 * T + 0.000262 * T2;
  return jd1 + C1 - deltat;
}

// Kinh độ mặt trời (radian) tại thời điểm jdn (UT, số thực)
export function sunLongitudeRad(jdn) {
  const T = (jdn - 2451545.0) / 36525, T2 = T * T, dr = PI / 180;
  const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
  DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
  let L = (L0 + DL) * dr;
  L -= PI * 2 * Math.floor(L / (PI * 2));
  return L;
}
export function sunLongitudeDeg(jdn) { return sunLongitudeRad(jdn) * 180 / PI; }
// Kinh độ biểu kiến (độ) tại jdUT: + ΔT, hiệu chỉnh quang sai & chương động (Meeus 25.8).
// Chỉ dùng cho tiết khí / Bát tự — thuật toán âm lịch HNĐ giữ nguyên công thức gốc.
export function sunApparentDeg(jdUT) {
  const y = 2000 + (jdUT - 2451545) / 365.25;
  const t = (y - 2000) / 100;
  const dT = y > 1950 && y < 2150 ? 62.92 + 32.217 * t + 55.89 * t * t : 32 * ((y - 1820) / 100) ** 2 - 20; // giây
  const jde = jdUT + dT / 86400;
  const T = (jde - 2451545) / 36525;
  const om = (125.04 - 1934.136 * T) * PI / 180;
  const v = sunLongitudeDeg(jde) - 0.00569 - 0.00478 * Math.sin(om);
  return ((v % 360) + 360) % 360;
}

// Phần (0..11) kinh độ mặt trời lúc 0h giờ địa phương của ngày dayNumber
function sunSector12(dayNumber, tz) {
  return Math.floor(sunLongitudeRad(dayNumber - 0.5 - tz / 24) / PI * 6);
}
function getNewMoonDay(k, tz) { return Math.floor(newMoon(k) + 0.5 + tz / 24); }

function getLunarMonth11(yy, tz) {
  const off = jdFromDate(31, 12, yy) - 2415021;
  const k = Math.floor(off / 29.530588853);
  let nm = getNewMoonDay(k, tz);
  if (sunSector12(nm, tz) >= 9) nm = getNewMoonDay(k - 1, tz);
  return nm;
}

function getLeapMonthOffset(a11, tz) {
  const k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let last, i = 1;
  let arc = sunSector12(getNewMoonDay(k + i, tz), tz);
  do {
    last = arc; i++;
    arc = sunSector12(getNewMoonDay(k + i, tz), tz);
  } while (arc !== last && i < 14);
  return i - 1;
}

// Dương → Âm. Trả {day, month, year, leap, jd, monthStart, monthLen}
export function solarToLunar(dd, mm, yy, tz = TZ) {
  const dayNumber = jdFromDate(dd, mm, yy);
  const k = Math.floor((dayNumber - 2415021.076998695) / 29.530588853);
  let monthStart = getNewMoonDay(k + 1, tz);
  if (monthStart > dayNumber) monthStart = getNewMoonDay(k, tz);
  let a11 = getLunarMonth11(yy, tz);
  let b11 = a11;
  let lunarYear;
  if (a11 >= monthStart) { lunarYear = yy; a11 = getLunarMonth11(yy - 1, tz); }
  else { lunarYear = yy + 1; b11 = getLunarMonth11(yy + 1, tz); }
  const lunarDay = dayNumber - monthStart + 1;
  const diff = Math.floor((monthStart - a11) / 29);
  let leap = false;
  let lunarMonth = diff + 11;
  if (b11 - a11 > 365) {
    const leapMonthDiff = getLeapMonthOffset(a11, tz);
    if (diff >= leapMonthDiff) {
      lunarMonth = diff + 10;
      if (diff === leapMonthDiff) leap = true;
    }
  }
  if (lunarMonth > 12) lunarMonth -= 12;
  if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
  // độ dài tháng âm
  const kk = Math.floor((monthStart - 2415021.076998695) / 29.530588853 + 0.5);
  let next = getNewMoonDay(kk + 1, tz);
  if (next <= monthStart) next = getNewMoonDay(kk + 2, tz);
  return { day: lunarDay, month: lunarMonth, year: lunarYear, leap, jd: dayNumber, monthStart, monthLen: next - monthStart };
}

// Âm → Dương. Trả [dd, mm, yy] hoặc null nếu tháng nhuận không tồn tại
export function lunarToSolar(lunarDay, lunarMonth, lunarYear, lunarLeap = false, tz = TZ) {
  let a11, b11;
  if (lunarMonth < 11) { a11 = getLunarMonth11(lunarYear - 1, tz); b11 = getLunarMonth11(lunarYear, tz); }
  else { a11 = getLunarMonth11(lunarYear, tz); b11 = getLunarMonth11(lunarYear + 1, tz); }
  const k = Math.floor(0.5 + (a11 - 2415021.076998695) / 29.530588853);
  let off = lunarMonth - 11;
  if (off < 0) off += 12;
  if (b11 - a11 > 365) {
    const leapOff = getLeapMonthOffset(a11, tz);
    let leapMonth = leapOff - 2;
    if (leapMonth < 0) leapMonth += 12;
    if (lunarLeap && lunarMonth !== leapMonth) return null;
    if (lunarLeap || off >= leapOff) off += 1;
  } else if (lunarLeap) return null;
  const monthStart = getNewMoonDay(k + off, tz);
  return jdToDate(monthStart + lunarDay - 1);
}

// Tháng nhuận của năm âm (0 nếu không có)
export function leapMonthOf(lunarYear, tz = TZ) {
  for (let m = 1; m <= 12; m++) if (lunarToSolar(1, m, lunarYear, true, tz)) return m;
  return 0;
}

// ---- Can chi ----
export const canChiName = (c, z) => `${CAN[c]} ${CHI[z]}`;
export const dayCan = jd => (jd + 9) % 10;
export const dayChi = jd => (jd + 1) % 12;
export const yearCan = y => (y + 6) % 10;
export const yearChi = y => (y + 8) % 12;
// tháng âm m (1..12) của năm âm y — tháng Giêng là Dần, can theo Ngũ hổ độn
export const monthCan = (m, y) => (y * 12 + m + 3) % 10;
export const monthChi = m => (m + 1) % 12;
// giờ: chi 0..11 (Tý..Hợi), can theo Ngũ thử độn từ can ngày
export const hourCan = (dCan, hChi) => (dCan * 2 + hChi) % 10;
export const hourToChi = h => Math.floor((h + 1) / 2) % 12; // 23h → Tý
export const GIO_KHOANG = CHI.map((_, i) => {
  const s = (i * 2 + 23) % 24, e = (i * 2 + 1) % 24;
  return `${s}h–${e}h`;
});
// số thứ tự trong 60 hoa giáp (0 = Giáp Tý)
export const hoaGiap = (c, z) => ((6 * c - 5 * z) % 60 + 60) % 60;
export const weekday = jd => (jd + 1) % 7;

// Tiết khí đang hiệu lực vào cuối ngày jd (24h giờ VN)
export function tietKhiOfDay(jd, tz = TZ) {
  return Math.floor(sunApparentDeg(jd + 0.5 - tz / 24) / 15);
}
// Ngày jd có phải ngày giao tiết khí (tiết khí bắt đầu trong ngày)?
export function tietKhiStarts(jd, tz = TZ) {
  return tietKhiOfDay(jd, tz) !== tietKhiOfDay(jd - 1, tz);
}
// Chi của tháng tiết khí (Dần bắt đầu từ Lập xuân 315°) tại thời điểm jdUT
export function tietMonthChiAt(jdUT) {
  const deg = sunApparentDeg(jdUT);
  const idx = Math.floor((((deg - 315) % 360) + 360) % 360 / 30); // 0 = tháng Dần
  return (idx + 2) % 12;
}

// Tìm thời điểm (JD UT) mặt trời đạt kinh độ deg gần nhất sau mốc jdStart
export function findSunLongitude(deg, jdStart) {
  let lo = jdStart, hi = jdStart + 370;
  const norm = x => ((x - deg) % 360 + 540) % 360 - 180;
  // dò từng ngày rồi chia đôi
  let prev = norm(sunApparentDeg(lo));
  for (let t = lo + 1; t <= hi; t++) {
    const cur = norm(sunApparentDeg(t));
    if (prev < 0 && cur >= 0) { lo = t - 1; hi = t; break; }
    prev = cur;
  }
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (norm(sunApparentDeg(mid)) < 0) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

// Ngày dương (dd,mm,yy) từ JD thực UT → giờ VN
export function jdUTToLocal(jdUT, tz = TZ) {
  const t = jdUT + 0.5 + tz / 24;
  const jd = Math.floor(t);
  const frac = t - jd;
  const [d, m, y] = jdToDate(jd);
  const mins = Math.round(frac * 1440);
  return { d, m, y, h: Math.floor(mins / 60) % 24, mi: mins % 60 };
}
// JD UT từ giờ VN
export const localToJdUT = (d, m, y, h = 0, mi = 0, tz = TZ) => jdFromDate(d, m, y) - 0.5 + (h + mi / 60 - tz) / 24;

export const pad = n => String(n).padStart(2, '0');
