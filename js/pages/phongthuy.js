import { $, $$, esc, tag, disclaimer, pform, focusResult, hanhByName, openSheet } from '../ui.js';
import { cungPhi, napAmNam, mauHop, HANH, HANH_INFO, HUONG8, sinhRa } from '../engine/nguhanh.js';

const RANK = { 'Sinh Khí': 1, 'Thiên Y': 0.8, 'Diên Niên': 0.65, 'Phục Vị': 0.5, 'Họa Hại': 0.45, 'Lục Sát': 0.6, 'Ngũ Quỷ': 0.8, 'Tuyệt Mệnh': 1 };

function compass(cp) {
  const cx = 150, cy = 150, R = 140, r = 52;
  const pt = (ang, rad) => [cx + rad * Math.sin(ang), cy - rad * Math.cos(ang)];
  const sectors = HUONG8.map((h, i) => {
    const info = cp.huong.find(x => x.huong === h);
    const a0 = (i * 45 - 22.5) * Math.PI / 180, a1 = (i * 45 + 22.5) * Math.PI / 180;
    const [x0, y0] = pt(a0, R), [x1, y1] = pt(a1, R), [x2, y2] = pt(a1, r), [x3, y3] = pt(a0, r);
    const col = info.tot ? 'var(--tot)' : 'var(--xau)';
    const [cx2, cy2] = pt(i * 45 * Math.PI / 180, (R + r) / 2 + 4);
    return `<g><path class="compass__sector" data-h="${esc(h)}" d="M${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${r} ${r} 0 0 0 ${x3} ${y3}Z"
        fill="${col}" fill-opacity="${0.18 + RANK[info.ten] * 0.32}" tabindex="0" role="button" aria-label="${esc(h)}: ${esc(info.ten)}, ${info.tot ? 'tốt' : 'xấu'}"></path>
      <text class="compass__dir" x="${cx2}" y="${cy2 - 4}">${esc(h)}</text>
      <text class="compass__label" x="${cx2}" y="${cy2 + 12}">${info.tot ? '✓' : '✕'} ${esc(info.ten)}</text></g>`;
  }).join('');
  return `<svg class="compass" viewBox="0 0 300 300" role="img" aria-labelledby="cpT"><title id="cpT">La bàn 8 hướng của cung ${esc(cp.ten)}</title>
    ${sectors}<circle cx="${cx}" cy="${cy}" r="${r - 4}" fill="var(--surface-2)" stroke="var(--gold)" stroke-width="2"/>
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" style="font:700 18px var(--font-head);fill:var(--gold)">${esc(cp.ten.toUpperCase())}</text>
    <text x="${cx}" y="${cy + 16}" text-anchor="middle" style="font-size:11px;fill:var(--text-2)">${esc(cp.hanhTen)}</text>
    <text x="${cx}" y="12" text-anchor="middle" style="font:700 12px var(--font-body);fill:var(--son)">B</text></svg>`;
}

