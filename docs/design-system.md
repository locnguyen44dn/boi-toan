# Huyền Cơ — Design System v1

> Người viết: Chuyên gia UI/UX · Phạm vi: toàn bộ giao diện web tĩnh (JS thuần, hash router, CSS thuần trong `css/`).
> Người dùng mục tiêu: người Việt 18–70 tuổi, chủ yếu dùng điện thoại, nhiều người lớn tuổi, không rành công nghệ.
> Màn chuẩn để thiết kế: **360×740** (Android phổ thông) và **390×844** (iPhone). Desktop: **1280×800**.

---

## 0. Nguyên tắc (áp cho mọi màn)

| # | Nguyên tắc | Quy định đo được |
|---|---|---|
| 1 | Dễ chạm | Mọi phần tử bấm được ≥ **44×44px** (kể cả ô lịch, chip, nút icon). Khoảng cách giữa 2 vùng chạm ≥ 4px. |
| 2 | Dễ đọc | Chữ thân **16px**, line-height 1.6. Chữ phụ tối thiểu **12px** (chỉ dùng cho ngày âm trong ô lịch, nhãn phụ trong lá số). Tương phản chữ ≥ **4.5:1** (đã kiểm ở §1.1). |
| 3 | Một hành động chính | Mỗi màn có tối đa **1** nút `.btn--primary`. |
| 4 | Tóm tắt trước, chi tiết sau | Mỗi kết quả mở đầu bằng **1 dòng kết luận + nhãn Tốt/TB/Xấu**, chi tiết nằm trong thẻ mở rộng (`<details>`). |
| 5 | Nhập 1 lần | Ngày sinh nhập qua **Form người dùng chung**, lưu hồ sơ, các màn sau tự điền. |
| 6 | Không chỉ dùng màu | Tốt/xấu luôn có **chữ + ký hiệu** (✓ / ! / ✕, ● / ○) bên cạnh màu. |
| 7 | Không tràn ngang | Ở 360px `document.documentElement.scrollWidth === 360`. |
| 8 | Chuyển động nhẹ | Tôn trọng `prefers-reduced-motion: reduce` (tắt sao lấp lánh, tắt trượt sheet). |
| 9 | Giọng văn | Tiếng Việt có dấu đầy đủ, xưng "bạn", ấm áp, không doạ dẫm (tránh "đại hung", "chết chóc" ở tiêu đề; dùng "nên thận trọng"). Mọi trang kết quả có dòng **"Thông tin mang tính tham khảo."** |

---

## 1. Design tokens (copy nguyên vào `css/tokens.css`)

### 1.1 Màu — mặc định TỐI, chế độ sáng bằng `[data-theme=light]` trên `<html>`

Tương phản đã đo (WCAG): chữ chính trên nền ≥ 12:1; `--text-3` ≥ 5.7:1; màu Tốt/TB/Xấu trên nền thẻ và trên nền nhãn (tint) ≥ 4.5:1 ở cả 2 chế độ.

```css
:root{
  color-scheme: dark;
  /* Nền & bề mặt — đêm tím chàm */
  --bg:        #0e0a24;
  --bg-2:      #161038;           /* app bar, bottom nav */
  --surface:   #1d1745;           /* thẻ */
  --surface-2: #282057;           /* thẻ lồng, ô lịch hover, input */
  --border:    #3a3170;
  --overlay:   rgb(6 4 18 / .64); /* nền mờ sau sheet */

  /* Chữ */
  --text:   #f4efe4;              /* 14.5:1 trên surface */
  --text-2: #cfc8e3;              /* phụ, 10.3:1 */
  --text-3: #a59dc2;              /* chú thích, ngày âm, 6.5:1 */

  /* Thương hiệu */
  --gold:        #e8c473;         /* vàng kim — nhấn, viền hôm nay, số lớn */
  --gold-strong: #f5d991;
  --on-gold:     #1a1300;         /* chữ trên nút vàng (11:1) */
  --son:         #ff7a66;         /* đỏ son — chữ nhấn, ngày lễ, Chủ nhật */
  --son-bg:      #c2412d;         /* nền nút/huy hiệu đỏ, chữ trắng 5.1:1 */
  --focus:       #f5d991;

  /* Trạng thái thống nhất toàn app */
  --tot: #5ad48a;  --tot-bg: color-mix(in srgb, var(--tot) 16%, var(--surface));
  --tb:  #f0c75a;  --tb-bg:  color-mix(in srgb, var(--tb)  16%, var(--surface));
  --xau: #ff8078;  --xau-bg: color-mix(in srgb, var(--xau) 16%, var(--surface));

  /* Ngũ hành */
  --kim:  #dfe3ea;  /* trắng bạc */
  --moc:  #5cc97f;  /* xanh lục */
  --thuy: #6aaeff;  /* xanh lam (nền tối không dùng đen) */
  --hoa:  #ff7c5c;  /* đỏ */
  --tho:  #dcab5e;  /* vàng nâu */

  /* Chữ */
  --font-body: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif;
  --font-head: "Noto Serif", Georgia, "Times New Roman", serif;
  --fs-12: .75rem;   --fs-14: .875rem; --fs-16: 1rem;    --fs-18: 1.125rem;
  --fs-20: 1.25rem;  --fs-24: 1.5rem;  --fs-30: 1.875rem; --fs-40: 2.5rem;
  --fs-display: clamp(3.5rem, 18vw, 5rem);   /* số ngày dương lớn ở Trang chủ */
  --lh-tight: 1.25;  --lh: 1.6;
  --fw-regular: 400; --fw-medium: 500; --fw-bold: 700;

  /* Khoảng cách (thang 4px) */
  --s-1: 4px; --s-2: 8px; --s-3: 12px; --s-4: 16px; --s-5: 24px; --s-6: 32px; --s-7: 48px; --s-8: 64px;
  --gutter: var(--s-4);            /* lề trái/phải màn hình mobile */

  /* Bo góc */
  --r-sm: 8px; --r-md: 12px; --r-lg: 20px; --r-xl: 28px; --r-pill: 999px;

  /* Bóng */
  --sh-1: 0 1px 2px rgb(0 0 0 / .35);
  --sh-2: 0 6px 20px rgb(0 0 0 / .35);
  --sh-3: 0 16px 48px rgb(0 0 0 / .5);
  --glow-gold: 0 0 0 1px rgb(232 196 115 / .35), 0 0 24px rgb(232 196 115 / .18);

  /* Kích thước cố định */
  --tap: 44px;
  --appbar-h: 56px;
  --nav-h: 64px;                   /* bottom nav, cộng thêm safe-area */
  --content-max: 720px;            /* trang đọc kết quả */
  --wide-max: 1080px;              /* lịch, lá số trên desktop */

  /* Chuyển động */
  --dur-1: 120ms; --dur-2: 220ms; --dur-3: 320ms;
  --ease: cubic-bezier(.2,.8,.2,1);

  /* Lớp */
  --z-nav: 20; --z-appbar: 30; --z-sheet: 50; --z-toast: 60;
}

[data-theme=light]{
  color-scheme: light;
  --bg:        #f8f4ea;   /* giấy dó */
  --bg-2:      #fffdf8;
  --surface:   #ffffff;
  --surface-2: #f1ebdc;
  --border:    #ddd3bd;
  --overlay:   rgb(30 24 56 / .45);

  --text:   #1e1838;
  --text-2: #433c60;
  --text-3: #5e5679;      /* 5.7:1 trên surface-2 */

  --gold:        #835e0c; /* dùng làm CHỮ/viền; 5.9:1 */
  --gold-strong: #6b4c07;
  --on-gold:     #ffffff; /* nút primary nền --gold, chữ trắng 5.9:1 */
  --son:         #b3321e;
  --son-bg:      #b3321e;
  --focus:       #6b4c07;

  --tot: #18723a;
  --tb:  #875900;
  --xau: #b42318;
  --tot-bg: color-mix(in srgb, var(--tot) 12%, var(--surface));
  --tb-bg:  color-mix(in srgb, var(--tb)  12%, var(--surface));
  --xau-bg: color-mix(in srgb, var(--xau) 12%, var(--surface));

  --kim:  #58626f;
  --moc:  #28713f;
  --thuy: #1f5fbf;
  --hoa:  #b53a1a;
  --tho:  #7f5a1c;

  --sh-1: 0 1px 2px rgb(60 40 10 / .08);
  --sh-2: 0 6px 20px rgb(60 40 10 / .10);
  --sh-3: 0 16px 48px rgb(60 40 10 / .18);
  --glow-gold: 0 0 0 1px rgb(131 94 12 / .30);
}
```

> Fallback `color-mix`: trình duyệt cũ (iOS < 16.2) — khai báo trước một giá trị cứng, vd `--tot-bg: #22344a;` rồi mới `color-mix(...)` trong `@supports (color: color-mix(in srgb, red, blue))`.

