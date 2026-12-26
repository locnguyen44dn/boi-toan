import { esc, tag, tagPlain, disclaimer, details, isoDate, meter } from '../ui.js';
import * as store from '../store.js';
import { dayInfo, addDays, heroCard, THU_DAY, tuoiHop, hopChi, splitViec, lichCuHtml, bindLichMien } from './common.js';
import { CHI, hourToChi, lunarToSolar } from '../engine/lunar.js';
import { napAm } from '../engine/nguhanh.js';
import { TRUC_NGHIA, TU_NGHIA, THAN_NGHIA } from '../data/lich.js';

export function render(main, r) {
  const m = (r.args[0] || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const ok = m && +m[1] >= 1900 && +m[1] <= 2100 && +m[2] >= 1 && +m[2] <= 12 && +m[3] >= 1 && +m[3] <= new Date(+m[1], +m[2], 0).getDate();
  if (!ok) {
    main.innerHTML = `<div class="page error-page"><div class="empty__icon" aria-hidden="true">🌫️</div><h1 class="page__title">Không tìm thấy ngày này</h1><p class="muted">Ngày phải nằm trong khoảng 1900–2100.</p><a class="btn btn--primary" href="#/ngay/${isoDate(...todayArr())}">Về hôm nay</a></div>`;
    return 'Không tìm thấy ngày';
  }
  const [y, mo, d] = [+m[1], +m[2], +m[3]];
  const info = dayInfo(d, mo, y);
  const p = store.defaultProfile();
  const prev = addDays(d, mo, y, -1), next = addDays(d, mo, y, 1);
  const now = new Date();
  const isToday = now.getDate() === d && now.getMonth() + 1 === mo && now.getFullYear() === y;
  const nowChi = hourToChi((now.getUTCHours() + 7) % 24); // giờ Việt Nam
  const hours = info.gio.map(g => `<div class="hours-grid__cell ${g.tot ? 'is-tot' : 'is-xau'}${isToday && g.chi === nowChi ? ' is-now' : ''}">
      <b>${g.ten}</b><small>${g.khoang}</small><small>${g.than}</small><span class="sr-only">${g.tot ? 'hoàng đạo, tốt' : 'hắc đạo'}</span></div>`).join('');
  const kyHtml = info.ky.length ? `<div class="tags">${info.ky.map(k => tag('xau', k.ten)).join('')}</div>${info.ky.map(k => `<p class="small" style="margin-top:8px"><b>${esc(k.ten)}:</b> ${esc(k.mota)}</p>`).join('')}`
    : `<p>${tag('tot', 'Không phạm ngày kỵ phổ biến')}</p>`;
  const tuoi = p ? (() => { const [muc, t] = tuoiHop(info, p); return `<p style="margin-top:8px">${esc(p.ten || 'Bạn')}: ${tag(muc, t)}</p>`; })() : '';

  main.innerHTML = `<div class="page">
    <h1 class="sr-only">${THU_DAY[new Date(y, mo - 1, d).getDay()]}, ${d}/${mo}/${y}</h1>
    <div class="day-hero__nav" style="margin-bottom:12px">
      <a class="btn btn--ghost" href="#/ngay/${isoDate(...prev)}" aria-label="Ngày trước">‹ ${prev[0]}/${prev[1]}</a>
      ${isToday ? tagPlain('Hôm nay') : `<a class="btn btn--ghost" href="#/">Hôm nay</a>`}
      <a class="btn btn--ghost" href="#/ngay/${isoDate(...next)}" aria-label="Ngày sau">${next[0]}/${next[1]} ›</a>
    </div>
    ${lichCuHtml(info.lichMien ? 'haimien' : info.tz === 8 ? 'cu' : null)}
    ${heroCard(info)}
    <section class="card"><h2 class="card__title">Ngày ${esc(info.than.ten)} ${info.than.hoangDao ? 'hoàng đạo' : 'hắc đạo'}</h2>
      <p>${esc(THAN_NGHIA[info.than.ten] || '')}</p>
      <dl class="kv"><dt>Tiết khí</dt><dd>${esc(info.tietKhi)}${info.giaoTiet ? ` (bắt đầu lúc ${info.gioGiaoTiet}${info.tz === 8 ? ' giờ múi +8' : ''} hôm nay)` : ''}</dd>
      <dt>Ngũ hành ngày</dt><dd>${esc(info.canChiNgay)} – ${esc(napAm(info.can, info.chi).ten)}</dd></dl></section>
    <section class="card"><div class="card__head"><h2 class="card__title">Trực & Sao</h2></div><p class="muted small">Trực tính theo tháng tiết khí; can chi tháng theo tháng âm.</p>
      <div class="tags">${tag(info.truc.loai > 0 ? 'tot' : info.truc.loai < 0 ? 'xau' : 'tb', 'Trực ' + info.truc.ten)} ${tag(info.tu.tot ? 'tot' : 'xau', 'Sao ' + info.tu.ten)}</div>
      ${details('Ý nghĩa trực ' + info.truc.ten, `<p>${esc(TRUC_NGHIA[info.truc.ten] || '')}</p>`)}
      ${details('Ý nghĩa sao ' + info.tu.ten, `<p>Sao ${esc(info.tu.ten)} (${esc(info.tu.vat)}, ${esc(info.tu.hanh)}) — ${info.tu.tot ? 'cát tú' : 'hung tú'}. ${esc(TU_NGHIA[info.tu.ten] || '')}</p>`)}
    </section>
    <section class="card"><h2 class="card__title">12 giờ trong ngày</h2>
      <p class="muted small">✓ Giờ hoàng đạo (tốt) · ✕ Giờ hắc đạo${isToday ? ' · Viền vàng: giờ hiện tại' : ''}</p>
      <div class="hours-grid">${hours}</div></section>
    <section class="card"><h2 class="card__title">Việc nên làm & nên tránh</h2>
      <p class="eyebrow" style="margin-top:8px">Nên</p><div class="tags">${splitViec(info.truc.nen).map(v => tag('tot', v)).join('')}</div>
      <p class="eyebrow" style="margin-top:12px">Kỵ</p><div class="tags">${splitViec(info.truc.ky).map(v => tag('xau', v)).join('')}</div></section>
    <section class="card"><h2 class="card__title">Ngày kỵ</h2>${kyHtml}</section>
    <section class="card"><h2 class="card__title">Tuổi xung, hợp</h2>
      <p>Xung: <b>${info.xung.map(esc).join(', ')}</b> (và các tuổi ${CHI[(info.chi + 6) % 12]} nói chung)</p>
      <p>Hợp: <b>${hopChi(info.chi).join(', ')}</b></p>${tuoi}</section>
    ${disclaimer()}</div>`;
  bindLichMien(main, () => render(main, r));
  return `${THU_DAY[new Date(y, mo - 1, d).getDay()]}, ${d}/${mo}/${y}`;
}
const todayArr = () => { const n = new Date(); return [n.getDate(), n.getMonth() + 1, n.getFullYear()]; };