export function render(main) {
  main.innerHTML = `<div class="page"><h1 class="page__title">Phong thủy</h1><div id="pf"></div><div id="res" aria-live="polite"></div></div>`;
  pform($('#pf', main), {
    need: { ten: true, gio: false, gioiTinh: true },
    onResult: (p, ev) => { show(p); if (ev?.submitted) focusResult($('#res', main)); },
  });
  function show(p) {
    const res = $('#res', main);
    if (!p) { res.innerHTML = ''; return; }
    const cp = cungPhi(p.lunar.year, p.nam);
    const na = napAmNam(p.lunar.year);
    const mh = mauHop(na.hanh);
    const tot = cp.huong.filter(h => h.tot), xau = cp.huong.filter(h => !h.tot);
    const get = t => cp.huong.find(h => h.ten === t).huong;
    const info = HANH_INFO[na.hanh], infoSinh = HANH_INFO[sinhRa(na.hanh)];
    const sw = (list, hex) => list.map((m, i) => `<span class="swatch"><i style="background:${hex[i] || hex[0]}"></i>${m}</span>`).join(' ');
    res.innerHTML = `<section class="result">
      <h2 class="card__title" style="font-size:var(--fs-20)">Cung phi ${esc(cp.ten)} · ${esc(cp.nhom)}</h2>
      <p class="result__summary">Mệnh nạp âm: <b>${esc(na.ten)}</b> (${esc(na.nghia)}) ${hanhByName(na.hanhTen)} · Cung phi hành ${hanhByName(cp.hanhTen)}</p>
      <p class="muted small">Tính theo năm âm lịch ${p.lunar.year} (sinh trước Tết tính năm trước), ${p.nam ? 'nam' : 'nữ'} mạng.</p>
      <section class="card" style="margin-top:12px"><h3 class="card__title">La bàn 8 hướng</h3>${compass(cp)}
        <p class="muted small" style="text-align:center">Xanh = hướng tốt (✓), đỏ = hướng xấu (✕). Màu càng đậm càng mạnh. Chạm từng múi để xem giải thích.</p></section>
      <section class="card"><h3 class="card__title">Các hướng của bạn</h3><ul class="dirs">
        ${[...tot, ...xau].map(h => `<li>${tag(h.tot ? 'tot' : 'xau', h.huong)}<div><b>${esc(h.ten)}</b><br><span class="small muted">${esc(h.nghia)}</span></div></li>`).join('')}</ul></section>
      <section class="card"><h3 class="card__title">Nên đặt</h3><ul class="place-list">
        <li>🏠 <b>Hướng nhà (cửa chính):</b> ${get('Sinh Khí')} (Sinh Khí) hoặc ${get('Diên Niên')} (Diên Niên)</li>
        <li>💼 <b>Bàn làm việc:</b> ngồi quay mặt về ${get('Sinh Khí')} hoặc ${get('Phục Vị')}</li>
        <li>🛏️ <b>Giường ngủ:</b> đầu giường hướng ${get('Thiên Y')} hoặc ${get('Diên Niên')}</li>
        <li>🍳 <b>Bếp:</b> đặt ở khu vực xấu (vd ${get('Tuyệt Mệnh')}), miệng bếp quay về ${get('Thiên Y')} hoặc ${get('Sinh Khí')}</li>
        <li>🙏 <b>Bàn thờ:</b> quay mặt về ${get('Phục Vị')} hoặc ${get('Diên Niên')}</li>
        <li>🚿 <b>Nhà vệ sinh, kho:</b> đặt ở một hướng xấu, tốt nhất ${get('Tuyệt Mệnh')} (Tuyệt Mệnh) hoặc ${get('Ngũ Quỷ')} (Ngũ Quỷ) — “lấy hung trấn hung”</li></ul></section>
      <section class="card"><h3 class="card__title">Hợp với bạn</h3>
        <p><b>Màu tương sinh</b> (${mh.hanhSinh} sinh ${na.hanhTen}): ${sw(infoSinh.mau, infoSinh.mauHex)}</p>
        <p><b>Màu bản mệnh</b>: ${sw(info.mau, info.mauHex)}</p>
        <p><b>Nên hạn chế</b> (${mh.hanhKhac} khắc ${na.hanhTen}): ${sw(HANH_INFO[HANH.indexOf(mh.hanhKhac)].mau, HANH_INFO[HANH.indexOf(mh.hanhKhac)].mauHex)}</p>
        <p><b>Con số may mắn</b> (theo Lạc Thư – cửu cung): ${[...infoSinh.so, ...info.so].join(', ')}</p>
        <p><b>Vật phẩm:</b> ${esc(info.vat)}; ${esc(infoSinh.vat.toLowerCase())}.</p>
        <p class="small muted">Người mệnh ${na.hanhTen} thường ${esc(info.tinhCach)}.</p></section>
      ${disclaimer('Phong thủy Bát trạch theo cung phi; màu sắc theo ngũ hành nạp âm.')}</section>`;
    $$('.compass__sector', res).forEach(s => {
      const open = () => { const h = cp.huong.find(x => x.huong === s.dataset.h); openSheet(`${h.huong} — ${h.ten}`, `<p>${tag(h.tot ? 'tot' : 'xau', h.tot ? 'Hướng tốt' : 'Hướng xấu')}</p><p>${esc(h.nghia)}</p>`); };
      s.onclick = open; s.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
    });
  }
  return 'Phong thủy';
}