### 1.2 Font

- **Thân**: font hệ thống (`--font-body`) — đọc tiếng Việt tốt trên iOS (SF), Android (Roboto), Windows (Segoe UI), không tốn tải.
- **Tiêu đề / số lớn / tên sao**: **Noto Serif** (Google Fonts, hỗ trợ đầy đủ dấu tiếng Việt chồng như "ỗ", "ữ", "ặ" — chọn thay cho Playfair Display vì Playfair có dấu chồng hẹp, khó đọc ở chữ nhỏ). Chỉ tải 2 độ đậm **600, 700**.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif:wght@600;700&display=swap" rel="stylesheet">
```

| Vai trò | Font | Cỡ | Đậm | Ghi chú |
|---|---|---|---|---|
| Số ngày dương (Trang chủ) | head | `--fs-display` | 700 | màu `--gold` |
| H1 tiêu đề màn | head | 24 (mobile) / 30 (≥768) | 700 | |
| H2 tiêu đề thẻ | head | 20 | 600 | |
| H3 / nhãn mục | body | 18 | 700 | |
| Thân | body | 16 | 400 | lh 1.6, tối đa ~68 ký tự/dòng |
| Chú thích | body | 14 | 400 | `--text-2` |
| Tối thiểu (ô lịch, lá số) | body | 12 | 500 | `--text-3` trở lên |

Không dùng chữ IN HOA cho câu dài (tiếng Việt in hoa khó đọc dấu); chỉ cho nhãn ≤ 2 từ (`.eyebrow`, letter-spacing .06em).

### 1.3 Lưới & breakpoint

| Breakpoint | Bố cục |
|---|---|
| < 600px (mặc định) | 1 cột, lề `--gutter` 16px; bottom nav; lưới tính năng **4 cột × 2 hàng** |
| ≥ 600px | lề 24px; thẻ kết quả có thể 2 cột; lưới tính năng 4 cột ô lớn hơn |
| ≥ 1024px | **Ẩn bottom nav**, hiện **sidebar trái 240px** (cùng mục + 8 tính năng); nội dung căn giữa `--content-max` (trang đọc) hoặc `--wide-max` (lịch, lá số); Lịch tháng: lưới + panel chi tiết ngày bên phải |

---

## 2. Kiến trúc thông tin

### 2.1 Sơ đồ màn hình

```
#/  Trang chủ (Hôm nay)
 ├─ thẻ Hôm nay ──────────────► #/ngay/YYYY-MM-DD  Chi tiết ngày
 ├─ lời chào theo hồ sơ ──────► #/ho-so (nếu chưa có hồ sơ)
 └─ lưới 8 tính năng
     ├─ 📅 Lịch vạn sự ───────► #/lich ──(chạm ô)──► #/ngay/…
     ├─ 🔍 Tìm ngày tốt ──────► #/lich?tim=1  (mở sẵn sheet Tìm ngày tốt)
     ├─ 🌌 Tử vi ─────────────► #/tu-vi  ──(chạm cung)──► sheet chi tiết cung
     ├─ ☯️ Bát tự ────────────► #/bat-tu
     ├─ 🔢 Thần số học ───────► #/than-so
     ├─ ✋ Chỉ tay ───────────► #/chi-tay (5 bước → kết quả)
     ├─ 🧭 Phong thủy ────────► #/phong-thuy
     └─ 💞 Tình duyên ────────► #/tinh-duyen
#/ho-so  Hồ sơ (danh sách người, mặc định, thêm/sửa/xoá)
#/…không tồn tại → màn 404 thân thiện
```

Quy ước route: query trong hash chỉ để mở trạng thái phụ (`?tim=1`, `?viec=cuoi-hoi&tu=2026-12-25&den=2027-01-24`, `?p=<profileId>`). Thiếu/ sai query → bỏ qua, không lỗi.

### 2.2 Bottom nav (mobile < 1024px) — 5 mục

```
┌───────────┬───────────┬───────────┬───────────┬───────────┐
│    ☀️     │    📅     │   ✦ ✦    │    🌌     │    👤     │
│  Hôm nay  │   Lịch    │  Xem bói  │   Tử vi   │   Hồ sơ   │
│    #/     │  #/lich   │ (mở sheet)│  #/tu-vi  │  #/ho-so  │
└───────────┴───────────┴───────────┴───────────┴───────────┘
```

- Cao 64px + `env(safe-area-inset-bottom)`; nền `--bg-2`, viền trên `--border`; mỗi mục ≥ 64×64 vùng chạm; icon 24px + nhãn 12px/500 (luôn có nhãn chữ, không chỉ icon).
- Mục đang ở: icon + chữ `--gold`, gạch trên 3px `--gold`, `aria-current="page"`.
- **"Xem bói"** (giữa) mở **sheet "Tất cả tính năng"** chứa đúng lưới 8 tính năng (component `.grid-features`, giống Trang chủ). Mục này **sáng** khi đang ở #/bat-tu, #/than-so, #/chi-tay, #/phong-thuy, #/tinh-duyen.
- #/ngay/… sáng mục "Lịch". Tử vi có mục riêng vì là tính năng sâu nhất, dùng nhiều nhất.
- Bottom nav ẩn khi bàn phím mở (`visualViewport.height < window.innerHeight * 0.75`) để không che input.
- Cách vào 8 tính năng: (1) lưới trên Trang chủ, (2) nút "Xem bói" ở bottom nav, (3) sidebar desktop. Tối đa **2 lần chạm** từ bất kỳ màn nào.

### 2.3 App bar (trên cùng, 56px, sticky)

```
┌──────────────────────────────────────────────┐
│ ‹  Tiêu đề màn                    ☾   (L)    │
└──────────────────────────────────────────────┘
```
- `‹` Quay lại (`aria-label="Quay lại"`, chỉ hiện ở màn con; về `history.back()`, nếu không có lịch sử → `#/`).
- Trang chủ: thay `‹ Tiêu đề` bằng logo chữ **"Huyền Cơ"** (Noto Serif 20/700, `--gold`).
- `☾/☀` đổi chế độ (`aria-label="Chuyển chế độ sáng"` / `"…tối"`, `aria-pressed`). Lưu `localStorage.theme`. Nếu chưa chọn, mặc định **tối** (không theo hệ thống — theo yêu cầu sản phẩm).
- `(L)` avatar chữ cái đầu người mặc định (vòng tròn 32px, viền màu ngũ hành mệnh) → #/ho-so. Chưa có hồ sơ: icon 👤.

---

## 3. Component dùng chung

### 3.1 Form người dùng chung `.pform` (quan trọng nhất)

Mục tiêu: **người đã có hồ sơ: 0 thao tác** (tự điền); **người mới: ≤ 6 lần chạm + gõ tên**.

**Trạng thái A — đã có hồ sơ mặc định (thu gọn):**
```
┌────────────────────────────────────────────┐
│ Xem cho                                     │
│ ( Lan ✓ ) ( Mẹ ) ( Anh Tuấn ) ( + Người mới )│  ← chip cuộn ngang
│ ─────────────────────────────────────────── │
│ Nguyễn Thị Lan · Nữ                    Sửa ›│
│ 12/03/1990 dương · 16/2 Canh Ngọ âm         │
│ Giờ Thìn (7–9h)                              │
│                                             │
│ [        Xem kết quả         ] ← primary    │
└────────────────────────────────────────────┘
```
Ở màn đã có kết quả, form thu thành 1 dòng `.pform__summary` "Xem cho: Lan ▾" trên đầu; đổi chip → kết quả **tự tính lại ngay** (không cần bấm nút).

**Trạng thái B — nhập mới (mở rộng):**
```
┌────────────────────────────────────────────┐
│ Họ và tên  (cần cho Thần số học)           │
│ [ Nguyễn Thị Lan                         ] │
│ Giới tính   [  Nam  |▌ Nữ ▐]               │  ← segmented 2 nút
│ Ngày sinh   [▌Dương▐|  Âm  ]               │  ← segmented
│ [ Ngày ▾ ] [ Tháng ▾ ] [ Năm ▾  ]          │  ← 3 <select>
│   ☐ Tháng nhuận   (chỉ hiện khi Âm + năm đó có tháng nhuận)│
│   ≈ Âm lịch: 16/2/Canh Ngọ    ← dòng đối chiếu sống, aria-live │
│ Giờ sinh   [▌Canh giờ▐| Giờ phút | Không rõ ]│
│ ┌────┬────┬────┬────┐                       │
│ │ Tý │Sửu │Dần │Mão │  mỗi chip ≥ 44px cao, │
│ │23–1│1–3 │3–5 │5–7 │  2 dòng: tên + giờ    │
│ ├────┼────┼────┼────┤                       │
│ │Thìn│ Tỵ │Ngọ │Mùi │                       │
│ ├────┼────┼────┼────┤                       │
│ │Thân│Dậu │Tuất│Hợi │                       │
│ └────┴────┴────┴────┘                       │
│ ☑ Lưu vào hồ sơ   ☐ Đặt làm mặc định       │
│ [        Xem kết quả         ]             │
└────────────────────────────────────────────┘
```

