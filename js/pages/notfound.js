export function render(main) {
  main.innerHTML = `<div class="page error-page"><div class="empty__icon" aria-hidden="true">🌫️</div>
    <h1 class="page__title">Lạc vào sương mù rồi…</h1><p class="muted">Trang bạn tìm không có.</p>
    <a class="btn btn--primary" href="#/">Về trang chủ</a></div>`;
  return 'Không tìm thấy';
}
