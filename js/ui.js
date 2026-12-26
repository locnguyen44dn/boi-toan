// Tiện ích giao diện dùng chung: escape, nhãn, thang điểm, sheet, toast, form người dùng chung.
import { CAN, CHI, GIO_KHOANG, canChiName, yearCan, yearChi, hourToChi, lunarToSolar, solarToLunar, leapMonthOf, pad } from './engine/lunar.js';
import { MUC_TEN, mucDiem } from './engine/calendar.js';
import { HANH_KEY, napAmNam } from './engine/nguhanh.js';
import { canNoiSinh, doLech, tzNamAm, duongSangAm, amSangDuong, sinhChuan, MIEN } from './engine/muigio.js';
import * as store from './store.js';

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const $ = (sel, el = document) => el.querySelector(sel);
export const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
export const num = v => String(v).replace('.', ',');

export const tag = (muc, text) => `<span class="tag tag--${muc}">${esc(text ?? MUC_TEN[muc])}</span>`;
export const tagPlain = text => `<span class="tag tag--plain">${esc(text)}</span>`;
export const hanh = (i, text) => `<span class="hanh hanh--${HANH_KEY[i]}">${esc(text)}</span>`;
export const hanhByName = (ten, text = ten) => hanh(['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'].indexOf(ten), text);
export function meter(diem) {
  const muc = mucDiem(diem);
  const on = Math.round(diem);
  const segs = Array.from({ length: 10 }, (_, i) => `<span class="meter__seg${i < on ? ' is-on' : ''}"></span>`).join('');
  return `<div class="meter meter--${muc}" role="img" aria-label="Điểm ${num(diem)} trên 10, ${MUC_TEN[muc]}"><div class="meter__bar" aria-hidden="true">${segs}</div><span class="meter__value" aria-hidden="true">${num(diem)}/10</span>${tag(muc)}</div>`;
}
export const disclaimer = (extra = '') => `<p class="disclaimer">${extra ? esc(extra) + ' ' : ''}Thông tin mang tính tham khảo – giải trí.</p>`;
export const details = (summary, body, open = false) => `<details${open ? ' open' : ''}><summary>${esc(summary)}</summary><div class="details__body">${body}</div></details>`;
export const fmtDate = (d, m, y) => `${pad(d)}/${pad(m)}/${y}`;
export const isoDate = (d, m, y) => `${y}-${pad(m)}-${pad(d)}`;
export const lunarText = l => `${l.day}/${l.month}${l.leap ? ' nhuận' : ''}`;
export const gioText = p => {
  if (p.h == null) return 'Không rõ giờ';
  const s = sinhChuan(p);
  if (!s.lech) return gioTextGoc(p);
  return p.gioKieu === 'phut' ? `${pad(p.h)}:${pad(p.mi || 0)} đồng hồ cũ → giờ ${CHI[hourToChi(s.h)]}` : `Giờ ${CHI[hourToChi(p.h)]} theo đồng hồ cũ (lệch ${s.lech}′)`;
};
const gioTextGoc = p => p.gioKieu === 'phut'
  ? `${pad(p.h)}:${pad(p.mi || 0)} (giờ ${CHI[hourToChi(p.h)]})` : `Giờ ${CHI[hourToChi(p.h)]} (${GIO_KHOANG[hourToChi(p.h)]})`;
