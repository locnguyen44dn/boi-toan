// Huyền Cơ — khung app: router hash, bottom nav / sidebar, theme, sheet.
import { $, $$, esc, initSheet, openSheet, closeSheet, sheetIsOpen, toast, initial, hanhColorVar } from './ui.js';
import * as store from './store.js';
import { setLichMien } from './engine/calendar.js';

export const VERSION = '1.5.0';
export const FEATURES = [
  { href: '#/lich', icon: '📅', label: 'Lịch vạn sự' },
  { href: '#/lich?tim=1', icon: '🔍', label: 'Ngày tốt' },
  { href: '#/tu-vi', icon: '🌌', label: 'Tử vi' },
  { href: '#/bat-tu', icon: '☯️', label: 'Bát tự' },
  { href: '#/than-so', icon: '🔢', label: 'Thần số' },
  { href: '#/chi-tay', icon: '✋', label: 'Chỉ tay' },
  { href: '#/phong-thuy', icon: '🧭', label: 'Phong thủy' },
  { href: '#/tinh-duyen', icon: '💞', label: 'Tình duyên' },
];
export const featuresGrid = () => `<div class="grid-features">${FEATURES.map(f =>
  `<a class="feature" href="${f.href}"><span class="feature__icon" aria-hidden="true">${f.icon}</span><span class="feature__label">${f.label}</span></a>`).join('')}</div>`;

const ROUTES = {
  '': () => import('./pages/home.js'),
  'lich': () => import('./pages/lich.js'),
  'ngay': () => import('./pages/ngay.js'),
  'tu-vi': () => import('./pages/tuvi.js'),
  'bat-tu': () => import('./pages/battu.js'),
  'than-so': () => import('./pages/thanso.js'),
  'chi-tay': () => import('./pages/chitay.js'),
  'phong-thuy': () => import('./pages/phongthuy.js'),
  'tinh-duyen': () => import('./pages/tinhduyen.js'),
  'ho-so': () => import('./pages/hoso.js'),
};
const NAV_OF = { '': 'home', lich: 'lich', ngay: 'lich', 'tu-vi': 'tuvi', 'ho-so': 'hoso', 'bat-tu': 'more', 'than-so': 'more', 'chi-tay': 'more', 'phong-thuy': 'more', 'tinh-duyen': 'more' };

function renderNav() {
  const items = [
    ['home', '#/', '☀️', 'Hôm nay'], ['lich', '#/lich', '📅', 'Lịch'], ['more', null, '✦', 'Xem bói'],
    ['tuvi', '#/tu-vi', '🌌', 'Tử vi'], ['hoso', '#/ho-so', '👤', 'Hồ sơ'],
  ];
  $('#nav').innerHTML = `<div class="nav__brand" aria-hidden="true">Huyền Cơ</div>` + items.map(([k, href, icon, label]) => href
    ? `<a class="nav__item" data-nav="${k}" href="${href}"><span class="nav__icon" aria-hidden="true">${icon}</span><span class="nav__label">${label}</span></a>`
    : `<button type="button" class="nav__item nav__item--more" data-nav="${k}" aria-haspopup="dialog"><span class="nav__icon" aria-hidden="true">${icon}</span><span class="nav__label">${label}</span></button>`).join('')
    + `<div class="nav__group">Xem bói</div>` + FEATURES.slice(3).map(f =>
      `<a class="nav__item nav__feat" data-feat="${f.href}" href="${f.href}"><span class="nav__icon" aria-hidden="true">${f.icon}</span><span class="nav__label">${f.label}</span></a>`).join('');
  $('[data-nav=more]').onclick = () => openSheet('Tất cả tính năng', featuresGrid());
}

function setTheme(t) {
  const html = document.documentElement;
  if (t === 'light') html.dataset.theme = 'light'; else html.dataset.theme = 'dark';
  const light = t === 'light';
  const b = $('#btnTheme');
  b.setAttribute('aria-label', light ? 'Chuyển chế độ tối' : 'Chuyển chế độ sáng');
  b.setAttribute('aria-pressed', String(light));
  b.innerHTML = light
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  $('meta[name=theme-color]').content = light ? '#fffdf8' : '#161038';
}
export function toggleTheme(force) {
  const next = force || (document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');
  store.pref.set('hc.theme', next); setTheme(next);
}

export function refreshAvatar() {
  const p = store.defaultProfile();
  const a = $('#btnProfile .avatar');
  if (p) { a.textContent = initial(p); a.style.borderColor = hanhColorVar(p); $('#btnProfile').setAttribute('aria-label', `Hồ sơ — ${p.ten || 'mặc định'}`); }
  else { a.textContent = '👤'; a.style.borderColor = ''; }
}

export function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, qs] = raw.split('?');
  const parts = path.split('/').filter(Boolean);
  return { name: parts[0] || '', args: parts.slice(1), query: new URLSearchParams(qs || '') };
}

let navDepth = 0;
async function route() {
  if (sheetIsOpen()) closeSheet();
  const r = parseHash();
  const main = $('#main');
  const loader = ROUTES[r.name];
  $$('#nav [data-nav]').forEach(a => { const on = a.dataset.nav === (NAV_OF[r.name] ?? ''); a.classList.toggle('is-active', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  $$('#nav [data-feat]').forEach(a => { const on = a.getAttribute('href') === '#/' + r.name; a.classList.toggle('is-active', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  $('#btnBack').hidden = r.name === '';
  const title = $('#appTitle');
  title.classList.toggle('is-logo', r.name === '');
  let mod;
  try { mod = loader ? await loader() : await import('./pages/notfound.js'); }
  catch (e) { console.error(e); mod = await import('./pages/notfound.js'); }
  main.innerHTML = '';
  let t;
  try { t = await mod.render(main, r) || 'Huyền Cơ'; }
  catch (e) {
    console.error(e);
    main.innerHTML = `<div class="page"><div class="note">Có lỗi khi hiển thị trang này. Bạn thử tải lại trang nhé.</div></div>`;
    t = 'Lỗi';
  }
  title.textContent = r.name === '' ? 'Huyền Cơ' : t;
  document.title = r.name === '' ? 'Huyền Cơ · Lịch vạn sự & Xem bói' : `${t} · Huyền Cơ`;
  if (!r.query.has('keep')) window.scrollTo(0, 0);
  const h1 = main.querySelector('h1');
  if (h1 && navDepth++ > 0) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
  refreshAvatar();
}

function init() {
  setLichMien(store.pref.get('hc.lichmien'));
  renderNav();
  initSheet();
  setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  $('#btnTheme').onclick = () => toggleTheme();
  let hasHistory = false;
  $('#btnBack').onclick = () => { if (hasHistory && history.length > 1) history.back(); else location.hash = '#/'; };
  window.addEventListener('hashchange', () => { hasHistory = true; route(); });
  $('#skip').onclick = e => { e.preventDefault(); $('#main').focus(); };
  // ẩn bottom nav khi bàn phím mở
  if (window.visualViewport) visualViewport.addEventListener('resize', () => {
    $('#nav').classList.toggle('is-hidden', innerWidth < 1024 && visualViewport.height < innerHeight * 0.75);
  });
  if (!store.storageOk()) toast('Không lưu được trên máy này. Thông tin sẽ mất khi đóng trang.');
  else { store.listProfiles(); if (store.loadErrors) toast('Một hồ sơ bị lỗi đã được bỏ qua'); }
  route();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
init();
export { esc };
