import { $, $$, esc, tag, disclaimer, details, pform, openSheet, setSheet, focusResult, lunarText, gioText, ghiChuGio } from '../ui.js';
import { sinhChuan } from '../engine/muigio.js';
import * as store from '../store.js';
import { CHI, solarToLunar, jdFromDate, jdToDate, hourToChi } from '../engine/lunar.js';
import { lapLaSoTuDuong, MH_TEN } from '../engine/tuvi.js';
import { quanHe, HANH } from '../engine/nguhanh.js';
import { CUNG_NGHIA, SAO, PHU_TINH, HOA_NGHIA, MH_NGHIA, KHONG_VONG } from '../data/tuvi.js';

const kvList = c => ['tuan', 'triet'].filter(k => c[k]).map(k => KHONG_VONG[k][0]);

// vị trí lưới 4×4: [hàng, cột] theo địa chi
const POS = { 5: [1, 1], 6: [1, 2], 7: [1, 3], 8: [1, 4], 9: [2, 4], 10: [3, 4], 11: [4, 4], 0: [4, 3], 1: [4, 2], 2: [4, 1], 3: [3, 1], 4: [2, 1] };
const md = n => ((n % 12) + 12) % 12;
const mhMuc = mh => (mh === 'M' || mh === 'V' || mh === 'Đ') ? 'tot' : mh === 'H' ? 'xau' : 'tb';