Quy tắc:
1. **Thứ tự trường cố định** ở mọi màn; màn nào không cần trường nào thì ẩn trường đó (vd Thần số không cần giờ, Phong thủy không cần tên). Trường "Họ tên" chỉ bắt buộc ở Thần số; nơi khác tuỳ chọn (dùng làm nhãn hồ sơ, mặc định "Tôi").
2. **Không dùng `<input type="date">`** cho ngày sinh:
   - iOS Safari: bánh xe ngày mặc định ở hôm nay, kéo về 1960 rất mỏi; định dạng hiển thị theo locale máy (có thể ra mm/dd).
   - Android Chrome: lịch tháng, muốn về năm 1965 phải chạm vào năm rồi cuộn dài; người lớn tuổi hay bỏ cuộc.
   - Không hỗ trợ âm lịch.
   → Dùng **3 `<select>` native** (iOS ra bánh xe, Android ra danh sách — cả hai quen tay): Ngày (1–31; khi Âm: 1–30), Tháng (1–12), Năm (1900–2100, **mặc định chọn sẵn 1990** để danh sách mở ra ở giữa; option hiển thị kèm can chi: "1990 · Canh Ngọ"). Kiểm tra ngày tồn tại khi đổi tháng/năm (31/4, 29/2 năm không nhuận, 30 âm của tháng thiếu) → báo lỗi tại chỗ, không tự sửa ngầm.
   - Cho phép **gõ nhanh** thay thế: link nhỏ "Gõ ngày" chuyển 3 select thành 1 `<input type="text" inputmode="numeric" autocomplete="bday" placeholder="dd/mm/yyyy" maxlength="10">`, tự chèn "/" khi gõ.
3. **Giờ phút**: `<input type="time">` (native ổn trên cả iOS/Android), tự quy đổi và hiển thị "→ giờ Thìn". **Không rõ**: ẩn lưới giờ, hiện ghi chú `.note`: "Một số kết quả (Tử vi, trụ giờ Bát tự) sẽ kém chính xác."
4. Mọi `input/select` cỡ chữ **16px** (tránh iOS tự phóng to), cao 48px, `label` luôn hiển thị phía trên (không dùng placeholder thay label).
5. Segmented control = `role="radiogroup"` với `<input type="radio">` thật; phím mũi tên chuyển được.
6. Lỗi: viền `--xau`, chữ lỗi 14px dưới trường kèm "✕", `aria-invalid="true"`, `aria-describedby`; nút "Xem kết quả" **không bị disable** — bấm thì cuộn + focus tới lỗi đầu tiên.
7. Bấm "Xem kết quả" → lưu (nếu tick) → cuộn mượt xuống `.result` và focus vào H2 kết quả.
8. **Tình duyên** dùng 2 form ở chế độ `.pform--compact` (chip hồ sơ + tóm tắt 1 dòng), nhãn "Người thứ nhất"/"Người thứ hai"; mặc định Người 1 = hồ sơ mặc định.

### 3.2 Thẻ `.card` và thẻ kết quả `.result-card`

```
┌──────────────────────────────────────────┐
│ CUNG MỆNH                     [✓ Tốt]     │ ← eyebrow + tag
│ Tử Vi – Thiên Phủ tọa Dần                  │ ← H2 (serif)
│ Tóm tắt 1 câu, tối đa 2 dòng…              │
│ ▸ Xem luận giải chi tiết                  │ ← <details><summary>
└──────────────────────────────────────────┘
```
Nền `--surface`, viền 1px `--border`, bo `--r-lg`, đệm 16px (≥600: 24px), cách nhau 12px. `<summary>` cao ≥ 44px, có mũi tên xoay 90° khi mở.

### 3.3 Nhãn Tốt / Trung bình / Xấu `.tag`

| Class | Chữ | Ký hiệu | Màu chữ | Nền |
|---|---|---|---|---|
| `.tag--tot` | Tốt / Hoàng đạo / Hợp | ✓ | `--tot` | `--tot-bg` |
| `.tag--tb` | Trung bình / Bình thường | ! | `--tb` | `--tb-bg` |
| `.tag--xau` | Xấu / Hắc đạo / Kỵ / Khắc | ✕ | `--xau` | `--xau-bg` |

Pill cao 28px (khi đứng riêng có thể bấm thì 44px), chữ 14/600. **Ngưỡng điểm thống nhất** (thang 10): **Tốt ≥ 7**, **TB 4 – 6.9**, **Xấu < 4**. Dùng cho điểm ngày, Tìm ngày tốt, Tình duyên.

Thang điểm `.meter`: thanh 10 đoạn (8px cao, bo pill), đoạn đầy màu theo nhãn + chữ "7,5/10" bên phải (dấu phẩy thập phân kiểu Việt).

### 3.4 Huy hiệu ngũ hành `.hanh`

`<span class="hanh hanh--moc">Mộc</span>` — chấm tròn 10px màu hành + chữ. Biến thể ký tự lớn `.hanh--lg` (chữ Hán/Việt 24px trong vòng tròn 40px viền màu hành). Không bao giờ chỉ dùng màu.

### 3.5 Bottom sheet `.sheet`

- `role="dialog" aria-modal="true" aria-labelledby`, có tay nắm 36×4px, nút "Đóng ✕" (44px) góc phải, tiêu đề H2.
- Mobile: trượt từ dưới, cao tối đa 88vh, cuộn trong; ≥1024: thành dialog giữa màn rộng 560px (hoặc panel phải với lịch).
- Đóng bằng: nút Đóng, chạm nền mờ, phím Esc, vuốt xuống > 80px. Khi mở: khoá cuộn `body`, bẫy focus, focus vào tiêu đề; khi đóng: trả focus về nút đã mở.
- Chuyển động `transform: translateY` 320ms `--ease`; reduced-motion: hiện ngay.

### 3.6 Ô lịch `.cal__day` — thiết kế ở 360px

Tính toán: 360 − 2×12 (lề lịch, dùng 12 thay 16 cho lịch) = 336px; 7 cột, gap 2px → **ô ≈ 46×56px** (≥ 44×44 ✓).

```
 ┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐
 │    25    │   │    26    │   │ ╔══════╗ │   │    1     │
 │   6/11   │   │   7/11   │   │ ║  27  ║ │   │  1/12 ◆  │ ← mùng 1: "1/12" vàng đậm
 │    ●     │   │    ○     │   │ ║ 8/11 ║ │   │    ●     │
 └──────────┘   └──────────┘   │ ╚══════╝ │   └──────────┘
   tốt            xấu          └──────────┘    mùng 1 + tốt
                               hôm nay (viền vàng)
```

| Phần | Quy định |
|---|---|
| Số dương | 18px/700, `--text`; Chủ nhật & ngày lễ dương: `--son`; ngày ngoài tháng: opacity .4, không chấm |
| Số âm | 12px/500, `--text-3`; **mùng 1** hiện "1/11" (ngày/tháng âm) chữ `--gold` 700; ngày khác chỉ hiện ngày âm "8" — *ngoại lệ*: ngày 15 hiện "15" bình thường. Tháng nhuận: "1/4N" |
| Chấm tốt/xấu | 6px, cách đáy 6px, căn giữa: **Tốt = ● đặc `--tot`**, **Xấu = ○ vòng 1.5px `--xau`**, Trung bình = không chấm. (hình dạng khác nhau ⇒ không chỉ dựa vào màu) |
| Lễ/Tết | dấu ◆ 6px `--son` góc trên phải; tên lễ hiện ở danh sách "Ngày lễ trong tháng" dưới lưới (không nhét chữ vào ô) |
| Hôm nay | viền 2px `--gold` bo `--r-sm`, nền `--surface-2` |
| Đang chọn | nền `--gold`, chữ `--on-gold` (cả số âm) |
| Chế độ "Âm" | đảo vai trò: số âm to 18px, số dương nhỏ 12px |
| Truy cập | mỗi ô là `<button>` với `aria-label="Thứ Sáu, 25 tháng 12 năm 2026, âm lịch 6 tháng 11 năm Bính Ngọ, ngày Hoàng đạo, Tốt"`; lưới `role="grid"`, phím mũi tên di chuyển |

Chú giải dưới lưới (`.cal__legend`): "● Ngày tốt · ○ Ngày xấu · ◆ Lễ, Tết · ▢ Hôm nay".
Tuần bắt đầu **Thứ Hai** (T2…CN), tiêu đề cột 12px/600.

### 3.7 Nút `.btn`

