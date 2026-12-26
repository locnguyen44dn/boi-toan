import { $, $$, esc, tag, meter, disclaimer, openSheet, setSheet, isoDate, fmtDate, lunarText } from '../ui.js';
import * as store from '../store.js';
import { dayInfo, today, THU_DAY, lichCuHtml, bindLichMien } from './common.js';
import { CAN, CHI, jdFromDate, jdToDate, solarToLunar, lunarToSolar, yearCan, yearChi, canChiName, leapMonthOf } from '../engine/lunar.js';
import { VIEC, timNgayTot, MUC_TEN, getLichMien } from '../engine/calendar.js';
import { amSangDuong, tzNamAm } from '../engine/muigio.js';

const MONTH_CACHE = new Map();
function monthInfos(m, y) {
  const k = `${y}-${m}-${getLichMien()}`;
  if (!MONTH_CACHE.has(k)) {
    const n = new Date(y, m, 0).getDate();
    MONTH_CACHE.set(k, Array.from({ length: n }, (_, i) => dayInfo(i + 1, m, y)));
  }
  return MONTH_CACHE.get(k);
}

export function render(main, r) {
  const [td, tm, ty] = today();
  let m = tm, y = ty, mode = store.pref.get('hc.calmode') || 'duong';
  const q = r.query;
  if (q.get('m') && q.get('y')) { m = Math.min(12, Math.max(1, +q.get('m'))); y = Math.min(2100, Math.max(1900, +q.get('y'))); }

  main.innerHTML = `<div class="page page--wide"><h1 class="sr-only">Lịch vạn sự</h1>
    <div class="cal-layout"><div>
    <section class="cal" id="cal" aria-label="Lịch tháng"></section>
    <section class="section" id="holidays"></section></div>
    <aside class="cal-side card" id="side" hidden></aside></div>
    <div class="cal-actions"><button class="btn btn--secondary" id="btnDoi">⇄ Đổi ngày âm – dương</button></div>
    <div class="sticky-cta"><button class="btn btn--primary btn--block" id="btnTim">🔍 Tìm ngày tốt</button></div>
    ${disclaimer()}</div>`;

  const cal = $('#cal', main);
  const wide = matchMedia('(min-width: 1024px)');

  function draw(focusDay) {
    const infos = monthInfos(m, y);
    const first = new Date(y, m - 1, 1).getDay();      // 0 = CN
    const lead = (first + 6) % 7;                        // tuần bắt đầu T2
    const prevN = new Date(y, m - 1, 0).getDate();
    const l1 = infos[0].lunar, l2 = infos[infos.length - 1].lunar;
    const amLabel = l1.month === l2.month ? `Tháng ${l1.month} âm` : `Th.${l1.month}${l1.leap ? 'N' : ''} – Th.${l2.month}${l2.leap ? 'N' : ''}`;
    let cells = '';
    for (let i = 0; i < lead; i++) cells += `<div class="cal__day is-out" aria-hidden="true"><span class="cal__solar">${prevN - lead + i + 1}</span></div>`;
    infos.forEach((info, i) => {
      const d = i + 1, lu = info.lunar;
      const wd = (lead + i) % 7;
      const cls = ['cal__day'];
      if (wd === 6) cls.push('is-sun');
      if (info.le.length) cls.push('is-holiday');
      if (lu.day === 1) cls.push('is-lunar1');
      if (d === td && m === tm && y === ty) cls.push('is-today');
      const lunarLbl = lu.day === 1 ? `${lu.day}/${lu.month}${lu.leap ? 'N' : ''}` : lu.day;
      const dot = info.muc === 'tot' ? '<span class="cal__dot cal__dot--tot"></span>' : info.muc === 'xau' ? '<span class="cal__dot cal__dot--xau"></span>' : '';
      const aria = `${THU_DAY[new Date(y, m - 1, d).getDay()]}, ${d} tháng ${m} năm ${y}, âm lịch ${lu.day} tháng ${lu.month}${lu.leap ? ' nhuận' : ''} năm ${canChiName(yearCan(lu.year), yearChi(lu.year))}, ngày ${info.than.hoangDao ? 'Hoàng đạo' : 'Hắc đạo'}, ${MUC_TEN[info.muc]}${info.le.length ? ', ' + info.le.join(', ') : ''}`;
      cells += `<button type="button" class="${cls.join(' ')}" data-d="${d}" aria-label="${esc(aria)}" tabindex="${d === (focusDay || 1) ? 0 : -1}"><span class="cal__solar">${d}</span><span class="cal__lunar">${lunarLbl}</span>${dot}</button>`;
    });
    const total = lead + infos.length, trail = (7 - total % 7) % 7;
    for (let i = 1; i <= trail; i++) cells += `<div class="cal__day is-out" aria-hidden="true"><span class="cal__solar">${i}</span></div>`;
    cal.className = 'cal' + (mode === 'am' ? ' cal--am' : '');
    cal.innerHTML = `<div class="cal__head">
        <button class="btn btn--icon" data-mv="-1" aria-label="Tháng trước"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
        <div class="cal__month" aria-live="polite">${mode === 'am' ? `<b>${amLabel} ${canChiName(yearCan(l2.year), yearChi(l2.year))}</b><small>Tháng ${m}/${y} dương lịch</small>` : `<b>Tháng ${m} / ${y}</b><small>${amLabel} · ${canChiName(yearCan(l2.year), yearChi(l2.year))}</small>`}</div>
        <button class="btn btn--icon" data-mv="1" aria-label="Tháng sau"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>
      <div class="cal__tools"><div class="seg" role="radiogroup" aria-label="Hiển thị số chính">
        <label class="seg__opt"><input type="radio" name="cm" value="duong"${mode === 'duong' ? ' checked' : ''}><span>Dương</span></label>
        <label class="seg__opt"><input type="radio" name="cm" value="am"${mode === 'am' ? ' checked' : ''}><span>Âm</span></label></div>
        ${m !== tm || y !== ty ? '<button class="btn btn--ghost" data-today>Hôm nay</button>' : ''}</div>
      <div class="cal__dow" aria-hidden="true"><span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span></div>
      <div class="cal__grid" role="group" aria-label="Các ngày tháng ${m}/${y}">${cells}</div>
      <div class="cal__legend"><span><i class="d d--tot"></i>Ngày tốt</span><span><i class="d d--xau"></i>Ngày xấu</span><span><i class="d d--le"></i>Lễ, Tết</span><span><i class="d d--today"></i>Hôm nay</span></div>
      ${lichCuHtml(infos.some(i => i.lichMien) ? 'haimien' : infos.some(i => i.tz === 8) ? 'cu' : null)}`;
    bindLichMien(cal, () => { const sel = $('.cal__day.is-selected', cal)?.dataset.d; draw(); if (sel && wide.matches) pick(+sel, $(`.cal__day[data-d="${sel}"]`, cal)); });
    const hol = infos.flatMap((info, i) => info.le.map(l => `<li><a href="#/ngay/${isoDate(i + 1, m, y)}">◆ ${i + 1}/${m} — ${esc(l)}</a></li>`));
    $('#holidays', main).innerHTML = hol.length ? `<h2 class="section__title">Ngày lễ trong tháng</h2><ul class="link-list" style="padding-left:20px">${hol.join('')}</ul>` : '';
    $$('[data-mv]', cal).forEach(b => b.onclick = () => move(+b.dataset.mv));
    const tb = $('[data-today]', cal); if (tb) tb.onclick = () => { m = tm; y = ty; draw(td); };
    $$('input[name=cm]', cal).forEach(x => x.onchange = () => { mode = x.value; store.pref.set('hc.calmode', mode); draw(); });
    $$('.cal__day[data-d]', cal).forEach(b => {
      b.onclick = () => pick(+b.dataset.d, b);
      b.onkeydown = e => {
        const k = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
        if (!k) return;
        e.preventDefault();
        const nd = +b.dataset.d + k, n = infos.length;
        if (nd < 1) { move(-1, 'end'); return; }
        if (nd > n) { move(1, 'start'); return; }
        const t = $(`.cal__day[data-d="${nd}"]`, cal); b.tabIndex = -1; t.tabIndex = 0; t.focus();
      };
    });
    if (focusDay) $(`.cal__day[data-d="${focusDay}"]`, cal)?.focus();
  }
  function move(k, focusPos) {
    m += k; if (m < 1) { m = 12; y--; } if (m > 12) { m = 1; y++; }
    y = Math.min(2100, Math.max(1900, y));
    draw(focusPos === 'end' ? new Date(y, m, 0).getDate() : focusPos === 'start' ? 1 : undefined);
  }
  function pick(d, btn) {
    if (!wide.matches) { location.hash = `#/ngay/${isoDate(d, m, y)}`; return; }
    $$('.cal__day.is-selected', cal).forEach(x => x.classList.remove('is-selected'));
    btn.classList.add('is-selected');
    const info = dayInfo(d, m, y), side = $('#side', main);
    side.hidden = false;
    side.innerHTML = `<div class="eyebrow">${THU_DAY[new Date(y, m - 1, d).getDay()]}</div><h2 class="card__title">${fmtDate(d, m, y)}</h2>
      <p>Âm lịch: <b>${lunarText(info.lunar)}</b> · ${esc(info.canChiNam)}</p><p class="muted">Ngày ${esc(info.canChiNgay)}</p>
      <div class="tags">${tag(info.than.hoangDao ? 'tot' : 'xau', (info.than.hoangDao ? 'Hoàng đạo · ' : 'Hắc đạo · ') + info.than.ten)}</div>
      <div style="margin:12px 0">${meter(info.diem)}</div>
      <p class="small">Giờ tốt: ${info.gioTot.map(g => g.ten).join(', ')}</p>
      <p class="small">Trực ${esc(info.truc.ten)} · Sao ${esc(info.tu.ten)}${info.ky.length ? ' · Phạm ' + info.ky.map(k => k.ten).join(', ') : ''}</p>
      <a class="btn btn--secondary btn--block" href="#/ngay/${isoDate(d, m, y)}">Xem chi tiết ›</a>`;
  }
  // vuốt ngang để đổi tháng
  let sx = null;
  cal.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  cal.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 60) move(dx < 0 ? 1 : -1); sx = null; });

  draw();
  if (wide.matches && m === tm && y === ty) pick(td, $(`.cal__day[data-d="${td}"]`, cal));
  $('#btnTim', main).onclick = () => timSheet();
  $('#btnDoi', main).onclick = () => doiSheet();
  if (q.get('tim')) setTimeout(timSheet, 50);
  return 'Lịch vạn sự';
}

