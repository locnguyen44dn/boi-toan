import { $, esc, tag, disclaimer, details, pform, focusResult, hanhByName, ghiChuGio } from '../ui.js';
import { sinhChuan } from '../engine/muigio.js';
import { lapBatTu, THAP_THAN_NGHIA } from '../engine/battu.js';
import { NHAT_CHU, HANH_GOI_Y } from '../data/battu.js';

const HK = { 'Mộc': 'moc', 'Hỏa': 'hoa', 'Thổ': 'tho', 'Kim': 'kim', 'Thủy': 'thuy' };

export function render(main) {
  main.innerHTML = `<div class="page"><h1 class="page__title">Bát tự (Tứ trụ)</h1><div id="pf"></div><div id="res" aria-live="polite"></div></div>`;
  pform($('#pf', main), {
    need: { ten: true, gio: true, gioiTinh: true },
    onResult: (p, ev) => { show(p); if (ev?.submitted) focusResult($('#res', main)); },
  });
  function show(p) {
    const res = $('#res', main);
    if (!p) { res.innerHTML = ''; return; }
    const s = sinhChuan(p);
    const b = lapBatTu({ d: s.d, m: s.m, y: s.y, h: s.h, mi: s.mi, nam: p.nam });
    const labels = ['Năm', 'Tháng', 'Ngày', 'Giờ'];
    const cols = labels.map((l, i) => {
      const t = b.pillars[i];
      if (!t) return `<div class="tru is-empty"><div class="tru__label">Giờ</div><div class="tru__thapthan">—</div><div class="tru__can">?</div><div class="tru__chi">?</div><div class="tru__tang">Chưa có giờ sinh</div></div>`;
      return `<div class="tru${i === 2 ? ' is-nhatchu' : ''}"><div class="tru__label">${l}${i === 2 ? ' ★' : ''}</div>
        <div class="tru__thapthan">${t.thapThan}</div>
        <div class="tru__can" style="color:var(--${HK[t.canHanh]})">${t.ten.split(' ')[0]}</div><div class="tru__hanh">${t.canHanh}${t.can % 2 ? '−' : '+'}</div>
        <div class="tru__chi" style="color:var(--${HK[t.chiHanh]})">${t.ten.split(' ')[1]}</div><div class="tru__hanh">${t.chiHanh}</div>
        <div class="tru__tang">${t.tang.map(x => `${x.ten} <span class="muted">${x.thapThan.split(' ').map(w => w[0]).join('')}</span>`).join('<br>')}</div>
        <div class="tru__nap">${t.napAm}</div></div>`;
    }).join('');
    const max = Math.max(...b.count.map(c => c.v));
    const tong = b.count.reduce((a, c) => a + c.v, 0);
    const bars = b.count.map(c => `<div class="bars__row"><span class="hanh hanh--${HK[c.hanh]}">${c.hanh}</span>
      <div class="bars__track" style="color:var(--${HK[c.hanh]})"><div class="bars__fill" style="width:${max ? c.v / max * 100 : 0}%"></div></div>
      <span class="bars__val">${c.v} (${Math.round(c.v / tong * 100)}%)${c.v === 0 ? ' <span style="color:var(--tb)">! thiếu</span>' : ''}</span></div>`).join('');
    const nc = NHAT_CHU[b.nhatChu.ten];
    const thapThanCo = [...new Set(b.pillars.filter((_, i) => i !== 2).map(p => p.thapThan))];
    res.innerHTML = `<section class="result">
      <h2 class="card__title" style="font-size:var(--fs-20)">Nhật chủ ${b.nhatChu.ten} ${b.nhatChu.hanhTen} · ${b.mucTen}</h2>
      <p class="result__summary">${tag(b.muc === 'trungHoa' ? 'tot' : 'tb', b.mucTen)}
        Hỷ dụng: ${b.hyDung.map(h => hanhByName(h)).join(' ')} · Kỵ: ${b.kyThan.map(h => hanhByName(h)).join(' ')}</p>
      ${ghiChuGio(s)}${b.satTiet ? `<div class="note">Bạn sinh sát giờ giao tiết khí (khoảng ${String(b.satTiet.luc.h).padStart(2, '0')}:${String(b.satTiet.luc.mi).padStart(2, '0')} ngày ${b.satTiet.luc.d}/${b.satTiet.luc.m}, giờ chuẩn UTC+7, chính xác đến khoảng 1 phút). Nếu giờ sinh ghi nhận chưa thật chắc chắn, trụ tháng (và trụ năm nếu là Lập xuân) có thể khác — nên đối chiếu thêm.</div>` : ''}
      <div class="tru-grid" style="margin-top:12px">${cols}</div>
      <p class="muted small" style="margin-top:8px">Tàng can kèm viết tắt thập thần (vd TQ = Thương Quan). Năm Bát tự tính từ Lập xuân (${b.namBatTu}).${b.gioRo ? '' : ' Chưa có giờ sinh — luận theo 3 trụ.'}</p>
      <section class="card" style="margin-top:16px"><h3 class="card__title">Ngũ hành trong lá số</h3>${bars}
        <p class="small muted">Đếm 8 chữ (can và hành chính của chi). Điểm trợ thân (cùng hành + hành sinh nhật chủ, chi tháng tính ×3) đạt ${b.tyLe}% — ≥ 50% thân vượng, ≤ 35% thân nhược. Phân tích sơ bộ.</p></section>
      <section class="card"><h3 class="card__title">Luận ngắn</h3>
        <p><b>${b.nhatChu.ten} ${b.nhatChu.hanhTen} — ${nc[0]}.</b> ${nc[1]}</p>
        ${details('Sự nghiệp', `<p>${nc[2]}</p><p>Nên bổ sung hành ${b.hyDung.join(', ')}: ${b.hyDung.map(h => esc(HANH_GOI_Y[h])).join(' ')}</p>`)}
        ${details('Thập thần nổi bật', thapThanCo.map(t => `<p><b>${t}:</b> ${THAP_THAN_NGHIA[t]}</p>`).join(''))}
        ${details('Đại vận 10 năm', `<table class="table"><thead><tr><th>Tuổi</th><th>Đại vận</th><th>Thập thần</th></tr></thead><tbody>${b.daiVan.map(d => `<tr><td>${d.tu}–${d.den}</td><td>${d.ten}</td><td>${d.thapThan}</td></tr>`).join('')}</tbody></table><p class="small muted">${b.thuan ? 'Thuận' : 'Nghịch'} hành, khởi vận khoảng ${b.tuoiKhoi} tuổi.</p>`)}
        ${details('Cân bằng ngũ hành', `<p>Hành ${b.count.filter(c => c.v === 0).map(c => c.hanh).join(', ') || 'nào'} ${b.count.some(c => c.v === 0) ? 'đang thiếu — nên chú ý cơ quan tương ứng (Mộc: gan; Hỏa: tim; Thổ: tỳ vị; Kim: phổi; Thủy: thận) và giữ lối sống cân bằng.' : 'không thiếu — ngũ hành khá đầy đủ, hãy duy trì lối sống điều độ.'}</p><p class="small muted">Theo quan niệm Đông y cổ, chỉ để tham khảo, không thay thế việc khám bệnh.</p>`)}
      </section>${disclaimer('Bát tự tính theo giờ Việt Nam (UTC+7), tháng theo tiết khí, ngày đổi từ 23h.')}</section>`;
  }
  return 'Bát tự';
}