export function render(main) {
  main.innerHTML = `<div class="page page--wide"><h1 class="page__title">Lá số Tử vi</h1><div id="pf"></div><div id="res" aria-live="polite"></div></div>`;
  let view = store.pref.get('hc.tvview') || 'luoi';
  pform($('#pf', main), {
    need: { ten: true, gio: true, gioiTinh: true },
    onResult: (p, ev) => { show(p); if (ev?.submitted) focusResult($('#res', main)); },
  });
  function show(p) {
    const res = $('#res', main);
    if (!p) { res.innerHTML = ''; return; }
    if (p.h == null) {
      res.innerHTML = `<div class="note">Lá số Tử vi cần giờ sinh. Bạn hãy bấm “Sửa” và chọn canh giờ gần đúng nhất (hỏi người thân hoặc xem giấy khai sinh).</div>`;
      return;
    }
    // sinh từ 23h: tính sang ngày âm hôm sau
    const s = sinhChuan(p);
    const ls = lapLaSoTuDuong({ d: s.d, m: s.m, y: s.y, h: s.h, mi: s.mi, nam: p.nam, ten: p.ten, tz: s.tzAm });
    const lu = { day: ls.lunarDay, month: ls.lunarMonth, leap: ls.lunarLeap };
    const cells = ls.cung.map(c => {
      const [r, col] = POS[c.chi];
      const chinh = c.chinh.length ? c.chinh.slice(0, 2).map(s => `<div class="laso__chinh hanh--${hk(SAO[s.ten][2])}">${s.ten.split(' ').slice(0, -1).join(' ')} <span class="laso__star">${s.ten.split(' ').pop()}<span class="mh"> ${s.mh}</span></span></div>`).join('') + (c.chinh.length > 2 ? `<div class="laso__chinh">+${c.chinh.length - 2}</div>` : '')
        : `<div class="laso__chinh muted" style="font-weight:500">Vô chính diệu</div>`;
      const hoa = c.hoa.map(h => h.ten.replace('Hóa ', '')).join(' · ');
      return `<button type="button" class="laso__cung${c.chi === ls.menh ? ' is-menh' : ''}" data-chi="${c.chi}" style="grid-row:${r};grid-column:${col}"
          aria-label="Cung ${c.ten} tại ${c.chiTen}${c.than ? ', Thân cư' : ''}: ${c.chinh.map(s => s.ten).join(', ') || 'vô chính diệu'}${kvList(c).length ? ', gặp ' + kvList(c).join(' và ') : ''}">
        <span class="laso__ten">${c.ten}${c.chi === ls.menh ? ' ★' : ''}${c.than ? ' (Thân)' : ''}</span>
        <span class="laso__chi"><span>${c.canChi}</span><span>${c.daiHan}</span></span>
        ${chinh}${hoa ? `<div class="laso__hoa">Hóa ${hoa}</div>` : ''}
        <div class="laso__phu">${c.phu.join(', ')}</div>${kvList(c).length ? `<div class="laso__kv">${kvList(c).map(t => `<span>${t}</span>`).join('')}</div>` : ''}</button>`;
    }).join('');
    const center = `<div class="laso__center" style="grid-row:2/4;grid-column:2/4"><b>${esc(p.ten || 'Đương số')}</b>
      <span>${ls.amDuong} · Năm ${ls.namCanChi}</span>
      <span>${lunarText(lu)} âm · ${CHI[ls.hourChi]}</span>
      <span>Bản mệnh: ${ls.banMenh.ten}</span><span>${ls.cuc}</span><span>Thân cư ${ls.thanCu}</span>
      <span class="laso__kvtxt">${ls.tuanTrietTrung ? `Tuần, Triệt cùng ở ${CHI[ls.tuan[0]]}–${CHI[ls.tuan[1]]}` : `Tuần ${CHI[ls.tuan[0]]}–${CHI[ls.tuan[1]]} · Triệt ${CHI[ls.triet[0]]}–${CHI[ls.triet[1]]}`}</span></div>`;
    const menh = ls.cung[ls.menh];
    const qhCuc = quanHe(['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'].indexOf(ls.cucHanh), ls.banMenh.hanh);
    const cucMenh = { sinh: ['tot', 'Cục sinh Mệnh — được hỗ trợ, thuận lợi'], duocSinh: ['tb', 'Mệnh sinh Cục — phải tự nỗ lực nhiều'], binh: ['tot', 'Cục và Mệnh đồng hành — hài hoà'], khac: ['xau', 'Cục khắc Mệnh — nhiều thử thách để rèn luyện'], biKhac: ['tb', 'Mệnh khắc Cục — vất vả nhưng làm chủ được'] }[qhCuc];
    const byName = ['Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch', 'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tật Ách', 'Tài Bạch', 'Tử Tức', 'Phu Thê', 'Huynh Đệ'].map(n => ls.cung.find(c => c.ten === n));
    res.innerHTML = `${ghiChuGio(s, { am: true })}<div class="row row--between" style="margin:8px 0 12px">
        <h2 style="font-size:var(--fs-20)">Lá số của ${esc(p.ten || 'bạn')}</h2>
        <div class="seg" role="radiogroup" aria-label="Kiểu hiển thị">
          <label class="seg__opt"><input type="radio" name="tvv" value="luoi"${view === 'luoi' ? ' checked' : ''}><span>Lưới</span></label>
          <label class="seg__opt"><input type="radio" name="tvv" value="ds"${view === 'ds' ? ' checked' : ''}><span>Danh sách</span></label></div></div>
      <div id="lasoWrap">${view === 'luoi' ? `<div class="laso" role="group" aria-label="Lá số 12 cung">${cells}${center}</div><p class="laso__legend">Độ sáng sao: <b>M</b> miếu · <b>V</b> vượng · <b>Đ</b> đắc · <b>B</b> bình · <b>H</b> hãm · <span class="laso__kv laso__kv--inline"><span>Tuần</span><span>Triệt</span></span> không vong, làm giảm tác dụng sao trong cung</p><p class="muted small">Chạm vào một cung để xem chi tiết. Số góc phải là tuổi (tuổi âm) bắt đầu đại hạn 10 năm.</p>` : byName.map(c => cungCard(c, ls)).join('')}</div>
      <section class="section"><h2 class="section__title">Tổng quan</h2>
      <div class="card"><div class="card__head"><div><div class="eyebrow">Cung Mệnh tại ${menh.chiTen}</div>
        <h3 class="card__title">${menh.chinh.length ? menh.chinh.map(s => s.ten).join(' – ') : 'Vô chính diệu'}</h3></div></div>
        <p>${menh.chinh.length ? menh.chinh.map(s => esc(SAO[s.ten][1])).join(' ') : `Cung Mệnh không có chính tinh, mượn sao cung Thiên Di (${menh.muon.join(', ') || 'cũng vô chính diệu'}). Người linh hoạt, dễ thích nghi, chịu ảnh hưởng môi trường xung quanh.`}</p>
        <p class="small">${tag(cucMenh[0], cucMenh[1])}</p>
        <p class="small muted">Bản mệnh ${esc(ls.banMenh.ten)} (${esc(ls.banMenh.nghia)}), ${esc(ls.cuc)}, Thân cư ${esc(ls.thanCu)} — từ trung niên, lĩnh vực ${esc(CUNG_NGHIA[ls.thanCu].toLowerCase())} càng quan trọng.</p></div></section>
      <section class="section"><h2 class="section__title">Luận giải 12 cung</h2>${byName.map(c => details(`${c.ten} (${c.chiTen}) — ${c.chinh.map(s => s.ten).join(', ') || 'vô chính diệu'}`, luanCung(c, ls))).join('')}</section>
      ${disclaimer('Lá số an theo trường phái Tử vi phổ biến tại Việt Nam, tháng nhuận tính như tháng thường.')}`;
    $$('input[name=tvv]', res).forEach(x => x.onchange = () => { view = x.value; store.pref.set('hc.tvview', view); show(p); });
    $$('.laso__cung', res).forEach(b => b.onclick = () => openCung(+b.dataset.chi, ls, res));
  }
  return 'Tử vi';
}
const trungText = ls => `Năm sinh này Tuần và Triệt cùng đóng ở cặp cung ${CHI[ls.tuan[0]]}–${CHI[ls.tuan[1]]}. Các sách luận khác nhau: có sách cho rằng hai sao hoá giải bớt cho nhau, có sách cho rằng tác động kéo dài cả tiền vận lẫn hậu vận. Nên xem như hai cung này chịu ảnh hưởng không vong rõ hơn.`;
const hk = h => ({ 'Mộc': 'moc', 'Hỏa': 'hoa', 'Thổ': 'tho', 'Kim': 'kim', 'Thủy': 'thuy' })[h];

