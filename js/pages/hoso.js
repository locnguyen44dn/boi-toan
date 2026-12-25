import { $, $$, esc, pform, openSheet, closeSheet, toast, personLines, initial, hanhColorVar } from '../ui.js';
import * as store from '../store.js';
import { napAmNam } from '../engine/nguhanh.js';
import { canChiName, yearCan, yearChi } from '../engine/lunar.js';
import { toggleTheme, refreshAvatar } from '../app.js';

export function render(main, r) {
  main.innerHTML = `<div class="page"><h1 class="page__title">Hồ sơ</h1>
    <div class="note">🔒 Dữ liệu chỉ lưu trên máy này, không gửi đi đâu.</div>
    <div id="list"></div>
    <button class="btn btn--primary btn--block" id="add" style="margin-top:16px">＋ Thêm người</button>
    <section class="section card"><h2 class="card__title">Cài đặt</h2>
      <p class="field__label" id="thLbl">Chế độ</p><div class="seg" role="radiogroup" aria-labelledby="thLbl">
        <label class="seg__opt"><input type="radio" name="th" value="dark"><span>Tối</span></label>
        <label class="seg__opt"><input type="radio" name="th" value="light"><span>Sáng</span></label></div>
      <p class="field__label" id="fsLbl" style="margin-top:16px">Cỡ chữ</p><div class="seg" role="radiogroup" aria-labelledby="fsLbl">
        <label class="seg__opt"><input type="radio" name="fs" value="md"><span>Chuẩn</span></label>
        <label class="seg__opt"><input type="radio" name="fs" value="lg"><span>Lớn</span></label></div>
      <details style="margin-top:12px"><summary>Sao lưu / Khôi phục</summary><div class="details__body">
        <div class="row"><button class="btn btn--secondary" id="exp">Tải tệp sao lưu</button>
        <label class="btn btn--secondary">Khôi phục từ tệp<input type="file" accept=".json,application/json" hidden id="imp"></label></div></div></details>
      <details><summary>Xoá toàn bộ dữ liệu</summary><div class="details__body"><p>Xoá tất cả hồ sơ đã lưu trên máy này.</p>
        <button class="btn btn--danger" id="wipe">Xoá toàn bộ</button></div></details>
    </section></div>`;
  const list = $('#list', main);
  function draw() {
    const all = store.listProfiles(), def = store.defaultProfile();
    if (!all.length) { list.innerHTML = `<div class="card empty"><div class="empty__icon" aria-hidden="true">👤</div><p>Chưa có ai. Thêm bạn và người thân để xem nhanh hơn.</p></div>`; return; }
    list.innerHTML = all.map(p => {
      const L = personLines(p), na = napAmNam(p.lunar.year), isDef = def && def.id === p.id;
      return `<div class="card profile${isDef ? ' is-default' : ''}"><span class="avatar" style="border-color:${hanhColorVar(p)}" aria-hidden="true">${esc(initial(p))}</span>
        <div class="profile__info"><div class="profile__name">${esc(p.ten || 'Không tên')} ${isDef ? '<span class="tag tag--tot">Mặc định</span>' : ''}</div>
          <div class="muted small">${esc(L.l1.split(' · ')[1])} · ${esc(L.l2)}<br>${esc(L.l3)} · ${canChiName(yearCan(p.lunar.year), yearChi(p.lunar.year))} · ${esc(na.ten)}</div>
          <div class="profile__actions"><button class="btn btn--ghost" data-edit="${esc(p.id)}">Sửa</button>
            ${isDef ? '' : `<button class="btn btn--ghost" data-def="${esc(p.id)}">☆ Đặt mặc định</button>`}
            <button class="btn btn--danger" data-del="${esc(p.id)}">Xoá</button></div></div></div>`;
    }).join('');
    $$('[data-def]', list).forEach(b => b.onclick = () => { store.setDefault(b.dataset.def); draw(); refreshAvatar(); toast('Đã đặt làm mặc định'); });
    $$('[data-edit]', list).forEach(b => b.onclick = () => edit(store.getProfile(b.dataset.edit)));
    $$('[data-del]', list).forEach(b => b.onclick = () => confirmDel(store.getProfile(b.dataset.del)));
  }
  function edit(p) {
    openSheet(p ? `Sửa: ${p.ten || 'hồ sơ'}` : 'Thêm người', '<div id="sf"></div>', {
      onMount: body => {
        const host = $('#sf', body);
        const f = pform(host, { label: p ? 'Thông tin' : 'Người mới', autoSelect: false, initialId: p?.id, submitLabel: 'Lưu',
          onResult: (person, ev) => { if (ev?.submitted) { closeSheet(); draw(); refreshAvatar(); } } });
        if (p) $('[data-act=edit]', host)?.click();
        else $('[data-pid=new]', host)?.click();
        // trong sheet chỉ cần form, ẩn hàng chip
        const chips = $('.pform__profiles', host); if (chips) chips.hidden = true;
        const obs = new MutationObserver(() => { const c = $('.pform__profiles', host); if (c) c.hidden = true; });
        obs.observe(host, { childList: true, subtree: true });
        void f;
      },
    });
  }
  function confirmDel(p) {
    openSheet(`Xoá hồ sơ ${p.ten || ''}?`, `<p>Hồ sơ sẽ bị xoá khỏi máy này.</p><div class="row"><button class="btn btn--ghost" data-close>Huỷ</button><button class="btn btn--danger" id="yes">Xoá</button></div>`, {
      onMount: body => $('#yes', body).onclick = () => {
        const wasDef = store.defaultProfile()?.id === p.id;
        const r = store.removeProfile(p.id);
        closeSheet(); draw(); refreshAvatar();
        toast(`Đã xoá ${p.ten || 'hồ sơ'}`, { label: 'Hoàn tác', fn: () => { store.restoreProfile(r, wasDef); draw(); refreshAvatar(); } });
      },
    });
  }
  draw();
  $('#add', main).onclick = () => edit(null);
  const th = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  $(`input[name=th][value=${th}]`, main).checked = true;
  $$('input[name=th]', main).forEach(x => x.onchange = () => toggleTheme(x.value));
  $(`input[name=fs][value=${document.documentElement.classList.contains('fs-lg') ? 'lg' : 'md'}]`, main).checked = true;
  $$('input[name=fs]', main).forEach(x => x.onchange = () => { document.documentElement.classList.toggle('fs-lg', x.value === 'lg'); store.pref.set('hc.fs', x.value); });
  $('#exp', main).onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([store.exportData()], { type: 'application/json' }));
    a.download = 'huyen-co-sao-luu.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $('#imp', main).onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try { const n = store.importData(await f.text()); draw(); refreshAvatar(); toast(`Đã khôi phục ${n} hồ sơ`); }
    catch (err) { toast('Tệp sao lưu không hợp lệ'); }
  };
  $('#wipe', main).onclick = () => openSheet('Xoá toàn bộ dữ liệu?', `<p>Mọi hồ sơ trên máy này sẽ bị xoá và không thể khôi phục (trừ khi bạn có tệp sao lưu).</p><div class="row"><button class="btn btn--ghost" data-close>Huỷ</button><button class="btn btn--danger" id="yes">Xoá toàn bộ</button></div>`, {
    onMount: b => $('#yes', b).onclick = () => { store.clearAll(); closeSheet(); draw(); refreshAvatar(); toast('Đã xoá toàn bộ dữ liệu'); },
  });
  if (r.query.get('them')) setTimeout(() => edit(null), 50);
  return 'Hồ sơ';
}
