// Thần số học Pythagoras.
export const boDau = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
const VAL = c => ((c.charCodeAt(0) - 65) % 9) + 1; // A=1..I=9, J=1..
const NGUYEN_AM = new Set(['A', 'E', 'I', 'O', 'U', 'Y']);
const MASTER = new Set([11, 22, 33]);

const digitSum = n => String(n).split('').reduce((a, b) => a + +b, 0);
export function rutGon(n, giuMaster = true) {
  while (n > 9 && !(giuMaster && MASTER.has(n))) n = digitSum(n);
  return n;
}

// Số chủ đạo: rút gọn ngày, tháng, năm riêng (giữ 11/22/33) rồi cộng, rút gọn lần cuối
export function soChuDao(d, m, y) {
  const tong = rutGon(d) + rutGon(m) + rutGon(digitSum(y));
  return { so: rutGon(tong), tong };
}

function chuCai(ten) {
  return boDau(ten).toUpperCase().replace(/[^A-Z]/g, '').split('');
}
export function chiSoTen(ten) {
  const cs = chuCai(ten);
  const all = cs.reduce((a, c) => a + VAL(c), 0);
  const nguyenAm = cs.filter(c => NGUYEN_AM.has(c)).reduce((a, c) => a + VAL(c), 0);
  const phuAm = all - nguyenAm;
  return { suMenh: rutGon(all), linhHon: rutGon(nguyenAm), nhanCach: rutGon(phuAm), soChu: cs.length };
}

export const namCaNhan = (d, m, nam) => rutGon(rutGon(d, false) + rutGon(m, false) + rutGon(digitSum(nam), false), false);
export const thangCaNhan = (nc, thang) => rutGon(nc + thang, false);

// Biểu đồ ngày sinh: đếm chữ số 1..9 trong ngày tháng năm sinh
export function bieuDo(d, m, y) {
  const s = `${d}${m}${y}`.replace(/0/g, '');
  const dem = Array(10).fill(0);
  for (const ch of s) dem[+ch]++;
  // các mũi tên (đủ 3 số / trống cả 3)
  const MUI_TEN = [
    [[1, 2, 3], 'Mũi tên Kế hoạch', 'Mũi tên Trí nhớ ngắn hạn'],
    [[4, 5, 6], 'Mũi tên Ý chí', 'Mũi tên Uất giận'],
    [[7, 8, 9], 'Mũi tên Hoạt động', 'Mũi tên Thụ động'],
    [[1, 4, 7], 'Mũi tên Thực tế', 'Mũi tên Thiếu trật tự'],
    [[2, 5, 8], 'Mũi tên Cân bằng cảm xúc', 'Mũi tên Nhạy cảm'],
    [[3, 6, 9], 'Mũi tên Trí tuệ', 'Mũi tên Trí nhớ kém'],
    [[1, 5, 9], 'Mũi tên Quyết tâm', 'Mũi tên Trì hoãn'],
    [[3, 5, 7], 'Mũi tên Tâm linh', 'Mũi tên Hoài nghi'],
  ];
  const muiTen = [];
  for (const [ns, du, trong] of MUI_TEN) {
    if (ns.every(n => dem[n] > 0)) muiTen.push({ ten: du, du: true });
    else if (ns.every(n => dem[n] === 0)) muiTen.push({ ten: trong, du: false });
  }
  return { dem, muiTen };
}

export function phanTich({ ten, d, m, y, namNay }) {
  const cd = soChuDao(d, m, y);
  const t = ten ? chiSoTen(ten) : null;
  const nc = namCaNhan(d, m, namNay);
  return {
    chuDao: cd.so, tong: cd.tong,
    ngaySinh: rutGon(d), thaiDo: rutGon(d + m, false),
    ...(t || {}), namCaNhan: nc,
    bieuDo: bieuDo(d, m, y),
  };
}
