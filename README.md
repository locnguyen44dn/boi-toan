# Huyền Cơ — Lịch vạn sự & Xem bói

Web tĩnh, JavaScript thuần (ES modules), không cần build, không cần máy chủ riêng. Dữ liệu hồ sơ chỉ lưu trong trình duyệt (localStorage).

## Tính năng
| Màn | Nội dung |
|---|---|
| Hôm nay `#/` | Ngày dương/âm, can chi, hoàng đạo/hắc đạo, trực, sao 28 tú, giờ hoàng đạo, việc nên/kỵ, điểm ngày; năm cá nhân & màu may mắn theo hồ sơ |
| Lịch vạn sự `#/lich` | Lịch tháng (dương/âm, chấm tốt/xấu, lễ tết), Tìm ngày tốt theo việc + tuổi, đổi ngày âm ⇄ dương |
| Chi tiết ngày `#/ngay/YYYY-MM-DD` | 12 giờ hoàng/hắc đạo, tiết khí, ngày kỵ (Tam nương, Nguyệt kỵ, Dương công, Sát chủ, Thọ tử), tuổi xung/hợp |
| Tử vi `#/tu-vi` | Lá số 12 cung (14 chính tinh + phụ tinh, tứ hóa, Tuần, Triệt, tràng sinh, đại hạn), luận giải từng cung |
| Bát tự `#/bat-tu` | Tứ trụ theo tiết khí, tàng can, thập thần, ngũ hành, thân vượng/nhược, hỷ dụng, đại vận |
| Thần số học `#/than-so` | Số chủ đạo, linh hồn, nhân cách, sứ mệnh, ngày sinh, năm cá nhân, biểu đồ 3×3 + mũi tên |
| Chỉ tay `#/chi-tay` | Trắc nghiệm 5 bước có hình minh hoạ, ảnh đối chiếu chỉ xem trên máy |
| Phong thủy `#/phong-thuy` | Cung phi Bát trạch, la bàn 8 hướng, mệnh nạp âm, màu/số/vật phẩm hợp |
| Tình duyên `#/tinh-duyen` | Điểm hợp /10 theo 5 tiêu chí (mệnh, can, chi, cung phi, thiên mệnh) |
| Hồ sơ `#/ho-so` | Nhiều người, người mặc định, sao lưu/khôi phục, chế độ sáng/tối, cỡ chữ lớn |

## Chạy thử
```sh
npm start          # http://127.0.0.1:8765
npm test           # 112 ca kiểm thử phần tính toán (docs/quy-tac.md)
node tests/qa.mjs http://127.0.0.1:8765/ /tmp/hc-shots 360 740 dark   # chụp màn hình + kiểm tra giao diện
```

## Cấu trúc
- `js/engine/` — tính toán thuần (chạy được bằng node): `lunar.js` (âm lịch Hồ Ngọc Đức, can chi, tiết khí), `calendar.js`, `battu.js`, `tuvi.js`, `nguhanh.js`, `thanso.js`, `tinhduyen.js`
- `js/data/` — nội dung luận giải
- `js/pages/` — từng màn; `js/ui.js` (form người dùng chung, sheet, nhãn), `js/app.js` (router)
- `css/tokens.css`, `css/app.css` — theo `docs/design-system.md`
- `docs/quy-tac.md` — quy tắc chuẩn & ca kiểm thử (chuyên gia Tử vi – Phong thủy); `docs/design-system.md` (chuyên gia UI/UX)
- `.claude/agents/` — định nghĩa 2 agent chuyên gia

## Trường phái đã chọn
Âm lịch UTC+7 (trước 1968, miền Nam đến 6/1975: lịch múi +8 — áp dụng cho cả trang Lịch, ngày sinh; 1968–1975 chọn lịch miền Bắc/Nam) · giờ sinh lịch sử quy đổi về UTC+7 theo IANA tzdata (`js/engine/muigio.js`) · hoàng đạo theo tháng âm (nhuận như tháng chính) · trực theo tháng tiết khí (giờ giao tiết theo VSOP87 rút gọn, sai ≤ 1 phút) · Bát tự đổi năm tại Lập xuân, ngày đổi lúc 23h · Tử vi phái phổ biến VN, tháng nhuận như tháng thường · cung phi theo năm âm lịch · Thần số rút gọn từng phần, giữ 11/22/33.

Thông tin mang tính tham khảo – giải trí.