// ---- Sheet Tìm ngày tốt ----
function timSheet(state = {}) {
  const p = store.defaultProfile();
  const s = { viec: 'cuoi-hoi', khoang: 30, tuoi: !!p, ...state };
  const viecChips = Object.entries(VIEC).map(([k, v]) => `<button type="button" class="chip${s.viec === k ? ' is-selected' : ''}" data-viec="${k}" aria-pressed="${s.viec === k}">${v.icon} ${v.ten}</button>`).join('');
  const kh = [[30, '30 ngày tới'], [90, '3 tháng tới'], [180, '6 tháng tới']].map(([n, t]) => `<button type="button" class="chip${s.khoang === n ? ' is-selected' : ''}" data-kh="${n}" aria-pressed="${s.khoang === n}">${t}</button>`).join('');
  const tuoi = p ? `<p class="field__label" style="margin-top:16px">Theo tuổi</p><div class="chips chips--wrap">
      <button type="button" class="chip${s.tuoi ? ' is-selected' : ''}" data-tuoi="1" aria-pressed="${s.tuoi}">${esc(p.ten || 'Tôi')} (${CHI[yearChi(p.lunar.year)]})</button>
      <button type="button" class="chip${!s.tuoi ? ' is-selected' : ''}" data-tuoi="0" aria-pressed="${!s.tuoi}">Không xét tuổi</button></div>` : '<p class="muted small" style="margin-top:12px">Thêm hồ sơ để loại các ngày xung tuổi.</p>';
  const html = `<p class="field__label">Bạn định làm gì?</p><div class="chips chips--wrap">${viecChips}</div>
    <p class="field__label" style="margin-top:16px">Trong khoảng</p><div class="chips chips--wrap">${kh}</div>${tuoi}
    <button class="btn btn--primary btn--block" style="margin-top:20px" data-go>Tìm ngày</button>`;
  const mount = body => {
    $$('[data-viec]', body).forEach(b => b.onclick = () => timSheetUpdate({ ...s, viec: b.dataset.viec }));
    $$('[data-kh]', body).forEach(b => b.onclick = () => timSheetUpdate({ ...s, khoang: +b.dataset.kh }));
    $$('[data-tuoi]', body).forEach(b => b.onclick = () => timSheetUpdate({ ...s, tuoi: b.dataset.tuoi === '1' }));
    $('[data-go]', body).onclick = () => ketQua(s);
  };
  if (state._update) { setSheet('Tìm ngày tốt', html); mount(document.getElementById('sheetBody')); }
  else openSheet('Tìm ngày tốt', html, { onMount: mount });
}
const timSheetUpdate = s => timSheet({ ...s, _update: true });

