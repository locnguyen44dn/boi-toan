# UX Review — Huyền Cơ (commit 814bf8f)

Người review: Chuyên gia UI/UX · Ngày: 25/12/2026
Cách kiểm: `tests/qa.mjs` (Chrome headless + CDP) ở 360×740, 390×844, 1280×800; chế độ tối và sáng; có hồ sơ mẫu và không có hồ sơ (`NOPROFILE=1`); bật reduced motion (`RM=1`). Kịch bản tương tác đã chạy: sheet Tìm ngày tốt (chọn việc → kết quả), sheet Đổi ngày, đổi hiển thị Dương/Âm, chạm cung tử vi → sheet, chỉ tay 5 bước → kết quả (kể cả bấm "Tiếp" khi chưa chọn), tình duyên 2 người (cả trường hợp chọn trùng một người), hồ sơ Thêm/Sửa/Xoá + Hoàn tác, nhập lỗi 31/04 và năm 2030, la bàn phong thủy, desktop có sidebar.

## Kết luận: **CHƯA ĐẠT**

Có 3 lỗi mức **cao** (1 lỗi chức năng của form chung, 2 lỗi đọc la bàn) và 6 lỗi mức **vừa**. Theo quy tắc ở design-system §9, muốn ĐẠT cần 0 lỗi cao và tối đa 3 lỗi vừa. Khung app nhìn chung tốt: bố cục, bottom nav, lịch tháng, tìm ngày tốt, chỉ tay và chế độ sáng đều chắc tay, thân thiện. Sửa hết lỗi cao và vừa bên dưới là ĐẠT; phần lớn chỉ cần sửa 1–3 dòng.

## Bảng vấn đề

