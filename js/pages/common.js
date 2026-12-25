// Khối hiển thị dùng chung giữa Trang chủ và Chi tiết ngày.
import { esc, tag, tagPlain, meter, isoDate, lunarText, fmtDate } from '../ui.js';
import { CHI, jdFromDate, jdToDate, yearChi, canChiName, yearCan } from '../engine/lunar.js';
import { dayInfo, isXung, isHai, isTamHop, isLucHop, TAM_HOP } from '../engine/calendar.js';

export const today = () => { const n = new Date(); return [n.getDate(), n.getMonth() + 1, n.getFullYear()]; };
export const addDays = (d, m, y, k) => jdToDate(jdFromDate(d, m, y) + k);
export const THU_DAY = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

export function tuoiNote(info, p) {
  if (!p) return '';
  const z = yearChi(p.lunar.year);
  if (isXung(z, info.chi)) return `<div class="note">Ngày ${CHI[info.chi]} xung tuổi ${CHI[z]} của ${esc(p.ten || 'bạn')} — nên thận trọng việc lớn.</div>`;
  return '';
}
export function tuoiHop(info, p) {
  const z = yearChi(p.lunar.year);
  if (isXung(z, info.chi)) return ['xau', `Tuổi ${CHI[z]} xung ngày ${CHI[info.chi]}`];
  if (isHai(z, info.chi)) return ['tb', `Tuổi ${CHI[z]} lục hại với ngày ${CHI[info.chi]}`];
  if (isTamHop(z, info.chi)) return ['tot', `Tuổi ${CHI[z]} tam hợp với ngày ${CHI[info.chi]}`];
  if (isLucHop(z, info.chi)) return ['tot', `Tuổi ${CHI[z]} lục hợp với ngày ${CHI[info.chi]}`];
  return ['tb', `Tuổi ${CHI[z]}: bình thường với ngày ${CHI[info.chi]}`];
}
export const hopChi = z => {
  const g = TAM_HOP.find(x => x.includes(z)).filter(x => x !== z);
  const luc = (13 - z) % 12;
  return [...g, luc].map(i => CHI[i]);
};

export const splitViec = s => s.split(/,\s*/).map(x => x[0].toUpperCase() + x.slice(1));

export function heroCard(info, { home = false } = {}) {
  const lu = info.lunar;
  const gioChips = info.gioTot.map(g => `<span class="chip chip--static is-tot">${g.ten} ${g.khoang}</span>`).join('');
  return `<section class="card card--hero day-hero" aria-labelledby="hero-t">
    <div class="day-hero__thu" id="hero-t">${THU_DAY[new Date(info.y, info.m - 1, info.d).getDay()]} · Tháng ${info.m}/${info.y}</div>
    <div class="day-hero__num">${info.d}</div>
    <div class="day-hero__lunar">Âm lịch: ${lunarText(lu)} (tháng ${lu.monthLen === 30 ? 'đủ' : 'thiếu'})</div>
    <div class="day-hero__cc">Ngày ${info.canChiNgay} · Tháng ${info.canChiThang} · Năm ${info.canChiNam}</div>
    ${info.le.length ? `<div class="tags" style="margin-top:8px">${info.le.map(l => `<span class="tag tag--plain" style="color:var(--son)">◆ ${esc(l)}</span>`).join('')}</div>` : ''}
    <div class="tags">${tag(info.than.hoangDao ? 'tot' : 'xau', `${info.than.hoangDao ? 'Hoàng đạo' : 'Hắc đạo'} · ${info.than.ten}`)}
      ${tagPlain('Trực ' + info.truc.ten)} ${tag(info.tu.tot ? 'tot' : 'xau', 'Sao ' + info.tu.ten)}</div>
    ${meter(info.diem)}
    <div style="text-align:left;margin-top:16px">
      <div class="eyebrow">Giờ hoàng đạo</div>
      <div class="chips chips--wrap" style="margin-top:6px">${gioChips}</div>
      <ul class="list-nen"><li><b>Nên:</b> ${esc(info.truc.nen)}</li></ul>
      <ul class="list-ky"><li><b>Kỵ:</b> ${esc(info.truc.ky)}</li></ul>
      ${info.ky.length ? `<ul class="list-ky">${info.ky.map(k => `<li>Phạm ngày <b>${esc(k.ten)}</b></li>`).join('')}</ul>` : ''}
    </div>
    ${home ? `<a class="btn btn--secondary btn--block" style="margin-top:16px" href="#/ngay/${isoDate(info.d, info.m, info.y)}">Xem chi tiết ngày ›</a>` : ''}
  </section>`;
}

export function upcomingHolidays(d, m, y, n = 2) {
  const out = [];
  for (let k = 1; k <= 120 && out.length < n; k++) {
    const [dd, mm, yy] = addDays(d, m, y, k);
    const i = dayInfo(dd, mm, yy);
    i.le.forEach(l => { if (out.length < n) out.push({ d: dd, m: mm, y: yy, l }); });
  }
  return out;
}
export { dayInfo, fmtDate, canChiName, yearCan };