function ketQua(s) {
  const p = store.defaultProfile();
  const [d, m, y] = today();
  const from = jdFromDate(d, m, y);
  const all = timNgayTot(from, s.khoang, s.viec, s.tuoi && p ? yearChi(p.lunar.year) : null);
  let list = all.filter(x => x.muc === 'tot').slice(0, 10);
  let note = '';
  if (!list.length) { list = all.slice(0, 3); note = `<div class="note">Không có ngày Tốt trong khoảng này. Dưới đây là 3 ngày khá nhất — hoặc mở rộng khoảng thời gian.</div>`; }
  const [ed, em, ey] = jdToDate(from + s.khoang - 1);
  const v = VIEC[s.viec];
  const items = list.map((x, i) => {
    const info = x.info;
    return `<a class="card rank-item" href="#/ngay/${isoDate(info.d, info.m, info.y)}">
      <div class="card__head"><b><span class="rank-item__no">${i + 1}</span>${THU_DAY[new Date(info.y, info.m - 1, info.d).getDay()]} ${fmtDate(info.d, info.m, info.y)}</b></div>
      <p class="muted small" style="margin:4px 0">Âm lịch ${lunarText(info.lunar)} · Ngày ${esc(info.canChiNgay)}</p>
      ${meter(x.diem)}
      <p class="small" style="margin-top:8px">${esc(x.ly.join(' · '))}</p>
      <p class="small">Giờ tốt: ${info.gioTot.slice(0, 4).map(g => g.ten).join(', ')}… <span style="color:var(--gold)">Xem ngày ›</span></p></a>`;
  }).join('');
  setSheet('Kết quả tìm ngày', `<button class="btn btn--ghost" data-back>‹ Đổi điều kiện</button>
    <p><b>${list.length} ngày ${note ? 'khá nhất' : 'tốt'} cho ${v.icon} ${esc(v.ten)}</b><br><span class="muted small">${fmtDate(d, m, y)} – ${fmtDate(ed, em, ey)}${s.tuoi && p ? ' · theo tuổi ' + CHI[yearChi(p.lunar.year)] : ''}</span></p>
    ${note}${items}${disclaimer()}`);
  $('#sheetBody [data-back]').onclick = () => timSheetUpdate(s);
}