| # | Vấn đề | Màn | Mức độ | Cách sửa cụ thể |
|---|---|---|---|---|
| 1 | **Form chung báo lỗi họ tên sai chỗ.** Ở màn không bắt buộc tên, bấm "Xem kết quả" với ô tên trống thì ô tên vẫn viền đỏ, hiện "✕ Hãy nhập họ tên để tính các chỉ số Linh hồn…" (câu này của Thần số học) và gắn `aria-invalid`. Bấm lần nữa thì lỗi tắt (cứ thế bật/tắt luân phiên). Nguyên nhân: `miss = o.requireTen && …` trả về `undefined` khi không có `requireTen`, mà `classList.toggle(x, undefined)` / `toggleAttribute(x, undefined)` lại hiểu là **đảo trạng thái**. Gặp ở Tử vi, Bát tự, Phong thủy, Tình duyên, Hồ sơ (Thêm/Sửa). | Form chung | **cao** (A24; người lớn tuổi sẽ tưởng phải nhập tên) | `js/ui.js` hàm `submit()`: `const miss = !!o.requireTen && !f.ten.value.trim();`. Nên rà các chỗ `toggle(..., expr)` khác và ép kiểu boolean luôn (dòng 262 `future` hiện đang đúng). |
| 2 | **Nhãn la bàn chồng lên nhau** ở múi Đông ("Đông" đè "✕ Lục Sát") và múi Tây ("Tây" đè "✓ Diên Niên"), không đọc được. Nguyên nhân: tên hướng và tên du niên chỉ được lệch nhau theo bán kính, nên ở múi nằm ngang hai dòng chữ có cùng toạ độ y. | Phong thủy | **cao** (A16/A15: không đọc được thông tin chính) | `js/pages/phongthuy.js` dòng 14–15: lấy tâm múi `const [mx,my] = pt(angle,(R+r)/2)`, đặt tên hướng ở `(mx, my-7)` và nhãn ở `(mx, my+9)`, tức là lệch **theo trục y màn hình** chứ không theo bán kính. |
| 3 | **Chữ trên la bàn tương phản thấp và quá nhỏ.** `fill-opacity` lên tới 0.8 ở múi mạnh nhất (Sinh Khí, Tuyệt Mệnh), chữ `--text` trên đó chỉ đạt khoảng 2.4–3.0:1 (tối) và 2.6–2.8:1 (sáng). `.compass__label` cỡ 10.5px, nhỏ hơn mức tối thiểu 12px. | Phong thủy | **cao** (A5) | `css/app.css` `.compass__label, .compass__dir`: `font-size:12px; paint-order:stroke; stroke:var(--bg); stroke-width:3px; stroke-linejoin:round;` (viền chữ). Hoặc giới hạn `fill-opacity` ≤ 0.5 ở `phongthuy.js` dòng 17 (`0.2 + RANK*0.3`) và giữ nguyên chữ. Kiểm lại cả 2 theme. |
| 4 | **Thuộc tính `hidden` bị CSS ghi đè.** (a) Trang chủ vẫn hiện nút "‹ Quay lại" (`#btnBack` có `hidden` nhưng `.btn` đặt `display:flex`; đo được `display:flex`, `hidden:true`). (b) Ô "☐ Tháng nhuận" luôn hiện kể cả khi đang chọn **Dương** (`.check{display:inline-flex}`). Mọi phần tử `[hidden]` có class tự đặt `display` khác đều có nguy cơ bị như vậy. | Toàn app, Form chung | vừa | `css/app.css` đầu file: `[hidden]{display:none !important}`. |
| 5 | **Ô chọn ngày sinh bị cắt chữ ở 360px**: "Ngày 3⌄" (mũi tên đè lên số), "1990 · Canh Ng…". Trong sheet Thêm người còn hẹp hơn vì card lồng trong sheet. | Form chung, Hồ sơ | vừa (A3/A14: người dùng không thấy rõ mình đã chọn gì) | `js/ui.js`: đổi nhãn option ngày thành chỉ số ("31"), năm thành "1990" (can chi đã có ở dòng `≈ Âm lịch` bên dưới; nếu muốn giữ thì để trong `label` của option chứ không để trong text). `css/app.css` `.date3`: `grid-template-columns: .8fr 1fr 1.4fr;` và `.date3 select{padding-right:28px}`. |
| 6 | **Toast quá hẹp**: "Đã xoá Trần Văn Tuấn" xuống 3 dòng, nút "Hoàn tác" cũng gãy 2 dòng. Lý do: `left:50%` + `translateX(-50%)` làm chiều rộng khả dụng chỉ còn 50% màn hình. | Hồ sơ (mọi toast) | vừa | `css/app.css` `.toast`: bỏ `left:50%; transform`; dùng `left:16px; right:16px; margin-inline:auto; width:fit-content; max-width:480px;` và `.toast button{white-space:nowrap}`. |
| 7 | **Tình duyên: Người thứ hai không được chọn sẵn, và chọn trùng được người thứ nhất** (sau đó mới báo "✕ Hãy chọn hai người khác nhau"). Đã có 2 hồ sơ mà màn vẫn trống, không có kết quả, lại không có nút chính nào hiện. | Tình duyên | vừa (A12/A13: thêm thao tác thừa) | `js/pages/tinhduyen.js` dòng 13: truyền `excludeId: A?.id` và tự chọn hồ sơ đầu tiên khác A (thêm tuỳ chọn `autoSelect:'other'` vào `pform`). Trong `pform` (`js/ui.js` hàm `render`), lọc bỏ chip có `id === o.excludeId`, và cập nhật lại khi A đổi. |
| 8 | **Sheet "Thêm người"/"Sửa" hiện hàng chip hồ sơ (Lan, Tuấn)** ngay dưới nhãn "NGƯỜI MỚI", trông như đang thêm cho chính Lan. Đó là card `.pform` lồng trong sheet: thừa viền, thừa lề, làm hẹp ô nhập (xem #5). | Hồ sơ | vừa | `js/pages/hoso.js` dòng 46: thêm tuỳ chọn `chips:false` cho `pform` (trong `js/ui.js` hàm `render`: không render `.pform__profiles` khi `o.chips===false`). `css/app.css`: `.sheet .pform{background:none;border:0;padding:0;box-shadow:none}`. |
| 9 | **Ký hiệu độ sáng sao trong lá số (M/V/Đ/B/H) không có chú giải**, và hay rơi lẻ một mình xuống dòng ("Phá Quân" / "H", "Thái" / "Dương M"). | Tử vi | vừa (A16) | `js/pages/tuvi.js`: thêm 1 dòng chú giải dưới lá số: "M miếu · V vượng · Đ đắc · B bình · H hãm". Bọc mỗi sao cùng ký hiệu của nó trong `<span class="laso__star">`, rồi `css/app.css` `.laso__star{white-space:nowrap; display:inline-block}`. |
| 10 | Chip "Giờ hoàng đạo" cuộn ngang và bị cắt ("Mão 5l"). Người lớn tuổi khó nhận ra là cuộn được. | Trang chủ, Chi tiết ngày | thấp | `js/pages/common.js` dòng 34: cho vùng chứa chip thêm class `chips--wrap` (chỉ 6 chip, xuống dòng vẫn gọn). |
| 11 | Hàng chip hồ sơ cuộn ngang không có dấu hiệu cuộn ("Trần Văn Tuấ…"). | Form chung | thấp | `css/app.css` `.chips:not(.chips--wrap){mask-image:linear-gradient(90deg,#000 85%,transparent)}`. |
| 12 | `.cal__grid` có `role="grid"` nhưng bên trong không có `row`/`gridcell`, axe sẽ báo `aria-required-children`. | Lịch tháng | thấp (A5/A6) | `js/pages/lich.js` dòng 69: đổi sang `role="group"` (đã có `aria-label` cho từng nút và điều hướng bằng phím mũi tên), hoặc bọc mỗi tuần trong `role="row"` và mỗi ô trong `role="gridcell"`. |
| 13 | Lịch trên desktop 1280: panel bên phải để trống cho tới khi chạm vào một ngày; nút "Đổi ngày" nằm bên trái còn "Tìm ngày tốt" lại căn giữa, hai nút lệch nhau. | Lịch tháng (desktop) | thấp (A27) | `js/pages/lich.js`: khi `wide.matches`, gọi `pick(hômNay)` ngay sau `draw()` lần đầu. `css/app.css` `@media(min-width:1024px)`: đưa `#btnDoi` và `.sticky-cta` vào cùng một `.row`, căn trái. |
| 14 | Ở chế độ hiển thị **Âm**, tiêu đề vẫn là "Tháng 12 / 2026" (dương), dòng âm vẫn nhỏ. | Lịch tháng | thấp | `js/pages/lich.js` (render `.cal__head`): khi xem theo Âm, đảo vị trí: dòng lớn là "Th.10 – Th.11 Bính Ngọ", dòng nhỏ là "Tháng 12/2026". |
| 15 | Sheet chi tiết cung che hết lá số, nên viền tam phương tứ chính không nhìn thấy dù nội dung sheet ghi "đã đánh dấu trên lá số". | Tử vi | thấp | Cho riêng sheet cung `max-height:55vh`, rồi `scrollIntoView({block:'start'})` lá số trước khi mở. Hoặc bỏ câu "(đã đánh dấu trên lá số)" trên mobile. |
| 16 | Thẻ hồ sơ thứ hai có 3 nút (Sửa · ☆ Đặt mặc định · Xoá), nút Xoá rơi xuống dòng riêng, không đều với thẻ đầu. | Hồ sơ | thấp | `css/app.css` `.profile__actions{display:flex;flex-wrap:wrap;gap:8px}`; đưa "Đặt mặc định" thành nút ☆ cạnh tên (`btn--icon`, `aria-label`). |
| 17 | Ngưỡng màu của từng tiêu chí Tình duyên dùng tỉ lệ 0.75/0.5, lệch với quy ước chung Tốt ≥ 7 / TB ≥ 4. | Tình duyên | thấp (A28) | `js/pages/tinhduyen.js`: `const m = mucDiem(t.diem / t.max * 10);`. |

## Đối chiếu tiêu chí ưu tiên

| Tiêu chí | Kết quả | Ghi chú |
|---|---|---|
| A1 không tràn ngang | ✅ | `scrollWidth` = 360 / 390 / 1280 ở mọi route, cả 2 theme |
| A2 vùng chạm ≥ 44 | ✅ | Chỉ bắt được `.chip--static` cao 36px, nhưng đó là `<span>` không bấm được (báo nhầm). Thẻ chỉ tay 160×120, ô lịch 46×56, nút trong sheet đều ≥ 44 |
| A9 ≤ 1 nút chính | ✅ | Mọi màn 0–1 nút |
| A10 bottom nav | ✅ | 5 mục, có nhãn chữ, `aria-current` đúng; "Xem bói" sáng khi ở 5 tính năng con; ẩn khi ≥ 1024 |
| A13 nhập 1 lần | ✅ | Có hồ sơ mặc định thì mọi màn tự tính ngay. Riêng Tình duyên chưa tự chọn người thứ hai (#7) |
| A14 ô lịch | ✅ | 46×56, có ngày dương và âm, mùng 1 dạng "1/11", ●/○/◆, có chú giải, viền vàng cho hôm nay |
| A15 không chỉ màu | ✅ | ✓/✕ ở nhãn, giờ, la bàn; ● đặc / ○ rỗng ở lịch |
| A16 lá số 360px | ⚠️ | Đúng vị trí 12 cung, ô trung tâm rõ, chạm mở sheet có ‹ › chuyển cung, có chế độ Danh sách. Còn #9 và #15 |
| A17 sheet | ✅ | Focus vào tiêu đề, khoá cuộn body, có Esc / nền mờ / nút ✕ / vuốt xuống, có bẫy focus |
| A18 theme | ✅ | Mặc định tối; sáng lưu qua reload; chế độ sáng đẹp, dễ đọc |
| A19 reduced motion | ✅ | `getAnimations()` = 0 khi bật RM (bình thường là 2) |
| A21 disclaimer | ✅ | Có ở mọi route kết quả |
| A24 lỗi nhập | ❌ | 31/04 → "Tháng 4/1990 chỉ có 30 ngày", năm 2030 → "không được sau hôm nay": đúng. Nhưng có lỗi tên giả (#1) |
| A25 route lạ | ✅ | `#/abc`, `#/ngay/2026-13-45` hiện màn sương mù thân thiện, có nút về trang chủ |
| A26 bàn phím | ⚠️ | Phím mũi tên chạy được trong lịch, sheet có bẫy focus; vướng role grid (#12) |
| A27 desktop | ✅ | Có sidebar, bottom nav ẩn, nội dung đọc ≤ 720px; còn panel lịch trống (#13) |
| Console | ✅ | 0 lỗi / cảnh báo ở mọi route và kịch bản |

## Cảm nhận tổng thể
- **Thẩm mỹ**: tông chàm + vàng kim sang, không u ám; thẻ hero ngày rất rõ, số ngày lớn dễ đọc từ xa; chế độ sáng "giấy dó" hợp người lớn tuổi.
- **Dễ thao tác**: bottom nav, lưới 8 tính năng, thẻ trắc nghiệm chỉ tay to và có hình, kết quả Tìm ngày tốt xếp hạng kèm thanh điểm đều rất dễ hiểu. Câu báo lỗi tiếng Việt rõ, giọng ấm.
- **Cần chú ý nhất**: form chung (#1, #4b, #5) là nơi người mới chạm vào đầu tiên, nên ưu tiên sửa trước; tiếp theo là la bàn (#2, #3).
- Ngoài phạm vi UI/UX: tính đúng của nội dung (hỷ dụng/kỵ thần của Bát tự, tên mũi tên Thần số, an sao Tử vi) cần chuyên gia tử vi xác nhận riêng.