| Biến thể | Dùng | Kiểu |
|---|---|---|
| `.btn--primary` | 1/ màn | nền `--gold`, chữ `--on-gold`, cao 52px, rộng 100% trên mobile, bo `--r-pill`, 16/700 |
| `.btn--secondary` | phụ | viền 1.5px `--gold`, chữ `--gold`, nền trong |
| `.btn--ghost` | "Sửa", "Xem thêm" | chỉ chữ `--text-2`, gạch chân khi hover |
| `.btn--danger` | Xoá hồ sơ | chữ `--xau`, viền `--xau` |
| `.btn--icon` | ☾, ‹, ✕ | 44×44, bắt buộc `aria-label` |

Trạng thái: `:hover` sáng 6%; `:active` scale .98; `:focus-visible` outline 3px `--focus` offset 2px; `[disabled]` opacity .5 (hạn chế dùng).

### 3.8 Lưới tính năng `.grid-features`

4 cột × 2 hàng trên 360px (ô ~76×88px): icon emoji 28px trong vòng tròn 48px nền `--surface-2` + nhãn 13–14px/600 tối đa 2 dòng. Thứ tự cố định:
`📅 Lịch vạn sự · 🔍 Ngày tốt · 🌌 Tử vi · ☯️ Bát tự · 🔢 Thần số · ✋ Chỉ tay · 🧭 Phong thủy · 💞 Tình duyên`.

### 3.9 Khác
- `.toast` — thông báo ngắn (đã lưu, đã xoá + "Hoàn tác" 5 giây), `role="status"`, nằm trên bottom nav.
- `.empty` — trạng thái rỗng: emoji 48px + câu 1 dòng + 1 nút.
- `.note` — ghi chú/cảnh báo nhẹ (viền trái 3px `--tb`).
- `.disclaimer` — "Thông tin mang tính tham khảo." 14px `--text-3`, căn giữa, cuối mỗi trang kết quả.
- `.stepper` — "Bước 2/5" + thanh tiến trình (Chỉ tay).
- `.ring` — vòng điểm SVG (Tình duyên, số chủ đạo).
- `.skeleton` — khối xám nhấp nháy (chỉ hiện nếu tính > 300ms).

---

## 4. Bảng class CSS (BEM ngắn) — coder dùng thống nhất

Quy ước: `block`, `block__phan`, `block--bien-the`, trạng thái `is-*`. Tên tiếng Việt không dấu cho khái niệm chuyên môn. Không dùng id để style.

| Nhóm | Class | Mô tả |
|---|---|---|
| Khung | `.app`, `.appbar`, `.appbar__title`, `.appbar__back`, `.appbar__actions` | khung + thanh trên |
| | `.nav`, `.nav__item`, `.nav__icon`, `.nav__label`, `.nav__item.is-active` | bottom nav / sidebar (≥1024 dùng chung class, đổi bố cục) |
| | `.page`, `.page--wide`, `.page__title`, `.section`, `.section__title` | vùng nội dung |
| | `.stars` | lớp nền sao (`position:fixed; inset:0; pointer-events:none; z-index:-1`) |
| Thẻ | `.card`, `.card__eyebrow`, `.card__title`, `.card__body`, `.card--hero`, `.card--flat` | |
| | `.result`, `.result__summary`, `.result-card`, `.details` (style cho `<details>`) | |
| Nhãn | `.tag`, `.tag--tot`, `.tag--tb`, `.tag--xau`, `.tag--neutral` | |
| | `.hanh`, `.hanh--kim/--moc/--thuy/--hoa/--tho`, `.hanh--lg` | ngũ hành |
| | `.meter`, `.meter__seg`, `.meter__value` | thang điểm 10 |
| Nút | `.btn`, `.btn--primary/--secondary/--ghost/--danger/--icon`, `.btn--block` | |
| | `.chip`, `.chip.is-selected`, `.chips` (hàng cuộn ngang) | chip hồ sơ, việc cần xem |
| | `.seg`, `.seg__opt` | segmented control |
| Form | `.pform`, `.pform--compact`, `.pform__summary`, `.pform__profiles` | form người dùng chung |
| | `.field`, `.field__label`, `.field__input`, `.field__hint`, `.field__error`, `.field.is-invalid` | |
| | `.date3` (3 select), `.hours` (lưới 12 canh giờ), `.hours__opt` | |
| Lịch | `.cal`, `.cal__head` (tháng + ‹ ›), `.cal__dow`, `.cal__grid`, `.cal__day`, `.cal__solar`, `.cal__lunar`, `.cal__dot`, `.cal__legend`, `.cal__holiday` | |
| | `.cal__day.is-today/.is-selected/.is-out/.is-sun/.is-holiday/.is-lunar1`, `.cal__dot--tot/--xau` | |
| | `.day-hero` (khối ngày lớn), `.hours-grid` (12 giờ hoàng/hắc đạo), `.rank-list`, `.rank-item` | |
| Lá số | `.laso`, `.laso__cung`, `.laso__ten`, `.laso__chi`, `.laso__chinh`, `.laso__han`, `.laso__center`, `.laso__cung.is-menh/.is-than/.is-active/.is-tam-hop` | |
| Bát tự | `.tru-grid`, `.tru`, `.tru__label`, `.tru__thapthan`, `.tru__can`, `.tru__chi`, `.tru__tang`, `.tru.is-nhatchu`, `.bars`, `.bars__row` | |
| Thần số | `.num-hero`, `.num-grid` (chỉ số), `.pyth` (3×3), `.pyth__cell`, `.pyth__cell.is-empty`, `.arrows` | |
| Chỉ tay | `.stepper`, `.palm` (SVG), `.palm__line.is-active`, `.opt-cards`, `.opt-card`, `.opt-card.is-selected`, `.photo-ref` | |
| Phong thủy | `.compass`, `.compass__sector--tot/--xau`, `.compass__label`, `.dirs` (danh sách hướng) | |
| Tình duyên | `.ring`, `.ring__value`, `.criteria`, `.criteria__row` | |
| Hồ sơ | `.profile-list`, `.profile`, `.profile__avatar`, `.profile.is-default` | |
| Lớp phủ | `.sheet`, `.sheet__backdrop`, `.sheet__panel`, `.sheet__handle`, `.sheet__title`, `.sheet__close`, `.sheet.is-open` | |
| Phản hồi | `.toast`, `.empty`, `.note`, `.disclaimer`, `.skeleton`, `.error-page` | |
| Tiện ích | `.grid-features`, `.feature`, `.feature__icon`, `.feature__label`, `.row`, `.stack`, `.muted`, `.sr-only`, `.skip-link` | |

---

## 5. Hiệu ứng & icon

### 5.1 Nền sao (CSS thuần, không ảnh)

```css
.stars{position:fixed;inset:0;z-index:-1;pointer-events:none;background:
  radial-gradient(1200px 600px at 80% -10%, rgb(120 80 220 / .25), transparent 60%),
  radial-gradient(900px 500px at -10% 110%, rgb(232 196 115 / .10), transparent 60%),
  var(--bg);}
.stars::before,.stars::after{content:"";position:absolute;inset:0;background-repeat:repeat;}
.stars::before{ /* lớp sao nhỏ */
  background-image:
    radial-gradient(1px 1px at 20px 30px,#fff,transparent),
    radial-gradient(1px 1px at 120px 80px,#fff,transparent),
    radial-gradient(1.5px 1.5px at 200px 150px,#ffe9b0,transparent),
    radial-gradient(1px 1px at 300px 40px,#fff,transparent),
    radial-gradient(1px 1px at 60px 200px,#cfc8ff,transparent);
  background-size:340px 240px; opacity:.55; animation:twinkle 6s ease-in-out infinite alternate;}
.stars::after{ /* lớp sao lệch pha */
  background-image:
    radial-gradient(1px 1px at 90px 120px,#fff,transparent),
    radial-gradient(1.5px 1.5px at 250px 210px,#fff,transparent),
    radial-gradient(1px 1px at 170px 20px,#ffe9b0,transparent);
  background-size:280px 260px; opacity:.4; animation:twinkle 9s ease-in-out infinite alternate-reverse;}
@keyframes twinkle{from{opacity:.25}to{opacity:.7}}
[data-theme=light] .stars::before,[data-theme=light] .stars::after{display:none}
[data-theme=light] .stars{background:
  radial-gradient(900px 500px at 90% -10%, rgb(232 196 115 / .22), transparent 60%), var(--bg);}
@media (prefers-reduced-motion: reduce){
  .stars::before,.stars::after{animation:none}
  *,*::before,*::after{transition-duration:.01ms!important;animation-duration:.01ms!important}}
```
Chỉ animate `opacity` (GPU, không reflow). Không thêm canvas/JS cho sao.

### 5.2 Chuyển động khác
- Chuyển màn: nội dung `.page` fade-in + trượt 8px, 220ms.
- Vòng điểm `.ring` và số chủ đạo: vẽ stroke từ 0 → giá trị, 600ms, 1 lần.
- Không có hiệu ứng tự lặp nào khác ngoài nền sao.

