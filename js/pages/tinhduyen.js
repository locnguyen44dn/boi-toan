import { $, esc, tag, disclaimer, details, pform, focusResult, num, personLines } from '../ui.js';
import { xemHop } from '../engine/tinhduyen.js';
import { mucDiem } from '../engine/calendar.js';

export function render(main) {
  main.innerHTML = `<div class="page"><h1 class="page__title">Tình duyên</h1>
    <div id="pfA"></div><div class="couple-heart" aria-hidden="true">💞</div><div id="pfB"></div>
    <div id="err"></div><div id="res" aria-live="polite"></div><p class="disclaimer" id="discl">Thông tin mang tính tham khảo.</p></div>`;
  let A = null, B = null;
  const opts = (label, set) => ({ need: { ten: true, gio: false, gioiTinh: true }, compact: true, label,
    onResult: (p, ev) => { set(p); show(); if (ev?.submitted && A && B) focusResult($('#res', main)); } });
  pform($('#pfA', main), opts('Người thứ nhất', p => { A = p; }));
  pform($('#pfB', main), { ...opts('Người thứ hai', p => { B = p; }), autoSelect: false });

  function show() {
    const res = $('#res', main), err = $('#err', main);
    err.innerHTML = ''; res.innerHTML = '';
    if (!A || !B) { res.innerHTML = `<p class="muted" style="text-align:center">Chọn hoặc nhập người thứ hai để xem độ hợp.</p>`; return; }
    if (A.id && A.id === B.id) { err.innerHTML = `<div class="note">✕ Hãy chọn hai người khác nhau.</div>`; return; }
    const r = xemHop({ ...A, year: A.lunar.year }, { ...B, year: B.lunar.year });
    const muc = mucDiem(r.tong);
    const C = 2 * Math.PI * 70;
    const ring = `<svg class="ring ring--${muc}" viewBox="0 0 160 160" role="img" aria-label="Điểm hợp ${num(r.tong)} trên 10">
      <circle class="ring__track" cx="80" cy="80" r="70"/><circle class="ring__fill" cx="80" cy="80" r="70" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - r.tong / 10)}"/>
      <text class="ring__value" x="80" y="90">${num(r.tong)}/10</text></svg>`;
    const LA = personLines(A), LB = personLines(B);
    const rows = r.tieuChi.map(t => {
      const m = t.diem / t.max >= 0.75 ? 'tot' : t.diem / t.max >= 0.5 ? 'tb' : 'xau';
      return `<div class="result-card criteria__row"><div class="card__head"><div><b>${esc(t.ten)}</b><br><span class="muted small">${esc(t.a)} – ${esc(t.b)}</span></div>
        ${tag(m, `${t.nhan} · ${num(t.diem)}/${t.max}`)}</div>${details('Giải thích', `<p>${esc(t.giai)}</p>`)}</div>`;
    }).join('');
    res.innerHTML = `<section class="result" style="margin-top:16px"><div class="card" style="text-align:center">${ring}
      <h2 class="card__title">${tag(muc, r.ketLuan)}</h2>
      <p>${esc(LA.l1.split(' · ')[0])} & ${esc(LB.l1.split(' · ')[0])}: ${esc(loiChuc(r.tong))}</p></div>
      <h3 class="section__title" style="margin-top:20px">Các tiêu chí (mỗi tiêu chí 2 điểm)</h3>${rows}
      ${r.thanSo ? `<div class="result-card"><b>Thần số học</b> <span class="muted small">(tham khảo, không tính điểm)</span><p>${esc(r.thanSo.giai)}</p></div>` : ''}
      <p class="muted small" style="text-align:center;margin-top:16px">Điểm chỉ mang tính tham khảo; tình cảm bền vững cần sự thấu hiểu.</p></section>`;
  }
  return 'Tình duyên';
}
const loiChuc = t => t >= 8 ? 'Hai bạn rất hợp nhau — hãy cùng giữ lửa nhé!' : t >= 6 ? 'Nhiều điểm hoà hợp, tình cảm thuận lợi và bền lâu.'
  : t >= 4 ? 'Có hợp có khắc — sự lắng nghe sẽ giúp hai bạn bù trừ cho nhau.' : 'Khác biệt khá nhiều, nhưng tình yêu thật luôn vượt qua tuổi tác. Hãy kiên nhẫn và bao dung.';