// ---- Sheet đổi ngày ----
function doiSheet() {
  const [d, m, y] = today();
  const opt = (a, b, sel) => Array.from({ length: b - a + 1 }, (_, i) => a + i).map(v => `<option${v === sel ? ' selected' : ''}>${v}</option>`).join('');
  openSheet('Đổi ngày âm – dương', `<div class="seg" role="radiogroup" aria-label="Chiều đổi">
      <label class="seg__opt"><input type="radio" name="dir" value="d2a" checked><span>Dương → Âm</span></label>
      <label class="seg__opt"><input type="radio" name="dir" value="a2d"><span>Âm → Dương</span></label></div>
    <div class="date3" style="margin-top:12px"><select name="dd" aria-label="Ngày">${opt(1, 31, d)}</select><select name="mm" aria-label="Tháng">${opt(1, 12, m)}</select><select name="yy" aria-label="Năm">${opt(1900, 2100, y)}</select></div>
    <label class="check" data-leap hidden><input type="checkbox" name="leap"> Tháng nhuận</label>
    <div class="card card--flat" style="margin-top:16px" aria-live="polite" id="doiOut"></div>`, {
    onMount: body => {
      const calc = () => {
        const dir = $('input[name=dir]:checked', body).value;
        const dd = +$('[name=dd]', body).value, mm = +$('[name=mm]', body).value, yy = +$('[name=yy]', body).value;
        const mien = getLichMien(), tzA = tzNamAm(yy, mien);
        const lp = $('[data-leap]', body); lp.hidden = !(dir === 'a2d' && leapMonthOf(yy, tzA) === mm);
        const leap = !lp.hidden && $('[name=leap]', body).checked;
        let s;
        if (dir === 'd2a') { if (dd > new Date(yy, mm, 0).getDate()) { out(`✕ Tháng ${mm}/${yy} chỉ có ${new Date(yy, mm, 0).getDate()} ngày.`); return; } s = [dd, mm, yy]; }
        else {
          const r1 = lunarToSolar(1, mm, yy, leap, tzA); const len = r1 ? solarToLunar(...r1, tzA).monthLen : 0;
          if (!r1 || dd > len) { out(`✕ Tháng ${mm}${leap ? ' nhuận' : ''} âm năm ${yy} chỉ có ${len} ngày.`); return; }
          s = amSangDuong(dd, mm, yy, leap, mien);
        }
        const info = dayInfo(...s);
        out(`<p class="eyebrow">${dir === 'd2a' ? 'Âm lịch' : 'Dương lịch'}</p>
          <p style="font:700 var(--fs-30)/1.2 var(--font-head);color:var(--gold);margin:4px 0">${dir === 'd2a' ? lunarText(info.lunar) + '/' + info.lunar.year : fmtDate(...s)}</p>
          <p>${THU_DAY[new Date(s[2], s[1] - 1, s[0]).getDay()]} · Ngày ${esc(info.canChiNgay)} · Tháng ${esc(info.canChiThang)} · Năm ${esc(info.canChiNam)}</p>
          <div class="tags">${tag(info.than.hoangDao ? 'tot' : 'xau', info.than.hoangDao ? 'Hoàng đạo' : 'Hắc đạo')}</div>
          ${info.tz === 8 ? `<p class="small muted">${info.lichMien ? 'Theo lịch miền Nam (múi giờ +8). Đổi miền ở trang Lịch khi xem tháng 1968–1975.' : 'Âm lịch trước 1968 tính theo múi giờ +8, đúng lịch thời đó.'}</p>` : info.lichMien ? '<p class="small muted">Theo lịch miền Bắc (múi giờ +7). Đổi miền ở trang Lịch khi xem tháng 1968–1975.</p>' : ''}
          <a class="btn btn--secondary btn--block" style="margin-top:12px" href="#/ngay/${isoDate(...s)}">Mở ngày này ›</a>`);
      };
      const out = h => { $('#doiOut', body).innerHTML = h; };
      body.addEventListener('change', calc); calc();
    },
  });
}