export function personLines(p) {
  return {
    l1: `${p.ten || 'Chưa đặt tên'} · ${p.nam ? 'Nam' : 'Nữ'}`,
    l2: `${fmtDate(p.d, p.m, p.y)} dương · ${lunarText(p.lunar)} ${canChiName(yearCan(p.lunar.year), yearChi(p.lunar.year))} âm`,
    l3: gioText(p) + (p.noiSinh ? ' · sinh ' + MIEN[p.noiSinh] : ''),
  };
}
// Ghi chú quy đổi giờ lịch sử (từ sinhChuan)
export const ghiChuGio = (s, { am = false } = {}) => (am && s.amTruoc1945 ? `<div class="note note--info">📜 Ngày âm trước năm 1945 tính theo lịch Trung Hoa (múi +8); lịch triều Nguyễn có thể lệch 1 ngày ở đầu tháng.</div>` : '') + (s.ghiChu ? `<div class="note note--info">🕰️ ${esc(s.ghiChu)} Kết quả dưới đây đã tính theo giờ quy đổi.</div>` : '')
  + (s.thieuNoiSinh ? `<div class="note">Bạn sinh trong giai đoạn 1954–1975, khi miền Nam dùng giờ khác (nhanh hơn 1 giờ từ 1960) và âm lịch khác (từ 1968). Hãy bấm “Sửa” và chọn <b>nơi sinh</b> để quy đổi chính xác; hiện đang tính theo giờ miền Bắc.</div>` : '');
export const initial = p => (p.ten || '?').trim().split(/\s+/).pop()[0]?.toUpperCase() || '?';
export const hanhColorVar = p => `var(--${HANH_KEY[napAmNam(p.lunar.year).hanh]})`;

// ---- Toast ----
let toastTimer;
export function toast(msg, action) {
  const host = $('#toastHost');
  clearTimeout(toastTimer);
  host.innerHTML = `<div class="toast"><span>${esc(msg)}</span>${action ? `<button type="button">${esc(action.label)}</button>` : ''}</div>`;
  if (action) $('button', host).onclick = () => { action.fn(); host.innerHTML = ''; };
  toastTimer = setTimeout(() => { host.innerHTML = ''; }, action ? 5000 : 3000);
}