### 5.3 Icon
- **Emoji** cho tính năng & bottom nav (☀️📅🌌☯️🔢✋🧭💞👤🔍) — luôn kèm nhãn chữ, đặt trong `<span aria-hidden="true">`.
- **SVG inline** (stroke 1.75, `currentColor`, 24×24) cho icon giao diện: ‹ quay lại, ✕ đóng, ☾/☀, ▾, ‹ › tháng, ⇄ đổi ngày, 📷. Không dùng thư viện icon.
- Minh hoạ lớn (bàn tay, la bàn, vòng điểm, lá số): SVG inline vẽ tay, dùng biến màu CSS.

---

## 6. Wireframe từng màn (mobile 360px)

> ⚠️ Mọi ngày âm, can chi, sao, cung, điểm số trong wireframe và ví dụ `aria-label` ở tài liệu này là **dữ liệu minh hoạ bố cục**, KHÔNG phải giá trị đúng — giá trị thật lấy từ module tính toán và do chuyên gia tử vi/phong thủy xác nhận.

### 6.1 Trang chủ `#/`

```
┌────────────────────────────────────┐
│ Huyền Cơ                    ☾  (L) │ appbar
├────────────────────────────────────┤
│ Chào Lan 🌙                         │ lời chào (H1 20px)
│ Năm cá nhân 7 · Màu may mắn hôm nay:│
│ (● Vàng) (● Nâu)  — hành Thổ        │ .hanh chip
├────────────────────────────────────┤
│ ┌ card--hero ────────────────────┐ │
│ │ Thứ Sáu · Tháng 12/2026        │ │
│ │        ╔══════╗                │ │
│ │        ║  25  ║  (display gold)│ │
│ │        ╚══════╝                │ │
│ │ Âm lịch: 6 tháng 11 (đủ)       │ │
│ │ Ngày Kỷ Mão · Th. Canh Tý ·    │ │
│ │ Năm Bính Ngọ                   │ │
│ │ [✓ Hoàng đạo] Trực Bình · Sao Tâm│ │
│ │ Điểm ngày ▰▰▰▰▰▰▰▱▱▱ 7/10 [Tốt]│ │
│ │ ── Giờ tốt ──                  │ │
│ │ (Tý 23–1)(Dần 3–5)(Mão 5–7)…   │ │ chips cuộn ngang
│ │ ✓ Nên: Cưới hỏi, xuất hành…    │ │
│ │ ✕ Kỵ:  Động thổ, an táng…      │ │
│ │ [ Xem chi tiết ngày  › ]       │ │ btn--secondary
│ └────────────────────────────────┘ │
│ ‹ Hôm qua        Ngày mai ›        │ btn--ghost
├────────────────────────────────────┤
│ Xem bói                             │
│ [📅][🔍][🌌][☯️]                     │ grid-features 4×2
│ [🔢][✋][🧭][💞]                     │
├────────────────────────────────────┤
│ Sắp tới: ◆ 01/01 Tết Dương lịch     │ 2 ngày lễ gần nhất
│ Thông tin mang tính tham khảo.      │
├────────────────────────────────────┤
│ ☀️Hôm nay 📅Lịch ✦Xem bói 🌌Tử vi 👤│ bottom nav
└────────────────────────────────────┘
```
- Chưa có hồ sơ: thay lời chào bằng thẻ `.empty` nhỏ: "Thêm ngày sinh để xem năm cá nhân và màu may mắn hôm nay" + `[Thêm hồ sơ]` (primary duy nhất của trang chủ trong trường hợp này).
- Có hồ sơ: trang chủ **không có** nút primary (thẻ hero là trọng tâm).
- Nếu tuổi người dùng xung ngày: thêm dòng `.note` "Ngày này xung tuổi Ngọ của bạn — nên thận trọng việc lớn."
- Desktop ≥1024: 2 cột — trái thẻ hero, phải lời chào + lưới tính năng + ngày lễ.

### 6.2 Lịch tháng `#/lich`

```
┌────────────────────────────────────┐
│ ‹ Lịch vạn sự            ⇄  ☾  (L) │ ⇄ = Đổi ngày (sheet)
├────────────────────────────────────┤
│ [ ‹ ]  Tháng 12 / 2026   [ › ]      │ cal__head; chạm tiêu đề → chọn tháng/năm
│        Th.11 – Th.12 Bính Ngọ (âm)  │
│ Hiển thị  [▌Dương▐|  Âm  ]  [Hôm nay]│
├────────────────────────────────────┤
│ T2  T3  T4  T5  T6  T7  CN          │
│ 30   1   2   3   4   5   6          │ ô 46×56
│ 21  22  23  24  25  26  27          │
│ ●   ○       ●   ●       ○           │
│ ... (6 hàng tối đa)                 │
│ ● Tốt  ○ Xấu  ◆ Lễ  ▢ Hôm nay       │ legend
├────────────────────────────────────┤
│ Ngày lễ trong tháng                 │
│ ◆ 22/12 Ngày QĐND · ◆ 25/12 Giáng sinh│
├────────────────────────────────────┤
│ [   🔍 Tìm ngày tốt   ]  primary    │ sticky trên bottom nav
└────────────────────────────────────┘
```
- Chạm ô → chuyển `#/ngay/2026-12-25` (mobile). Desktop: chạm ô → panel phải hiện tóm tắt ngày + link "Chi tiết".
- Vuốt ngang trên lưới = đổi tháng (bổ sung, nút ‹ › vẫn là cách chính).
- **Sheet Tìm ngày tốt** (`?tim=1`):
```
┌ Tìm ngày tốt ───────────────── ✕ ┐
│ Bạn định làm gì?                   │
│ (💍 Cưới hỏi)(🏗️ Động thổ)(🏪 Khai trương)│ chip chọn 1
│ (🚗 Xuất hành)(🏠 Nhập trạch)(✍️ Ký hợp đồng)│
│ Trong khoảng                       │
│ (30 ngày tới ✓)(3 tháng tới)(Tự chọn)│ Tự chọn → 2 ô ngày Từ/Đến
│ Theo tuổi: ( Lan ✓ )( Không )       │ loại ngày xung tuổi
│ [        Tìm ngày        ]          │
└────────────────────────────────────┘
```
  Kết quả (thay nội dung sheet, nút "‹ Đổi điều kiện"):
```
│ 8 ngày hợp Cưới hỏi · 25/12 – 24/01 │
│ ┌ 1 ─────────────────────────────┐ │
│ │ CN 03/01/2027 · 15/11 âm   [✓ Tốt]│
│ │ ▰▰▰▰▰▰▰▰▰▱ 9/10               │ │
│ │ Hoàng đạo, trực Thành, sao Phòng│ │
│ │ Giờ tốt: Tý, Sửu, Mão          │ │
│ └──────────────────── Xem ngày › ┘ │
│ ┌ 2 … ┐                             │
│ Không có ngày "Tốt" → hiện 3 ngày TB cao nhất + note │
```
- **Sheet Đổi ngày** (⇄): segmented Dương→Âm / Âm→Dương, `.date3`, kết quả lớn + can chi + nút "Mở ngày này".

### 6.3 Chi tiết ngày `#/ngay/YYYY-MM-DD`

```
┌────────────────────────────────────┐
│ ‹ Thứ Sáu, 25/12/2026        ☾ (L) │
├────────────────────────────────────┤
│ [‹ 24]        25        [26 ›]      │ day-hero, đổi ngày kề
│ Âm: 6/11 Bính Ngọ · Tiết Đông chí   │
│ Ngày Kỷ Mão · Th. Canh Tý · N. Bính Ngọ│
│ [✓ Hoàng đạo – Kim Quỹ] ▰▰▰▰▰▰▰ 7/10 │
├────────────────────────────────────┤
│ card: Trực & Sao                    │
│  Trực Bình [TB] · Sao Tâm [✕ Xấu]   │
│  ▸ ý nghĩa                          │
├────────────────────────────────────┤
│ card: 12 giờ trong ngày (hours-grid 3×4)│
│ ┌──────┬──────┬──────┐              │
│ │Tý ✓  │Sửu ✓ │Dần ✕ │ ✓=hoàng đạo  │
│ │23–1  │1–3   │3–5   │ nền tot-bg   │
│ ├──────┼──────┼──────┤              │
│ │ …    │      │      │              │
│ └──────┴──────┴──────┘              │
│ Giờ hiện tại được viền vàng         │
├────────────────────────────────────┤
│ card: Việc nên làm ✓ / Việc kỵ ✕    │ 2 danh sách tag
├────────────────────────────────────┤
│ card: Ngày kỵ                       │
│  [✕ Tam nương] [✕ Nguyệt kỵ] …      │ hoặc "Không phạm ngày kỵ ✓"
├────────────────────────────────────┤
│ card: Tuổi xung khắc                │
│  Xung: Dậu, … · Hợp: Hợi, Mùi       │
│  (Nếu có hồ sơ: "Tuổi Ngọ của bạn: Bình thường")│
├────────────────────────────────────┤
│ Thông tin mang tính tham khảo.      │
└────────────────────────────────────┘
```
Ngày sai định dạng / ngoài 1900–2100 → `.error-page` "Không tìm thấy ngày này" + [Về hôm nay].

