import { $, $$, esc, disclaimer, toast } from '../ui.js';
import { BUOC, PALM_LINES, PALM_OUTLINE } from '../data/chitay.js';

const palmSvg = (active, small = false) => `<svg class="palm" viewBox="0 0 200 240" role="img" aria-label="Hình bàn tay${active ? ', đang tô đường ' + BUOC.find(b => b.line === active)?.ten : ''}"${small ? ' style="width:140px"' : ''}>
  <title>Bàn tay và 4 đường chính</title>
  <path class="palm__outline" d="${PALM_OUTLINE}"/>
  ${Object.entries(PALM_LINES).map(([k, l]) => `<path class="palm__line${active === k || active === 'all' ? ' is-active' : ''}" d="${l.d}"/>`).join('')}
  ${Object.entries(PALM_LINES).map(([k, l], i) => `<text class="palm__num" x="${l.n[0]}" y="${l.n[1]}">${i + 1}</text>`).join('')}
</svg>`;

export function render(main) {
  let step = 0, tay = 'thuan', photo = null;
  const ans = {};
  main.innerHTML = `<div class="page"><h1 class="page__title">Xem chỉ tay</h1><div id="box"></div></div>`;
  const box = $('#box', main);

  function photoHtml() {
    return photo ? `<div class="photo-ref"><img src="${photo}" alt="Ảnh bàn tay của bạn để đối chiếu"><button class="btn btn--ghost btn--block" data-big>Phóng to / thu nhỏ</button></div>` : '';
  }
  function intro() {
    box.innerHTML = `<div class="card">${palmSvg('all')}
      <p>Nhìn lòng bàn tay của bạn và chọn đặc điểm giống nhất ở mỗi bước. Có 5 bước: hình bàn tay và 4 đường chính (1 Sinh đạo · 2 Trí đạo · 3 Tâm đạo · 4 Định mệnh).</p>
      <p class="field__label" id="tayLbl">Tay xem</p>
      <div class="seg" role="radiogroup" aria-labelledby="tayLbl">
        <label class="seg__opt"><input type="radio" name="tay" value="thuan"${tay === 'thuan' ? ' checked' : ''}><span>Tay thuận</span></label>
        <label class="seg__opt"><input type="radio" name="tay" value="kia"${tay === 'kia' ? ' checked' : ''}><span>Tay còn lại</span></label></div>
      <p class="muted small" style="margin-top:8px">Tay thuận (thường là tay phải) cho thấy con người hiện tại do bạn tự tạo dựng; tay còn lại nói về phần bẩm sinh.</p>
      <label class="btn btn--ghost" style="margin-top:8px">📷 Mở ảnh tay để đối chiếu (tuỳ chọn)<input type="file" accept="image/*" hidden id="file"></label>
      <p class="muted small">Ảnh chỉ hiển thị trên máy bạn, không tải lên đâu cả.</p>${photoHtml()}
      <button class="btn btn--primary btn--block" style="margin-top:12px" id="go">Bắt đầu</button></div>${disclaimer()}`;
    $$('input[name=tay]', box).forEach(x => x.onchange = () => { tay = x.value; });
    $('#file', box).onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      if (!f.type.startsWith('image/')) { toast('Không mở được ảnh này. Thử ảnh khác (JPG/PNG).'); return; }
      if (photo) URL.revokeObjectURL(photo);
      photo = URL.createObjectURL(f);
      const img = new Image(); img.onerror = () => { toast('Không mở được ảnh này. Thử ảnh khác (JPG/PNG).'); photo = null; intro(); }; img.src = photo;
      intro();
    };
    bindBig();
    $('#go', box).onclick = () => { step = 1; ask(); };
  }
  function bindBig() { const b = $('[data-big]', box); if (b) b.onclick = () => b.parentElement.classList.toggle('is-big'); }

  function ask() {
    const B = BUOC[step - 1];
    const opts = B.opts.map(o => `<label class="opt-card"><input type="radio" name="opt" value="${o.v}"${ans[B.key] === o.v ? ' checked' : ''}>
      <span><svg viewBox="0 0 64 40" aria-hidden="true"><path d="${o.svg}"/></svg>${esc(o.ten)}${o.mo ? `<small>${esc(o.mo)}</small>` : ''}</span></label>`).join('');
    box.innerHTML = `<div class="stepper"><div class="row row--between"><b>Bước ${step}/5</b><span class="muted small">${esc(B.ten)}</span></div>
        <div class="stepper__bar"><div class="stepper__fill" style="width:${step * 20}%"></div></div></div>
      <h2 class="card__title" tabindex="-1" id="q">${esc(B.ten)}</h2>
      ${palmSvg(B.line, true)}${photoHtml()}
      <p>${esc(B.hoi)}</p>${B.note ? `<div class="note">${esc(B.note)}</div>` : ''}
      <div class="opt-cards" role="radiogroup" aria-labelledby="q">${opts}</div>
      <label class="opt-card" style="display:block;margin-bottom:12px"><input type="radio" name="opt" value="skip"${ans[B.key] === 'skip' ? ' checked' : ''}><span style="min-height:48px">Không rõ / bỏ qua</span></label>
      <p class="field__error" id="err" style="display:none">✕ Hãy chọn một đặc điểm hoặc “Không rõ / bỏ qua”.</p>
      <div class="step-actions"><button class="btn btn--ghost" id="back">‹ Quay lại</button><button class="btn btn--primary" id="next">${step === 5 ? 'Xem kết quả' : 'Tiếp theo ›'}</button></div>`;
    $('#q', box).focus();
    bindBig();
    $('#back', box).onclick = () => { if (step === 1) { step = 0; intro(); } else { step--; ask(); } };
    $('#next', box).onclick = () => {
      const c = $('input[name=opt]:checked', box);
      if (!c) { $('#err', box).style.display = 'block'; return; }
      ans[B.key] = c.value;
      if (step === 5) result(); else { step++; ask(); window.scrollTo(0, 0); }
    };
  }
  function result() {
    const cards = BUOC.map(B => {
      const o = B.opts.find(x => x.v === ans[B.key]);
      if (!o) return `<div class="result-card"><div class="eyebrow">${esc(B.ten)}</div><p class="muted">Bạn đã bỏ qua bước này.</p></div>`;
      const [t, d] = Array.isArray(o.kq) ? o.kq : [o.ten, o.kq];
      return `<div class="result-card"><div class="eyebrow">${esc(B.ten)}</div><h3 class="card__title">${esc(t)}</h3><p>${esc(d)}</p></div>`;
    }).join('');
    const hinh = BUOC[0].opts.find(x => x.v === ans.hinh);
    box.innerHTML = `<h2 class="card__title" tabindex="-1" id="kq">Kết quả xem chỉ tay</h2>
      <p class="result__summary">${hinh ? esc(hinh.kq[1]) : 'Mỗi đường chỉ tay kể một phần câu chuyện của bạn.'}</p>
      <p class="muted small">Xem ${tay === 'thuan' ? 'tay thuận — con người hiện tại' : 'tay còn lại — phần bẩm sinh'}.</p>
      ${palmSvg('all', true)}${cards}
      <button class="btn btn--secondary btn--block" style="margin-top:16px" id="again">Làm lại</button>
      ${disclaimer('Chỉ tay thay đổi theo thời gian và nếp sống; kết quả mang tính giải trí.')}`;
    $('#kq', box).focus();
    $('#again', box).onclick = () => { Object.keys(ans).forEach(k => delete ans[k]); step = 0; intro(); };
  }
  intro();
  return 'Xem chỉ tay';
}
