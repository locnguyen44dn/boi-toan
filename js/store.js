// Lưu hồ sơ trên máy (localStorage), có dự phòng bộ nhớ tạm.
import { duongSangAm, amSangDuong } from './engine/muigio.js';

const KEY = 'hc.profiles', KEY_DEF = 'hc.default';
let mem = {}; let canStore = true;
try { localStorage.setItem('hc.t', '1'); localStorage.removeItem('hc.t'); } catch (e) { canStore = false; }
export const storageOk = () => canStore;
const get = k => { try { return canStore ? localStorage.getItem(k) : mem[k] ?? null; } catch (e) { return mem[k] ?? null; } };
const set = (k, v) => { try { if (canStore) localStorage.setItem(k, v); else mem[k] = v; } catch (e) { mem[k] = v; } };
const del = k => { try { if (canStore) localStorage.removeItem(k); } catch (e) {} delete mem[k]; };
export const pref = { get, set, del };

export let loadErrors = 0;
export function listProfiles() {
  loadErrors = 0;
  let arr = [];
  try { arr = JSON.parse(get(KEY) || '[]'); } catch (e) { loadErrors++; arr = []; }
  if (!Array.isArray(arr)) arr = [];
  return arr.filter(p => {
    const ok = p && p.id && Number.isInteger(p.d) && Number.isInteger(p.m) && Number.isInteger(p.y);
    if (!ok) loadErrors++;
    return ok;
  }).map(chuanHoaLich);
}
// Tính lại âm/dương theo lịch đúng thời kỳ (hồ sơ lưu từ bản cũ tính âm lịch theo múi giờ 7 cho mọi năm)
function chuanHoaLich(p) {
  try {
    if (p.loai === 'am' && p.lunar) {
      const r = amSangDuong(p.lunar.day, p.lunar.month, p.lunar.year, !!p.lunar.leap, p.noiSinh);
      if (r) [p.d, p.m, p.y] = r;
    }
    const lu = duongSangAm(p.d, p.m, p.y, p.noiSinh);
    p.lunar = { day: lu.day, month: lu.month, year: lu.year, leap: lu.leap };
  } catch (e) { /* giữ nguyên */ }
  return p;
}
const saveAll = arr => set(KEY, JSON.stringify(arr));
export function getProfile(id) { return listProfiles().find(p => p.id === id) || null; }
export function defaultProfile() {
  const all = listProfiles();
  return all.find(p => p.id === get(KEY_DEF)) || all[0] || null;
}
export const setDefault = id => set(KEY_DEF, id);
export function saveProfile(p, makeDefault = false) {
  const all = listProfiles();
  if (!p.id) p.id = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const i = all.findIndex(x => x.id === p.id);
  if (i >= 0) all[i] = p; else all.push(p);
  saveAll(all);
  if (makeDefault || all.length === 1) setDefault(p.id);
  return p;
}
export function removeProfile(id) {
  const all = listProfiles();
  const i = all.findIndex(x => x.id === id);
  if (i < 0) return null;
  const [p] = all.splice(i, 1);
  saveAll(all);
  if (get(KEY_DEF) === id) { if (all[0]) setDefault(all[0].id); else del(KEY_DEF); }
  return { p, i };
}
export function restoreProfile({ p, i }, wasDefault) {
  const all = listProfiles(); all.splice(i, 0, p); saveAll(all);
  if (wasDefault) setDefault(p.id);
}
export const exportData = () => JSON.stringify({ app: 'huyen-co', v: 1, profiles: listProfiles(), def: get(KEY_DEF) }, null, 2);
export function importData(text) {
  const o = JSON.parse(text);
  if (!o || !Array.isArray(o.profiles)) throw new Error('Tệp không hợp lệ');
  saveAll(o.profiles); if (o.def) setDefault(o.def);
  return o.profiles.length;
}
export function clearAll() { del(KEY); del(KEY_DEF); }

/**
 * Chuẩn hoá người: từ dữ liệu form → {ten, nam, d,m,y (dương), lunar, h, mi, coGio}
 * src: {ten, nam, loai:'duong'|'am', d,m,y, leap, gio:{h,mi}|null}
 */
export function makePerson(src) {
  let d = src.d, m = src.m, y = src.y, lunar;
  if (src.loai === 'am') {
    const r = amSangDuong(src.d, src.m, src.y, !!src.leap, src.noiSinh);
    if (!r) return null;
    [d, m, y] = r;
  }
  lunar = duongSangAm(d, m, y, src.noiSinh);
  return {
    id: src.id, ten: (src.ten || '').trim(), nam: !!src.nam, loai: src.loai || 'duong',
    d, m, y, lunar: { day: lunar.day, month: lunar.month, year: lunar.year, leap: lunar.leap },
    h: src.gio ? src.gio.h : null, mi: src.gio ? src.gio.mi : 0,
    gioKieu: src.gioKieu || (src.gio ? 'canh' : 'khong'),
    noiSinh: src.noiSinh || null, daQuyDoi: !!src.daQuyDoi,
  };
}