### 6.4 Tử vi `#/tu-vi`

Bước 1: `.pform` (cần giới tính + giờ). Không rõ giờ → `.note` "Lá số Tử vi cần giờ sinh. Bạn có thể chọn canh giờ gần đúng nhất." (vẫn cho xem nếu chọn giờ; không tự giả định).

Bước 2 — lá số **lưới 4×4 truyền thống, chế độ thu gọn** ở 360px:
```
 336px / 4 = ~82px mỗi cột; ô cao 96px
┌────────┬────────┬────────┬────────┐
│PHU THÊ │HUYNH ĐỆ│ MỆNH ★ │PHỤ MẪU │  ← tên cung 11–12px/700 eyebrow
│ Tỵ  45 │ Ngọ 35 │ Mùi 5  │Thân 15 │  ← địa chi + số đại hạn
│Thái Âm │Tham Lang│Tử Vi  │Thiên Cơ│  ← chính tinh 13px/600 màu hành
│        │        │Thiên Phủ│       │    tối đa 2 dòng; "+3" phụ tinh tốt
├────────┼────────┴────────┼────────┤
│TỬ TỨC  │  Nguyễn Thị Lan  │PHÚC ĐỨC│
│Thìn 55 │  Âm Nữ · Canh Ngọ│Dậu 25  │
│ …      │  Mệnh: Lộ Bàng Thổ│       │
├────────┤  Cục: Thủy nhị cục├────────┤
│TÀI BẠCH│  Mệnh chủ · Thân chủ│ĐIỀN TRẠCH│
│Mão 65  │  16/2 âm · giờ Thìn│Tuất   │
├────────┼────────┬────────┼────────┤
│TẬT ÁCH │THIÊN DI│NÔ BỘC  │QUAN LỘC│
│ Dần    │ Sửu    │ Tý     │ Hợi    │
└────────┴────────┴────────┴────────┘
Vị trí cố định: hàng 1 Tỵ-Ngọ-Mùi-Thân; cột phải Dậu, Tuất; hàng 4 Hợi-Tý-Sửu-Dần (phải→trái); cột trái Mão, Thìn.
```
- Ô cung Mệnh: viền `--gold` + "★"; cung Thân: nhãn nhỏ "(Thân)".
- Chạm ô → ô `.is-active` + 3 ô tam phương tứ chính `.is-tam-hop` (viền vàng mờ) → mở **sheet chi tiết cung**: tên cung, địa chi, chính tinh (kèm miếu/vượng/đắc/hãm dạng tag), phụ tinh chia "Cát tinh" / "Sát tinh", vòng Tràng sinh, đại hạn/tiểu hạn, **luận giải** (tóm tắt 1 dòng + `<details>`). Trong sheet có ‹ › chuyển cung kề không cần đóng.
- Công tắc dưới lá số: `[▌Lưới▐| Danh sách ]` — Danh sách = 12 `.result-card` theo thứ tự Mệnh → Phụ Mẫu (dành cho người đọc bằng trình đọc màn hình/người lớn tuổi). Mặc định: Lưới.
- ≥768px: chế độ đầy đủ (ô 160×200, hiện toàn bộ sao, không cần sheet nhưng chạm vẫn mở chi tiết).
- Dưới lá số: thẻ "Tổng quan lá số" + 12 thẻ luận giải theo cung (thu gọn) + disclaimer.
- Lá số ≥ 360px không được co chữ < 11px; nếu chính tinh > 2 sao → hiện 2 + "+1".

### 6.5 Bát tự `#/bat-tu`

```
┌────────────────────────────────────┐
│ ‹ Bát tự (Tứ trụ)                   │
│ pform--compact: Xem cho Lan ▾       │
├────────────────────────────────────┤
│ Nhật chủ: Kỷ Thổ · Thân nhược [TB]  │ result__summary
│ Hỷ dụng: (● Hỏa)(● Thổ)  Kỵ: (● Mộc)│
├────────────────────────────────────┤
│ ┌Năm──┬Tháng─┬Ngày★┬Giờ──┐          │ tru-grid 4 cột ~80px
│ │Chính│Thương│Nhật │Thiên│ thập thần│ 12px
│ │ Ấn  │Quan  │ Chủ │Tài  │          │
│ │ CANH│ KỶ   │ KỶ  │ MẬU │ can 20px serif, màu hành
│ │ Kim+│ Thổ− │ Thổ−│ Thổ+│ hành + âm dương
│ │ NGỌ │ MÃO  │ MÃO │ THÌN│ chi 20px serif
│ │ Hỏa │ Mộc  │ Mộc │ Thổ │
│ │─────│──────│─────│─────│          │
│ │Đinh │ Ất   │ Ất  │Mậu  │ tàng can 12px
│ │ Kỷ  │      │     │Ất Quý│ + thập thần 11–12px
│ │Lộ Bàng Thổ│…│…│…   │ nạp âm 12px │
│ └─────┴──────┴─────┴─────┘          │
│ Trụ Ngày (nhật chủ) viền vàng ★     │
├────────────────────────────────────┤
│ card: Ngũ hành trong lá số          │
│ Kim  ▰▰▱▱▱▱▱▱ 1 (12%)              │ bars: nhãn chữ + số + %
│ Mộc  ▰▰▰▰▰▰▱▱ 3 (38%)              │ màu thanh = màu hành
│ Thủy ▱▱▱▱▱▱▱▱ 0 — thiếu  [!]       │
│ Hỏa  ▰▰▱▱▱▱▱▱ 1                    │
│ Thổ  ▰▰▰▰▰▱▱▱ 3                    │
├────────────────────────────────────┤
│ card: Luận ngắn (tính cách, sự nghiệp, │
│ sức khoẻ) — mỗi mục <details>       │
└────────────────────────────────────┘
```
Không rõ giờ: cột Giờ hiện "?" xám + chú thích "Chưa có giờ sinh — luận theo 3 trụ".

### 6.6 Thần số học `#/than-so`

```
┌────────────────────────────────────┐
│ ‹ Thần số học                       │
│ pform (Họ tên bắt buộc + ngày sinh) │
├────────────────────────────────────┤
│           ╭───────╮                 │
│           │   7   │  num-hero 96px  │ vòng vàng; số master 11/22/33
│           ╰───────╯  có huy hiệu "Số bậc thầy"
│     Số chủ đạo · Người tìm chân lý  │
│ Tóm tắt 1 câu…                      │
├────────────────────────────────────┤
│ num-grid 2 cột (ô 1:1, chạm mở chi tiết)│
│ ┌──────────┬──────────┐             │
│ │ Linh hồn │ Nhân cách│             │
│ │    3     │    4     │             │
│ ├──────────┼──────────┤             │
│ │ Sứ mệnh  │ Ngày sinh│             │
│ │    7     │    3     │             │
│ ├──────────┼──────────┤             │
│ │ Năm cá nhân 2026: 9 (nổi bật)│    │ ô rộng 2 cột
│ └─────────────────────┘             │
├────────────────────────────────────┤
│ Biểu đồ ngày sinh (pyth 3×3, ô 72px)│
│ ┌────┬────┬────┐                    │
│ │ 3  │ –  │ 9  │  bố cục cố định:   │
│ ├────┼────┼────┤  3 6 9 / 2 5 8 / 1 4 7│
│ │ 22 │ –  │ –  │  ô trống: "–" mờ   │
│ ├────┼────┼────┤                    │
│ │ 1  │ –  │ –  │                    │
│ └────┴────┴────┘                    │
│ Mũi tên: [✓ Mũi tên Kế hoạch 1-2-3] │
│          [! Thiếu mũi tên Ý chí 4-5-6]│
├────────────────────────────────────┤
│ Ý nghĩa từng chỉ số (<details>)     │
└────────────────────────────────────┘
```
Họ tên: chấp nhận có dấu, tự bỏ dấu khi tính; hiện dòng "Tên dùng để tính: NGUYEN THI LAN".

### 6.7 Chỉ tay `#/chi-tay` — trắc nghiệm có hình