function luanCung(c, ls) {
  const parts = [`<p><b>${esc(c.ten)}</b>: ${esc(CUNG_NGHIA[c.ten])}</p>`];
  if (c.chinh.length) c.chinh.forEach(s => parts.push(`<p>⭐ <b>${s.ten}</b> (${MH_TEN[s.mh]}) — ${esc(SAO[s.ten][0])}. Sao ${esc(MH_NGHIA[s.mh])}.</p>`));
  else parts.push(`<p>Cung vô chính diệu, mượn sao xung chiếu: ${esc(c.muon.join(', ') || '—')}. Ảnh hưởng của lĩnh vực này phụ thuộc nhiều vào hoàn cảnh.</p>`);
  const tot = c.phu.filter(s => PHU_TINH[s]?.[0] === 'tot'), xau = c.phu.filter(s => PHU_TINH[s]?.[0] === 'xau');
  if (tot.length) parts.push(`<p>${tag('tot', 'Cát tinh')} ${tot.map(s => `${s} (${PHU_TINH[s][1].toLowerCase()})`).join(', ')}</p>`);
  if (xau.length) parts.push(`<p>${tag('xau', 'Sát tinh')} ${xau.map(s => `${s} (${PHU_TINH[s][1].toLowerCase()})`).join(', ')}</p>`);
  c.hoa.forEach(h => parts.push(`<p>${tag(HOA_NGHIA[h.ten][0], h.ten)} ${h.sao} — ${HOA_NGHIA[h.ten][1]}.</p>`));
  ['tuan', 'triet'].filter(k => c[k]).forEach(k => parts.push(`<p>${tag('tb', KHONG_VONG[k][1])} ${KHONG_VONG[k][2]}</p>`));
  if (c.tuan && c.triet) parts.push(`<p class="small">${trungText(ls)}</p>`);
  if ((c.tuan || c.triet) && c.voChinhDieu) parts.push(`<p class="small">${c.chi === ls.menh || c.than
    ? 'Cung vô chính diệu gặp Tuần/Triệt: theo sách xưa đây lại là điểm cộng, giúp cung vững vàng hơn như có chính tinh.'
    : 'Cung vô chính diệu gặp Tuần/Triệt thì ảnh hưởng xấu của cung thường giảm bớt.'}</p>`);
  parts.push(`<p class="small muted">Vòng Tràng sinh: ${c.trangSinh} · Đại hạn từ ${c.daiHan} tuổi (tuổi âm).</p>`);
  return parts.join('');
}
function cungCard(c, ls) {
  return `<div class="result-card"><div class="eyebrow">${c.ten}${c.chi === ls.menh ? ' ★' : ''}${c.than ? ' (Thân)' : ''} · ${c.canChi} · đại hạn ${c.daiHan}</div>
    <h3 class="card__title">${c.chinh.map(s => `${s.ten} <span class="mh-tag mh-${s.mh}">${MH_TEN[s.mh]}</span>`).join(', ') || 'Vô chính diệu'}</h3>${luanCung(c, ls)}</div>`;
}
function openCung(chi, ls, res) {
  if (!matchMedia('(min-width: 1024px)').matches) {
    const cell = $(`.laso__cung[data-chi="${chi}"]`, res);
    if (cell) window.scrollTo(0, window.scrollY + cell.getBoundingClientRect().top - 64 - 8);
  }
  openSheet('', '', { short: true, onClose: () => $$('.laso__cung', res).forEach(b => b.classList.remove('is-active', 'is-tam-hop')) });
  showCung(chi, ls, res);
}
function showCung(chi, ls, res) {
  const c = ls.cung[chi];
  const tam = [chi, md(chi + 4), md(chi + 8), md(chi + 6)];
  $$('.laso__cung', res).forEach(b => { const z = +b.dataset.chi; b.classList.toggle('is-active', z === chi); b.classList.toggle('is-tam-hop', z !== chi && tam.includes(z)); });
  setSheet(`Cung ${c.ten} — ${c.chiTen}`, `<p class="muted">${c.canChi} · ${c.chinh.length} chính tinh · đại hạn ${c.daiHan}–${c.daiHan + 9} tuổi${kvList(c).length ? ' · gặp ' + kvList(c).join(', ') : ''}</p>
    <div class="tags" style="margin:8px 0">${c.chinh.map(s => tag(mhMuc(s.mh), `${s.ten} · ${MH_TEN[s.mh]}`)).join('')}</div>${luanCung(c, ls)}
    ${c.phu.length ? `<p class="small"><b>Phụ tinh:</b> ${c.phu.join(', ')}</p>` : ''}
    <p class="small muted">Tam phương tứ chính: ${tam.slice(1).map(z => ls.cung[z].ten).join(', ')} (viền vàng trên lá số).</p>
    <div class="row row--between" style="margin-top:12px"><button class="btn btn--ghost" data-nb="-1">‹ ${ls.cung[md(chi - 1)].ten}</button><button class="btn btn--ghost" data-nb="1">${ls.cung[md(chi + 1)].ten} ›</button></div>`);
  $$('#sheetBody [data-nb]').forEach(x => x.onclick = () => showCung(md(chi + +x.dataset.nb), ls, res));
}