// ---- Sheet ----
let sheetOpener = null, sheetOnClose = null;
export function openSheet(title, bodyHtml, { onClose, onMount, short = false } = {}) {
  const sh = $('#sheet');
  sh.classList.toggle('sheet--short', short);
  sheetOpener = document.activeElement;
  sheetOnClose = onClose || null;
  $('#sheetTitle').textContent = title;
  $('#sheetBody').innerHTML = bodyHtml;
  sh.classList.add('is-open');
  document.body.classList.add('is-locked');
  $('.sheet__panel', sh).scrollTop = 0;
  onMount && onMount($('#sheetBody'));
  setTimeout(() => $('#sheetTitle').focus(), 30);
}
export function setSheet(title, bodyHtml) {
  $('#sheetTitle').textContent = title; $('#sheetBody').innerHTML = bodyHtml;
  $('#sheet .sheet__panel').scrollTop = 0; $('#sheetTitle').focus();
}
export function closeSheet() {
  const sh = $('#sheet');
  if (!sh.classList.contains('is-open')) return;
  sh.classList.remove('is-open');
  document.body.classList.remove('is-locked');
  $('#sheetBody').innerHTML = '';
  const cb = sheetOnClose; sheetOnClose = null; cb && cb();
  if (sheetOpener && document.contains(sheetOpener)) sheetOpener.focus();
}
export const sheetIsOpen = () => $('#sheet').classList.contains('is-open');
export function initSheet() {
  const sh = $('#sheet');
  sh.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeSheet(); });
  document.addEventListener('keydown', e => {
    if (!sheetIsOpen()) return;
    if (e.key === 'Escape') closeSheet();
    if (e.key === 'Tab') { // bẫy focus
      const f = $$('button, a[href], input, select, textarea, summary, [tabindex]:not([tabindex="-1"])', $('.sheet__panel', sh)).filter(x => !x.disabled && x.offsetParent);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
    }
  });
  // vuốt xuống để đóng
  const panel = $('.sheet__panel', sh); let y0 = null;
  panel.addEventListener('touchstart', e => { y0 = panel.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
  panel.addEventListener('touchend', e => { if (y0 != null && e.changedTouches[0].clientY - y0 > 80) closeSheet(); y0 = null; });
}

// ---- Form người dùng chung ----
const YEAR_MIN = 1900, YEAR_MAX = 2100;
function yearOptions(sel) {
  let o = '';
  for (let y = YEAR_MIN; y <= YEAR_MAX; y++) o += `<option value="${y}"${y === sel ? ' selected' : ''} label="${y}">${y} · ${CAN[yearCan(y)]} ${CHI[yearChi(y)]}</option>`;
  return o;
}
const rangeOptions = (a, b, sel, label = x => x) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
  .map(v => `<option value="${v}"${v === sel ? ' selected' : ''}>${label(v)}</option>`).join('');
const daysInMonth = (m, y) => new Date(y, m, 0).getDate();

let uid = 0;
/**
 * pform(host, opts) — form người dùng chung.
 * opts: { need: {ten, gio, gioiTinh}, requireTen, label, compact, onResult(person|null), excludeId, autoSelect }
 */
export function pform(host, opts) {
  const o = { need: { ten: true, gio: true, gioiTinh: true }, label: 'Xem cho', autoSelect: true, ...opts };
  o.need = { ten: true, gio: true, gioiTinh: true, ...opts.need };
  const id = 'pf' + (++uid);
  let profiles = store.listProfiles();
  let temp = null;                 // người chưa lưu
  let sel = null;                  // id hồ sơ / 'temp' / 'new'
  let editing = null;              // hồ sơ đang sửa
  const def = store.defaultProfile();
  if (o.initialId && profiles.find(p => p.id === o.initialId)) sel = o.initialId;
  else if (o.pickOther && profiles.length > 1) sel = (profiles.find(p => p.id !== def?.id) || profiles[0]).id;
  else if (o.autoSelect && def && def.id !== o.excludeId) sel = def.id;
  else sel = profiles.length ? null : 'new';
  if (o.mode === 'new') sel = 'new';
  if (o.mode === 'edit' && sel && sel !== 'new') editing = profiles.find(p => p.id === sel) || null;

  const current = () => sel === 'temp' ? temp : profiles.find(p => p.id === sel) || null;

  function render() {
    profiles = store.listProfiles();
    const chips = profiles.map(p => `<button type="button" class="chip${sel === p.id ? ' is-selected' : ''}" data-pid="${esc(p.id)}" aria-pressed="${sel === p.id}">${esc(p.ten || 'Không tên')}</button>`).join('')
      + (temp ? `<button type="button" class="chip${sel === 'temp' ? ' is-selected' : ''}" data-pid="temp" aria-pressed="${sel === 'temp'}">${esc(temp.ten || 'Người vừa nhập')} (chưa lưu)</button>` : '')
      + `<button type="button" class="chip" data-pid="new" aria-pressed="${sel === 'new'}">＋ Người mới</button>`;
    const cur = current();
    let body = '';
    if (sel === 'new' || editing) body = formB(editing);
    else if (cur) {
      const L = personLines(cur);
      body = `<div class="pform__summary"><div><b>${esc(L.l1)}</b><span class="muted small">${esc(L.l2)} · ${esc(L.l3)}</span></div>
        <button type="button" class="btn btn--ghost" data-act="edit">Sửa ›</button></div>`;
    } else body = `<p class="muted small">Chọn một người ở trên hoặc thêm người mới.</p>`;
    host.innerHTML = `<div class="pform${o.compact ? ' pform--compact' : ''}${o.card === false ? '' : ' card'}">
      <div class="eyebrow">${esc(o.label)}</div>
      ${o.chips === false ? '' : `<div class="chips pform__profiles" role="group" aria-label="${esc(o.label)}">${profiles.length || temp ? chips : ''}</div>`}
      ${body}</div>`;
    bind();
  }

  function formB(p) {
    const loai = p ? p.loai : 'duong';
    const src = p ? (loai === 'am' ? { d: p.lunar.day, m: p.lunar.month, y: p.lunar.year, leap: p.lunar.leap } : { d: p.d, m: p.m, y: p.y }) : { d: 1, m: 1, y: 1990 };
    const gk = p ? p.gioKieu : 'canh';
    const hc = p && p.h != null ? hourToChi(p.h) : -1;
    const hoursHtml = CHI.map((c, i) => `<label class="hours__opt"><input type="radio" name="${id}-chi" value="${i}"${i === hc ? ' checked' : ''}><span>${c}<small>${GIO_KHOANG[i]}</small></span></label>`).join('');
    const nameReq = o.requireTen ? ' <span class="muted small">(bắt buộc)</span>' : ' <span class="muted small">(cần cho Thần số học)</span>';
    return `<form class="pform__form" novalidate>
      ${o.need.ten ? `<div class="field" data-f="ten"><label class="field__label" for="${id}-ten">Họ và tên${nameReq}</label>
        <input class="field__input" id="${id}-ten" name="ten" autocomplete="name" value="${esc(p ? p.ten : '')}" aria-describedby="${id}-ten-e">
        <div class="field__error" id="${id}-ten-e">✕ Hãy nhập họ tên để tính các chỉ số Linh hồn, Nhân cách, Sứ mệnh.</div></div>` : ''}
      ${o.need.gioiTinh ? `<div class="field"><span class="field__label" id="${id}-gt">Giới tính</span>
        <div class="seg" role="radiogroup" aria-labelledby="${id}-gt">
          <label class="seg__opt"><input type="radio" name="nam" value="1"${!p || p.nam ? ' checked' : ''}><span>Nam</span></label>
          <label class="seg__opt"><input type="radio" name="nam" value="0"${p && !p.nam ? ' checked' : ''}><span>Nữ</span></label>
        </div></div>` : ''}
      <div class="field" data-f="date"><div class="row row--between"><span class="field__label" id="${id}-ns">Ngày sinh</span>
        <div class="seg" role="radiogroup" aria-label="Loại lịch">
          <label class="seg__opt"><input type="radio" name="loai" value="duong"${loai === 'duong' ? ' checked' : ''}><span>Dương</span></label>
          <label class="seg__opt"><input type="radio" name="loai" value="am"${loai === 'am' ? ' checked' : ''}><span>Âm</span></label>
        </div></div>
        <div class="date3" role="group" aria-labelledby="${id}-ns" style="margin-top:8px">
          <select name="d" aria-label="Ngày" aria-describedby="${id}-date-e">${rangeOptions(1, 31, src.d)}</select>
          <select name="m" aria-label="Tháng">${rangeOptions(1, 12, src.m, v => 'Th ' + v)}</select>
          <select name="y" aria-label="Năm">${yearOptions(src.y)}</select>
        </div>
        <input class="field__input" name="typed" inputmode="numeric" autocomplete="bday" placeholder="dd/mm/yyyy" maxlength="10" aria-label="Gõ ngày sinh dạng ngày/tháng/năm" hidden style="margin-top:8px">
        <label class="check" data-leap hidden><input type="checkbox" name="leap"${src.leap ? ' checked' : ''}> Tháng nhuận</label>
        <div class="row row--between"><div class="convert-line" aria-live="polite"></div><button type="button" class="link-btn" data-act="typed">Gõ ngày</button></div>
        <div class="field__error" id="${id}-date-e"></div></div>
      <div class="field" data-f="noisinh" hidden><span class="field__label" id="${id}-nsi">Nơi sinh</span>
        <div class="seg" role="radiogroup" aria-labelledby="${id}-nsi" aria-describedby="${id}-nsi-h">
          <label class="seg__opt"><input type="radio" name="noiSinh" value="bac"${p?.noiSinh === 'bac' ? ' checked' : ''}><span>Miền Bắc</span></label>
          <label class="seg__opt"><input type="radio" name="noiSinh" value="nam"${p?.noiSinh === 'nam' ? ' checked' : ''}><span>Miền Nam</span></label>
        </div>
        <p class="muted small" id="${id}-nsi-h" style="margin-top:6px">Giai đoạn 1954–1975 hai miền (ranh giới vĩ tuyến 17) dùng giờ và âm lịch khác nhau — cần để quy đổi giờ sinh đúng.</p>
        <div class="field__error">✕ Hãy chọn nơi sinh.</div></div>
      ${o.need.gio ? `<div class="field"><span class="field__label" id="${id}-gs">Giờ sinh</span>
        <div class="seg" role="radiogroup" aria-labelledby="${id}-gs">
          <label class="seg__opt"><input type="radio" name="gk" value="canh"${gk === 'canh' ? ' checked' : ''}><span>Canh giờ</span></label>
          <label class="seg__opt"><input type="radio" name="gk" value="phut"${gk === 'phut' ? ' checked' : ''}><span>Giờ phút</span></label>
          <label class="seg__opt"><input type="radio" name="gk" value="khong"${gk === 'khong' ? ' checked' : ''}><span>Không rõ</span></label>
        </div>
        <div class="hours" data-g="canh" role="radiogroup" aria-label="Chọn canh giờ" style="margin-top:8px">${hoursHtml}</div>
        <div data-g="phut" style="margin-top:8px"><input class="field__input" type="time" name="time" aria-label="Giờ phút sinh" value="${p && p.gioKieu === 'phut' ? pad(p.h) + ':' + pad(p.mi) : ''}"><div class="convert-line" data-timechi></div></div>
        <div class="note" data-g="khong">Một số kết quả (Tử vi, trụ giờ Bát tự) sẽ kém chính xác khi không rõ giờ sinh.</div>
        <div data-quydoi hidden style="margin-top:8px"><div class="convert-line" data-qdline></div>
          <label class="check"><input type="checkbox" name="daQuyDoi"${p?.daQuyDoi ? ' checked' : ''}> Giờ này đã được quy đổi sẵn về giờ hiện nay</label></div>
        <div class="field__error" data-gio-e>✕ Hãy chọn giờ sinh, hoặc chọn “Không rõ”.</div></div>` : ''}
      <div class="field"><label class="check"><input type="checkbox" name="save"${p || !profiles.length || true ? ' checked' : ''}> Lưu vào hồ sơ</label>
        <label class="check"><input type="checkbox" name="def"${!profiles.length || (p && store.defaultProfile()?.id === p.id) ? ' checked' : ''}> Đặt làm mặc định</label></div>
      <div class="row">${editing || o.mode ? '<button type="button" class="btn btn--ghost" data-act="cancel">Huỷ</button>' : ''}
      <button type="submit" class="btn btn--primary">${esc(o.submitLabel || 'Xem kết quả')}</button></div>
    </form>`;
  }

  function bind() {
    $$('[data-pid]', host).forEach(b => b.onclick = () => {
      const v = b.dataset.pid; editing = null;
      sel = v; render();
      if (v !== 'new') o.onResult(current());
      else { o.onResult(null); $('input,select', $('.pform__form', host))?.focus(); }
    });
    const ed = $('[data-act=edit]', host);
    if (ed) ed.onclick = () => { editing = current(); render(); };
    const cancel = $('[data-act=cancel]', host);
    if (cancel) cancel.onclick = () => { if (o.mode) { closeSheet(); return; } editing = null; render(); };
    const f = $('.pform__form', host);
    if (!f) return;
    const upd = () => update(f);
    f.addEventListener('change', upd);
    f.addEventListener('input', e => { if (e.target.name === 'typed') typed(f, e.target); });
    $('[data-act=typed]', f).onclick = () => {
      const t = f.typed, show = t.hidden;
      t.hidden = !show; $('.date3', f).hidden = show;
      $('[data-act=typed]', f).textContent = show ? 'Chọn từ danh sách' : 'Gõ ngày';
      if (show) { t.value = `${pad(+f.d.value)}/${pad(+f.m.value)}/${f.y.value}`; t.focus(); }
    };
    f.onsubmit = e => { e.preventDefault(); submit(f); };
    upd();
  }

  function typed(f, t) {
    let v = t.value.replace(/\D/g, '').slice(0, 8);
    if (v.length > 4) v = v.slice(0, 2) + '/' + v.slice(2, 4) + '/' + v.slice(4);
    else if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2);
    t.value = v;
    const mt = v.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (mt) { f.d.value = +mt[1]; f.m.value = +mt[2]; if (+mt[3] >= YEAR_MIN && +mt[3] <= YEAR_MAX) f.y.value = +mt[3]; update(f); }
  }

  function readDate(f) {
    const loai = f.loai.value, d = +f.d.value, m = +f.m.value, y = +f.y.value;
    const leap = loai === 'am' && f.leap.checked && !$('[data-leap]', f).hidden;
    return { loai, d, m, y, leap };
  }
  const mienOf = f => f.noiSinh?.value || null;
  function checkDate(f) {
    const { loai, d, m, y, leap } = readDate(f);
    const mien = mienOf(f), tzA = tzNamAm(y, mien);
    if (loai === 'duong') {
      if (d > daysInMonth(m, y)) return { err: `Tháng ${m}/${y} chỉ có ${daysInMonth(m, y)} ngày.` };
      return { solar: [d, m, y] };
    }
    const r1 = lunarToSolar(1, m, y, leap, tzA);
    if (!r1) return { err: `Năm ${y} không có tháng ${m} nhuận.` };
    const len = solarToLunar(...r1, tzA).monthLen;
    if (d > len) return { err: `Tháng ${m}${leap ? ' nhuận' : ''} âm năm ${y} chỉ có ${len} ngày.` };
    return { solar: amSangDuong(d, m, y, leap, mien) };
  }
  function update(f) {
    const { loai, m, y } = readDate(f);
    // ngày âm tối đa 30
    const dSel = f.d; const maxD = loai === 'am' ? 30 : 31;
    if (dSel.options.length !== maxD) { const cur = Math.min(+dSel.value, maxD); dSel.innerHTML = rangeOptions(1, maxD, cur); }
    const lp = $('[data-leap]', f);
    lp.hidden = !(loai === 'am' && leapMonthOf(y, tzNamAm(y, mienOf(f))) === m);
    const r = checkDate(f);
    const fd = $('[data-f=date]', f);
    const line = $('.convert-line', fd);
    const now = new Date();
    if (r.err) { fd.classList.add('is-invalid'); $('.field__error', fd).textContent = '✕ ' + r.err; line.textContent = ''; dSel.setAttribute('aria-invalid', 'true'); }
    else {
      const [sd, sm, sy] = r.solar;
      const future = new Date(sy, sm - 1, sd) > now;
      fd.classList.toggle('is-invalid', future); dSel.toggleAttribute('aria-invalid', future);
      $('.field__error', fd).textContent = future ? '✕ Ngày sinh không được sau hôm nay.' : '';
      const lu = duongSangAm(sd, sm, sy, mienOf(f));
      line.textContent = loai === 'duong'
        ? `≈ Âm lịch: ${lunarText(lu)}/${canChiName(yearCan(lu.year), yearChi(lu.year))}`
        : `≈ Dương lịch: ${fmtDate(sd, sm, sy)}`;
    }
    const nsF = $('[data-f=noisinh]', f);
    const solar = r.err ? null : r.solar;
    nsF.hidden = !(solar && canNoiSinh(...solar));
    if (nsF.hidden) nsF.classList.remove('is-invalid');
    if (o.need.gio) {
      const gk = f.gk.value;
      $$('[data-g]', f).forEach(x => { x.hidden = x.dataset.g !== gk; });
      const qd = $('[data-quydoi]', f);
      let gioTam = null;
      if (gk === 'phut' && f.time.value) { const [h, mi] = f.time.value.split(':').map(Number); gioTam = { h, mi }; }
      if (gk === 'canh') { const c = f.querySelector(`input[name="${id}-chi"]:checked`); if (c) gioTam = { h: +c.value * 2, mi: 0 }; }
      const lechNgay = !!solar && gk !== 'khong' && doLech(...solar, gioTam ? gioTam.h : 12, gioTam ? gioTam.mi : 0, mienOf(f)) !== 7;
      qd.hidden = !lechNgay;
      if (lechNgay) {
        const s = gioTam && sinhChuan({ d: solar[0], m: solar[1], y: solar[2], ...gioTam, noiSinh: mienOf(f), gioKieu: gk });
        $('[data-qdline]', f).textContent = f.daQuyDoi.checked ? 'Sẽ dùng nguyên giờ đã nhập, không quy đổi.'
          : s?.ghiChu ? (gk === 'canh' ? `→ ${s.ghiChu}` : `→ Giờ ${CHI[hourToChi(s.h)]} sau quy đổi. ${s.ghiChu}`) : 'Giờ đồng hồ thời điểm này khác giờ hiện nay — sẽ tự quy đổi.';
      }
      if (gk === 'phut' && f.time.value) {
        const h = +f.time.value.split(':')[0];
        $('[data-timechi]', f).textContent = `→ giờ ${CHI[hourToChi(h)]} (${GIO_KHOANG[hourToChi(h)]})`;
      }
    }
  }
  function submit(f) {
    update(f);
    let bad = null;
    const tenF = $('[data-f=ten]', f);
    if (tenF) {
      const miss = !!o.requireTen && !f.ten.value.trim();
      tenF.classList.toggle('is-invalid', miss); f.ten.toggleAttribute('aria-invalid', miss);
      if (miss) bad = f.ten;
    }
    const fd = $('[data-f=date]', f);
    if (fd.classList.contains('is-invalid') && !bad) bad = f.d;
    const nsF = $('[data-f=noisinh]', f);
    const nsMiss = !nsF.hidden && !f.noiSinh.value;
    nsF.classList.toggle('is-invalid', nsMiss);
    if (nsMiss && !bad) bad = f.noiSinh[0];
    let gio = null, gioKieu = 'khong';
    if (o.need.gio) {
      gioKieu = f.gk.value;
      const ge = $('[data-gio-e]', f).parentElement;
      let miss = false;
      if (gioKieu === 'canh') { const c = f.querySelector(`input[name="${id}-chi"]:checked`); if (c) gio = { h: +c.value * 2, mi: 0 }; else miss = true; }
      else if (gioKieu === 'phut') { if (f.time.value) { const [h, mi] = f.time.value.split(':').map(Number); gio = { h, mi }; } else miss = true; }
      ge.classList.toggle('is-invalid', miss);
      if (miss && !bad) bad = $('input', $(`[data-g=${gioKieu}]`, f)) || f.gk[0];
    } else if (editing) { gio = editing.h != null ? { h: editing.h, mi: editing.mi } : null; gioKieu = editing.gioKieu; }
    if (bad) { bad.scrollIntoView({ block: 'center', behavior: 'smooth' }); bad.focus({ preventScroll: true }); return; }
    const { loai, d, m, y, leap } = readDate(f);
    const p = store.makePerson({
      id: editing?.id, ten: f.ten ? f.ten.value : (editing?.ten || ''), nam: f.nam ? f.nam.value === '1' : (editing?.nam ?? true),
      loai, d, m, y, leap, gio, gioKieu,
      noiSinh: $('[data-f=noisinh]', f).hidden ? null : (f.noiSinh.value || null),
      daQuyDoi: o.need.gio ? !!(f.daQuyDoi.checked && !$('[data-quydoi]', f).hidden) : !!editing?.daQuyDoi,
    });
    if (!p) return;
    if (f.save.checked) { store.saveProfile(p, f.def.checked); sel = p.id; temp = null; toast('Đã lưu vào hồ sơ'); }
    else { temp = p; sel = 'temp'; }
    editing = null;
    render();
    o.onResult(p, { submitted: true });
  }

  render();
  const cur = current();
  if (cur && !o.mode) queueMicrotask(() => o.onResult(cur));
  return { refresh: render, current };
}

// Cuộn tới kết quả và focus tiêu đề
export function focusResult(el) {
  const h = el.querySelector('h2');
  if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}