```
Bước 0 (giới thiệu)
┌────────────────────────────────────┐
│ ‹ Xem chỉ tay                       │
│ [SVG bàn tay, 4 đường đánh số 1–4]  │
│ Nhìn lòng bàn tay của bạn và chọn   │
│ đặc điểm giống nhất ở mỗi bước.     │
│ Tay xem: [▌Tay trái▐| Tay phải ]     │ (gợi ý tay nào do chuyên gia nội dung chốt)
│ 📷 Mở ảnh tay để đối chiếu (tuỳ chọn)│ btn--ghost
│ Ảnh chỉ hiển thị trên máy bạn, không tải lên.│
│ [         Bắt đầu         ]         │
└────────────────────────────────────┘

Bước 1..5 (1 câu hỏi/màn)
┌────────────────────────────────────┐
│ Bước 2/5  ▰▰▰▱▱▱▱▱▱▱               │ stepper
│ Đường Trí đạo (đường trí tuệ)       │ H2
│ ┌──────────────┐  ← SVG bàn tay 200px, đường đang hỏi
│ │   ✋ (SVG)    │     tô --gold, dày 3px, nhấp nháy 1 lần;
│ └──────────────┘     đường khác --text-3 mờ
│ Đường này trên tay bạn trông thế nào?│
│ ┌───────────┐┌───────────┐          │ opt-cards 2 cột
│ │ ~~~~~~~   ││ ~~~       │          │ mỗi thẻ: mini SVG 64px + nhãn
│ │ Dài, thẳng││ Ngắn      │          │ ≥ 140×120px, role=radio
│ └───────────┘└───────────┘          │
│ ┌───────────┐┌───────────┐          │
│ │ ~~ ~~     ││ ~~~<      │          │
│ │ Đứt đoạn  ││ Chẻ nhánh │          │
│ └───────────┘└───────────┘          │
│ ( Cong xuống ) ( Không rõ / bỏ qua )│
│ [‹ Quay lại]      [  Tiếp theo  ›] │ primary; tự sang bước khi chọn? KHÔNG —
└────────────────────────────────────┘ chọn xong bấm Tiếp (tránh chạm nhầm)
```
Các bước: 1 Hình dáng bàn tay (Kim/Mộc/Thủy/Hỏa/Thổ — thẻ có hình dáng tay) · 2 Sinh đạo · 3 Trí đạo · 4 Tâm đạo (tình cảm) · 5 Định mệnh (có thể "Không có"). Đáp án lưu tạm `sessionStorage`; quay lại giữ lựa chọn.
- **Ảnh đối chiếu**: `<input type="file" accept="image/*">` (không ép `capture` để người dùng chọn thư viện hoặc camera) → `URL.createObjectURL`, hiện `.photo-ref` thu nhỏ góc trên (chạm để phóng to trong sheet), có nút "Xoá ảnh"; `revokeObjectURL` khi rời màn. Không lưu vào localStorage, không gửi mạng.
- Kết quả: tóm tắt 1 dòng + SVG bàn tay đã chọn + 5 `.result-card` (mỗi đường) + "Làm lại".

### 6.8 Phong thủy `#/phong-thuy`

```
┌────────────────────────────────────┐
│ ‹ Phong thủy                        │
│ pform--compact (cần năm sinh + giới tính)│
├────────────────────────────────────┤
│ Cung phi KHẢM · Đông tứ mệnh        │ summary
│ Mệnh nạp âm: Lộ Bàng Thổ (● Thổ)    │
├────────────────────────────────────┤
│ card: La bàn 8 hướng (SVG 280px)    │
│            Bắc                      │
│        ╱ Sinh Khí ╲                 │ 8 múi: tốt = tô --tot (đậm dần
│  TB  ╱   ✓ Tốt     ╲  ĐB            │ theo cấp: Sinh Khí > Thiên Y >
│     │  ┌──────┐    │                │ Diên Niên > Phục Vị), xấu = --xau
│ Tây │  │ KHẢM │    │ Đông           │ (Tuyệt Mệnh đậm nhất → Họa Hại)
│     │  └──────┘    │                │ mỗi múi có chữ hướng + tên + ✓/✕
│  TN  ╲   ✕ Ngũ Quỷ ╱  ĐN            │ Bắc luôn ở trên, có chữ "B" đỏ son
│        ╲  Nam    ╱                  │ chạm múi → sheet giải thích
├────────────────────────────────────┤
│ dirs: danh sách 8 hướng (bản chữ của la bàn)│
│ [✓] Đông Nam – Sinh Khí: tài lộc …  │
│ [✓] Đông – Thiên Y: sức khoẻ …      │
│ [✕] Tây Nam – Tuyệt Mệnh …          │
├────────────────────────────────────┤
│ card: Nên đặt                       │
│  🏠 Hướng nhà (cửa chính): ĐN, Đ    │
│  💼 Bàn làm việc: quay mặt hướng …  │
│  🛏️ Giường: đầu giường hướng …      │
├────────────────────────────────────┤
│ card: Hợp với bạn                   │
│  Màu: (● Vàng)(● Nâu)(● Đỏ) · Kỵ: (● Xanh lá)│
│  Số: 2, 5, 8 · Vật phẩm: thạch anh vàng…│
└────────────────────────────────────┘
```

### 6.9 Tình duyên `#/tinh-duyen`

```
┌────────────────────────────────────┐
│ ‹ Tình duyên                        │
│ Người thứ nhất  ( Lan ✓ )( + )      │ pform--compact
│ Lan · Nữ · 12/03/1990     Sửa ›     │
│              💞                     │
│ Người thứ hai   ( Tuấn )( + Nhập mới )│
│ [ form mở rộng nếu Nhập mới ]       │
│ [       Xem độ hợp        ]         │ primary
├────────────────────────────────────┤
│            ╭─────────╮              │ ring SVG 160px, stroke 12px
│           │  7,5/10  │              │ màu theo ngưỡng
│            ╰─────────╯              │
│          [✓ Khá hợp]                │
│ Tóm tắt 1–2 câu ấm áp               │
├────────────────────────────────────┤
│ criteria (mỗi hàng 1 card, mở rộng) │
│ Ngũ hành mệnh   Thổ – Kim  [✓ Sinh] │
│ Thiên can       Canh – Ất  [✓ Hợp]  │
│ Địa chi         Ngọ – Tý   [✕ Xung] │
│ Cung phi        Khảm – Ly  [✓ …]    │
│ Thần số         7 – 3      [TB]     │
│   ▸ Giải thích: …                   │
├────────────────────────────────────┤
│ "Điểm chỉ mang tính tham khảo; tình cảm │
│  bền vững cần sự thấu hiểu."        │
└────────────────────────────────────┘
```
Không cho so một người với chính họ (cùng hồ sơ → lỗi "Hãy chọn hai người khác nhau").

### 6.10 Hồ sơ `#/ho-so`

```
┌────────────────────────────────────┐
│ ‹ Hồ sơ                             │
│ 🔒 Dữ liệu chỉ lưu trên máy này.    │ note
├────────────────────────────────────┤
│ ┌ profile is-default ────────────┐ │
│ │ (L) Nguyễn Thị Lan  ★ Mặc định │ │ avatar viền màu hành mệnh
│ │     Nữ · 12/03/1990 · giờ Thìn │ │
│ │     Canh Ngọ · Lộ Bàng Thổ     │ │
│ │ [Sửa] [Xoá]                    │ │ ghost / danger (44px)
│ └────────────────────────────────┘ │
│ ┌ profile ───────────────────────┐ │
│ │ (M) Mẹ   [☆ Đặt mặc định]      │ │
│ │     Nữ · 16/2/1965 âm · không rõ giờ│
│ └────────────────────────────────┘ │
│ [      + Thêm người      ] primary  │
├────────────────────────────────────┤
│ Cài đặt: Chế độ [▌Tối▐| Sáng ]       │
│ Cỡ chữ  [ Chuẩn | Lớn ]  (Lớn = html font-size 112.5%)│
│ ▸ Sao lưu / Khôi phục (tải tệp JSON) │
│ ▸ Xoá toàn bộ dữ liệu                │
└────────────────────────────────────┘
```
- Thêm/Sửa: mở `.sheet` chứa `.pform` đầy đủ (ngày sinh nhập dương **hoặc** âm; lưu cả hai sau khi quy đổi; ô "Không rõ giờ").
- Xoá: dialog xác nhận "Xoá hồ sơ Mẹ? Không thể khôi phục." `[Huỷ] [Xoá]`, sau đó toast có "Hoàn tác" 5s.
- Xoá người mặc định → người đầu danh sách thành mặc định.
- Tối đa không giới hạn; > 8 người thì chip trong `.pform` cuộn ngang, có ô tìm.

### 6.11 Màn 404 / lỗi chung
`.error-page`: 🌫️ "Lạc vào sương mù rồi…" + "Trang bạn tìm không có." + `[Về trang chủ]`.

---

## 7. Trạng thái rỗng / lỗi / biên

