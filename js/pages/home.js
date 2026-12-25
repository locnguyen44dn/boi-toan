import { esc, disclaimer, hanhByName, isoDate, fmtDate } from '../ui.js';
import { featuresGrid } from '../app.js';
import * as store from '../store.js';
import { dayInfo, today, addDays, heroCard, tuoiNote, upcomingHolidays } from './common.js';
import { namCaNhan } from '../engine/thanso.js';
import { napAmNam, HANH, HANH_INFO, sinhRa, CAN_HANH } from '../engine/nguhanh.js';

export function render(main, r) {
  const [d0, m0, y0] = today();
  let off = 0;
  const p = store.defaultProfile();
  main.innerHTML = `<div class="page"><h1 class="sr-only">Huyền Cơ — Hôm nay</h1><div id="greet"></div><div id="hero"></div>
    <div class="row row--between" style="margin-top:8px">
      <button class="btn btn--ghost" data-k="-1">‹ Hôm qua</button>
      <button class="btn btn--ghost" data-k="0" hidden>Hôm nay</button>
      <button class="btn btn--ghost" data-k="1">Ngày mai ›</button></div>
    <section class="section"><h2 class="section__title">Xem bói</h2>${featuresGrid()}</section>
    <section class="section"><h2 class="section__title">Sắp tới</h2><ul class="upcoming" id="up" style="padding-left:20px"></ul></section>
    ${disclaimer()}</div>`;

  const g = main.querySelector('#greet');
  if (p) {
    const nc = namCaNhan(p.d, p.m, y0);
    const info = dayInfo(d0, m0, y0);
    // màu may mắn hôm nay: hành sinh cho bản mệnh hoặc hành của can ngày nếu hợp
    const menh = napAmNam(p.lunar.year).hanh;
    const hanhNgay = CAN_HANH[info.can];
    const hop = hanhNgay === menh || hanhNgay === sinhRa(menh) ? hanhNgay : sinhRa(menh);
    const mau = HANH_INFO[hop].mau.slice(0, 2).map((m, i) => `<span class="swatch"><i style="background:${HANH_INFO[hop].mauHex[i] || HANH_INFO[hop].mauHex[0]}"></i>${m}</span>`).join(' ');
    const ten = (p.ten || '').trim().split(/\s+/).pop() || 'bạn';
    g.innerHTML = `<div class="greet"><h2 style="font-size:var(--fs-20)">Chào ${esc(ten)} 🌙</h2>
      <p class="muted">Năm cá nhân ${y0}: <b style="color:var(--gold)">${nc}</b> · Mệnh ${hanhByName(HANH[menh])}</p>
      <div class="row"><span class="muted small">Màu may mắn hôm nay (hành ${HANH[hop]}):</span> ${mau}</div></div>`;
  } else {
    g.innerHTML = `<div class="card empty" style="margin-bottom:16px"><div class="empty__icon" aria-hidden="true">✨</div>
      <p>Thêm ngày sinh để xem năm cá nhân và màu may mắn hôm nay.</p>
      <a class="btn btn--primary" href="#/ho-so?them=1">Thêm hồ sơ</a></div>`;
  }

  function show() {
    const [d, m, y] = addDays(d0, m0, y0, off);
    const info = dayInfo(d, m, y);
    main.querySelector('#hero').innerHTML = (off ? `<p class="muted small" style="text-align:center">Đang xem ${fmtDate(d, m, y)}</p>` : '') + heroCard(info, { home: true }) + tuoiNote(info, p);
    main.querySelector('[data-k="0"]').hidden = off === 0;
  }
  main.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = +b.dataset.k; off = k === 0 ? 0 : off + k; show(); });
  show();
  main.querySelector('#up').innerHTML = upcomingHolidays(d0, m0, y0, 3)
    .map(x => `<li><a href="#/ngay/${isoDate(x.d, x.m, x.y)}">◆ ${fmtDate(x.d, x.m, x.y).slice(0, 5)} ${esc(x.l)}</a></li>`).join('');
  return 'Hôm nay';
}
