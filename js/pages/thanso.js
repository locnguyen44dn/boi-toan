import { $, $$, esc, tag, disclaimer, details, pform, focusResult, openSheet } from '../ui.js';
import { phanTich, boDau } from '../engine/thanso.js';
import { SO, NAM_CA_NHAN, CHI_SO } from '../data/thanso.js';

export function render(main) {
  main.innerHTML = `<div class="page"><h1 class="page__title">Thần số học</h1><div id="pf"></div><div id="res" aria-live="polite"></div></div>`;
  pform($('#pf', main), {
    need: { ten: true, gio: false, gioiTinh: true }, requireTen: true,
    onResult: (p, ev) => { show(p); if (ev?.submitted) focusResult($('#res', main)); },
  });
  function show(p) {
    const res = $('#res', main);
    if (!p) { res.innerHTML = ''; return; }
    const namNay = new Date().getFullYear();
    const a = phanTich({ ten: p.ten, d: p.d, m: p.m, y: p.y, namNay });
    const so = SO[a.chuDao];
    const coTen = !!(p.ten && boDau(p.ten).replace(/[^A-Za-z]/g, ''));
    const cell = (k, wide) => {
      const v = a[k];
      if (v == null) return '';
      return `<button type="button" class="num-grid__cell${wide ? ' num-grid__cell--wide' : ''}" data-k="${k}"><span>${CHI_SO[k][0]}${k === 'namCaNhan' ? ' ' + namNay : ''}</span><b>${v}</b><span class="small muted" style="font-weight:400">${k === 'namCaNhan' ? NAM_CA_NHAN[v] : SO[v][0]}</span></button>`;
    };
    // biểu đồ 3x3: 3 6 9 / 2 5 8 / 1 4 7
    const LAYOUT = [3, 6, 9, 2, 5, 8, 1, 4, 7];
    const pyth = LAYOUT.map(n => { const c = a.bieuDo.dem[n]; return `<div class="pyth__cell${c ? '' : ' is-empty'}" aria-label="Số ${n}: ${c} lần">${c ? String(n).repeat(c) : '–'}</div>`; }).join('');
    res.innerHTML = `<section class="result">
      <div class="card num-hero"><div class="num-hero__ring" aria-hidden="true">${a.chuDao}</div>
        <h2 class="card__title">Số chủ đạo ${a.chuDao} · ${so[0]}</h2>
        ${a.chuDao > 9 ? `<p>${tag('tot', 'Số bậc thầy')}</p>` : ''}
        <p>${so[1]}</p><p class="muted small">Bài học: ${so[2]}</p></div>
      ${coTen ? `<p class="muted small" style="margin:12px 0">Tên dùng để tính: <b>${esc(boDau(p.ten).toUpperCase())}</b></p>` : `<div class="note">Hãy nhập họ tên để tính các chỉ số Linh hồn, Nhân cách, Sứ mệnh.</div>`}
      <div class="num-grid" style="margin-top:12px">${coTen ? cell('linhHon') + cell('nhanCach') + cell('suMenh') : ''}${cell('ngaySinh')}${cell('thaiDo')}${cell('namCaNhan', true)}</div>
      <section class="card" style="margin-top:16px"><h3 class="card__title">Biểu đồ ngày sinh</h3>
        <div class="pyth" role="img" aria-label="Biểu đồ ngày sinh 3 nhân 3">${pyth}</div>
        <p class="eyebrow" style="margin-top:16px">Mũi tên</p>
        <div class="tags">${a.bieuDo.muiTen.length ? a.bieuDo.muiTen.map(m => tag(m.du ? 'tot' : 'tb', m.ten)).join('') : '<span class="muted">Không có mũi tên đủ / trống.</span>'}</div>
        <p class="small muted" style="margin-top:8px">Mũi tên đủ (✓) là thế mạnh; mũi tên trống (!) là điều cần rèn luyện.</p></section>
      <section class="card"><h3 class="card__title">Ý nghĩa các chỉ số</h3>
        ${Object.keys(CHI_SO).filter(k => a[k] != null).map(k => details(`${CHI_SO[k][0]}: ${a[k]}`, `<p class="small muted">${CHI_SO[k][1]}</p><p>${k === 'namCaNhan' ? NAM_CA_NHAN[a[k]] : SO[a[k]][1] + ' ' + SO[a[k]][2]}</p>`)).join('')}
      </section>${disclaimer('Số chủ đạo tính theo cách rút gọn ngày, tháng, năm riêng; giữ số 11, 22, 33.')}</section>`;
    $$('[data-k]', res).forEach(b => b.onclick = () => {
      const k = b.dataset.k, v = a[k];
      openSheet(`${CHI_SO[k][0]}: ${v}`, `<p class="muted">${CHI_SO[k][1]}</p><p>${k === 'namCaNhan' ? NAM_CA_NHAN[v] : `<b>${SO[v][0]}.</b> ${SO[v][1]}`}</p>${k !== 'namCaNhan' ? `<p class="small">Bài học: ${SO[v][2]}</p>` : ''}`);
    });
  }
  return 'Thần số học';
}