| Tình huống | Hiển thị |
|---|---|
| Chưa có hồ sơ (lần đầu) | Trang chủ: thẻ mời thêm hồ sơ; các màn tính năng: `.pform` ở trạng thái B (nhập mới), "Lưu vào hồ sơ" tick sẵn + "Đặt làm mặc định" tick sẵn |
| Danh sách hồ sơ rỗng | `.empty`: 👤 "Chưa có ai. Thêm bạn và người thân để xem nhanh hơn." + [Thêm người] |
| Ngày không tồn tại (31/4, 29/2 năm thường, 30 âm tháng thiếu, tháng nhuận không có) | lỗi tại trường: "Tháng 4 chỉ có 30 ngày" / "Tháng 11 âm năm 2026 chỉ có 29 ngày" |
| Ngày sinh trong tương lai | "Ngày sinh không được sau hôm nay" |
| Ngoài phạm vi 1900–2100 | không có trong select; route `#/ngay/1800-01-01` → error-page |
| Thần số thiếu tên | "Hãy nhập họ tên để tính các chỉ số Linh hồn, Nhân cách, Sứ mệnh" (vẫn tính được Số chủ đạo, Ngày sinh, Năm cá nhân → hiện những chỉ số đó, chỉ số cần tên hiện "—") |
| Không rõ giờ | Tử vi: chặn + hướng dẫn chọn giờ gần đúng; Bát tự: 3 trụ; các tính năng khác không ảnh hưởng (không báo) |
| Tìm ngày tốt không có ngày Tốt | "Không có ngày Tốt trong khoảng này. Dưới đây là 3 ngày khá nhất — hoặc mở rộng khoảng thời gian." + [3 tháng tới] |
| localStorage bị chặn (ẩn danh / Safari chặn) | toast 1 lần: "Không lưu được trên máy này. Thông tin sẽ mất khi đóng trang." — app vẫn chạy bằng bộ nhớ tạm |
| Dữ liệu hồ sơ hỏng (JSON lỗi) | bỏ qua bản lỗi, toast "Một hồ sơ bị lỗi đã được bỏ qua" — không trắng trang |
| Lỗi JS bất ngờ khi tính | thẻ `.note` trong vùng kết quả: "Có lỗi khi tính toán. Bạn thử lại hoặc kiểm tra ngày sinh." — không mất form đã nhập |
| Font Google không tải được (offline) | rơi về Georgia/serif hệ thống, bố cục không vỡ (`display=swap`) |
| Ảnh chỉ tay không đọc được | "Không mở được ảnh này. Thử ảnh khác (JPG/PNG)." |

---

## 8. Truy cập & kỹ thuật bắt buộc

- `<html lang="vi" data-theme="dark">`; `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">` (không chặn zoom); `<meta name="theme-color">` cập nhật theo theme.
- `.skip-link` "Bỏ qua tới nội dung"; mỗi màn đúng **1 `<h1>`**; khi đổi route: cập nhật `document.title` = "Tên màn · Huyền Cơ" và chuyển focus tới `<h1>`.
- Vùng kết quả `aria-live="polite"` cho dòng tóm tắt.
- `:focus-visible` rõ ở mọi phần tử tương tác; thứ tự tab theo thứ tự đọc.
- Padding đáy nội dung = `--nav-h + env(safe-area-inset-bottom) + 16px` để bottom nav không che.
- Hình SVG có `role="img"` + `<title>`; với la bàn, lá số, biểu đồ: luôn có **bản chữ tương đương** (danh sách) ngay bên dưới hoặc chế độ Danh sách.
- Chế độ "Cỡ chữ Lớn": `html{font-size:112.5%}` — mọi kích thước dùng `rem` (trừ ô lịch/ lá số dùng `rem` + kiểm tra không tràn).
- In ấn (`@media print`): ẩn nav, nền trắng, chữ đen — để in lá số.

---

## 9. Tiêu chí nghiệm thu (đo được — dùng khi REVIEW)

Viewport kiểm: 360×740, 390×844, 1280×800; cả 2 theme. Dùng Chrome headless + DevTools/console.

| # | Tiêu chí | Cách đo | Ngưỡng ĐẠT |
|---|---|---|---|
| A1 | Không tràn ngang | `document.documentElement.scrollWidth` trên mọi route ở 360px | `=== 360` |
| A2 | Vùng chạm | mọi `a, button, [role=button], input, select, summary, .cal__day, .chip` có `getBoundingClientRect()` | rộng & cao ≥ 44px (ngoại lệ: link trong đoạn văn) |
| A3 | Cỡ chữ thân | `getComputedStyle(p).fontSize` trong `.card__body` | ≥ 16px; không phần tử chữ nào < 12px (lá số ≥ 11px) |
| A4 | Input không bị zoom iOS | font-size của `input, select` | ≥ 16px |
| A5 | Tương phản | Lighthouse Accessibility / axe "color-contrast" | 0 lỗi, cả 2 theme |
| A6 | Lighthouse Accessibility | mobile | ≥ 95 |
| A7 | Lighthouse Performance | mobile, trang chủ | ≥ 90; tổng tải trang đầu ≤ 300 KB (không tính font); không ảnh raster trong nền |
| A8 | Font | đếm họ font tải về | ≤ 2 (hệ thống + Noto Serif 600/700) |
| A9 | Một nút chính | `document.querySelectorAll('.btn--primary:not([hidden])').length` mỗi màn (không tính sheet đóng) | ≤ 1 |
| A10 | Bottom nav | số `.nav__item` ở < 1024px; có nhãn chữ; `aria-current` đúng route | ≤ 5, 100% có nhãn, đúng |
| A11 | Tới tính năng | số lần chạm từ bất kỳ màn nào tới 1 trong 8 tính năng | ≤ 2 |
| A12 | Nhập mới nhanh | từ màn tính năng, người mới: chọn giới tính + 3 select + 1 canh giờ + bấm Xem | ≤ 6 chạm (không tính gõ tên) |
| A13 | Nhập 1 lần | sau khi lưu hồ sơ, mở tính năng khác | form tự điền, 0 trường phải nhập lại |
| A14 | Ô lịch 360px | kích thước `.cal__day` | ≥ 44×52px; hiện cả ngày dương + âm; mùng 1 dạng "d/m"; có chấm tốt (●) / xấu (○) và legend |
| A15 | Không chỉ màu | mọi `.tag`, chấm lịch, múi la bàn, giờ hoàng/hắc đạo | có chữ hoặc ký hiệu khác biệt hình dạng |
| A16 | Lá số 360px | 12 cung + ô trung tâm đọc được, không chữ chồng/cắt, chạm ô mở sheet chi tiết | ĐẠT bằng mắt + `scrollWidth` |
| A17 | Sheet | mở/đóng bằng nút, nền, Esc; focus vào sheet và trả về khi đóng; body không cuộn khi mở | 100% |
| A18 | Theme | mặc định tối khi chưa chọn; `[data-theme=light]` đổi toàn bộ; lưu qua reload | đúng cả 3 |
| A19 | Reduced motion | bật `prefers-reduced-motion` (CDP emulate) | không còn animation chạy (`document.getAnimations().length === 0` sau 1s) |
| A20 | Icon-only có nhãn | `button:not(:has(.nav__label, :not(svg,span[aria-hidden])))` (nút chỉ icon) | 100% có `aria-label` |
| A21 | Disclaimer | mọi route kết quả (tu-vi, bat-tu, than-so, chi-tay, phong-thuy, tinh-duyen, ngay, trang chủ) | có `.disclaimer` "Thông tin mang tính tham khảo." |
| A22 | Tiếng Việt | rà chữ hiển thị | 0 chữ không dấu ngoài mã/slug; 0 lỗi vỡ dấu font tiêu đề |
| A23 | Ảnh chỉ tay riêng tư | tab Network khi chọn ảnh | 0 request; không có khoá mới chứa dữ liệu ảnh trong localStorage |
| A24 | Lỗi nhập | nhập 31/04, 30/11 âm 2026 (nếu tháng thiếu), ngày tương lai | thông báo tiếng Việt tại trường, `aria-invalid`, không trắng trang |
| A25 | Route lạ | `#/abc`, `#/ngay/2026-13-45` | màn 404 thân thiện, có nút về trang chủ |
| A26 | Bàn phím | Tab qua toàn trang, Enter/Space kích hoạt, mũi tên trong lịch & segmented | đi được hết, focus luôn thấy |
| A27 | Desktop 1280 | bottom nav ẩn, có sidebar; nội dung đọc ≤ 720px | đúng |
| A28 | Nhất quán nhãn | ngưỡng Tốt ≥7 / TB 4–6.9 / Xấu <4 ở Điểm ngày, Tìm ngày tốt, Tình duyên | giống nhau |

Mức độ khi review: vi phạm A1, A2, A5, A13, A16, A23 = **cao**; A3, A4, A9–A12, A14, A15, A17–A21, A24–A26 = **vừa**; còn lại = **thấp**. **ĐẠT** khi 0 lỗi cao và ≤ 3 lỗi vừa.
