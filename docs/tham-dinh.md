# Thẩm định Huyền Cơ — Giai đoạn 2 (commit 814bf8f)

Người thẩm định: chuyên gia Tử vi – Phong thủy – Lịch pháp (agent `chuyen-gia-tu-vi`). Chuẩn đối chiếu: `docs/quy-tac.md`.
Phạm vi: phần mà `tests/run.mjs` (96/96) **chưa** phủ. Tôi đã chạy lại engine bằng script riêng ngoài repo, so với các phép tự tính tay.

## Kết luận: **CHƯA ĐẠT** (phần tính toán lõi đúng; còn 5 lỗi logic/nội dung nhỏ, sửa nhanh)

Toàn bộ phần **tính toán** (vị trí sao, miếu hãm, đại hạn, đại vận, cung phi, màu hợp, tuổi xung, ngày lễ) đều **đúng**. 5 lỗi cần sửa nằm ở cách **chấm điểm ngày** và **nội dung hiển thị** (mục ❌ bên dưới). Sửa xong 5 mục ❌ thì xếp **ĐẠT**. Các mục ⚠️ là góp ý hoặc khác trường phái, không bắt buộc.

---

## A. Lỗi cần sửa (❌)

| # | Hạng mục | Kết quả app | Đúng theo quy tắc | Trạng thái | Cách sửa (file · hàm · quy tắc) |
|---|---|---|---|---|---|
| 1 | Câu miễn trừ | `disclaimer()` in "…Thông tin mang tính tham khảo." | Vai trò bắt buộc ghi **"mang tính tham khảo – giải trí"** | ❌ | `js/ui.js` · `disclaimer`: đổi đuôi thành `Thông tin mang tính tham khảo – giải trí, không thay thế tư vấn chuyên môn.` |
| 2 | Chấm điểm ngày phạm ngày kỵ nặng | 17/02/2026 (mùng 1 Tết, phạm **Thọ Tử**): `dayInfo.diem = 7.5`, xếp **Tốt**. `danhGiaViec(…,'cuoi-hoi', tuổi Ngọ)` = **8 – Tốt** | App tự mô tả Thọ Tử là "Trăm sự đều kỵ". Một ngày như vậy không thể xếp "Tốt", nhất là khi xem cho cưới hỏi | ❌ | `js/engine/calendar.js`: <br>• `dayInfo`: nếu `ky` có Thọ Tử hoặc Dương Công Kỵ Nhật → `diem = Math.min(diem, 6.5)` (tối đa mức Trung bình). <br>• `danhGiaViec`: Thọ Tử, Dương Công, Tam Nương (với cưới hỏi, khai trương, động thổ, xuất hành, nhập trạch) → chặn `diem10 ≤ 6.5`. <br>Thêm test: 17/02/2026 và 01/03/2026 → `muc !== 'tot'` |
| 3 | Sát Chủ Âm bị trừ điểm cho mọi việc | `danhGiaViec` trừ 4 điểm cho mọi việc khi phạm Sát Chủ Âm; `dayInfo` trừ 1.5 | Sát Chủ Âm chỉ kỵ **việc âm phần** (an táng, sửa mộ). Chính `mota` của app ghi vậy. VIEC hiện **không có** việc âm phần nào | ❌ | `calendar.js` · `danhGiaViec`: bỏ qua `k.ten === 'Sát Chủ Âm'` (trừ khi sau này thêm việc 'an-tang'). `dayInfo`: trừ 0.5 thay vì 1.5, hoặc không trừ. Test: 24/02/2026 (Kỷ Tỵ, 8/1 âm, chỉ phạm Sát Chủ Âm) → điểm cưới hỏi không bị trừ vì ngày kỵ |
| 4 | Nhãn "Ngũ hành ngày" | `js/pages/ngay.js`: `<dt>Ngũ hành ngày</dt><dd>${canChiNgay}</dd>` → in "Quý Dậu" | Ngũ hành ngày = **nạp âm** của can chi ngày (Quý Dậu → Kiếm Phong Kim) | ❌ | `ngay.js`: hiển thị `${canChiNgay} – ${napAm(can, chi).ten}` (`napAm` trong `engine/nguhanh.js`). Lưu ý: một trang lịch lớn ở VN ghi sai ngày này là "Thiên Thượng Hỏa", app đừng chép theo |
| 5 | Bát tự: cảnh báo sinh sát giờ giao tiết | Không có cảnh báo. `findSunLongitude` (công thức HNĐ, không hiệu chỉnh quang sai + chương động) cho giờ tiết **sớm 5–14 phút**: Lập Xuân 2026 ra 02:50 (thực tế ≈ 03:02 VN); Xuân phân 2026 ra 21:32 (thực tế 21:46) | `quy-tac.md` §3: sinh trong ±1 giờ quanh giờ giao tiết phải báo "sát giờ giao tiết" (trụ năm/tháng có thể khác) | ❌ | `engine/battu.js` · `lapBatTu`: tính `|t − tiết gần nhất|`, trả cờ `satTiet` nếu < 1/24 ngày. `pages/battu.js`: hiện note. Nên cộng thêm hiệu chỉnh `−0.00569 − 0.00478·sin Ω` (Ω = 125.04 − 1934.136·T) vào `sunLongitudeDeg` **chỉ cho Bát tự** (lịch ngày giữ nguyên HNĐ cho khớp test). Khi chưa có giờ sinh (`h == null`) mà ngày sinh trùng ngày giao tiết → cũng phải cảnh báo |

---

## B. Kết quả thẩm định từng mục

### 1. `js/engine/tuvi.js` + `js/pages/tuvi.js`
| Hạng mục | Kết quả app | Đúng theo quy tắc | Trạng thái | Ghi chú / cách sửa |
|---|---|---|---|---|
| Bảng `MIEU_HAM` 14 chính tinh | Khớp 14/14 dòng, 168/168 ô với `quy-tac.md` §9.5 | Thái Thứ Lang | ✅ | Các ô có dấu * vẫn là ⚠️ trường phái |
| Thiên Khôi/Việt | Giáp Mậu Sửu/Mùi; Ất Kỷ Tý/Thân; Bính Đinh Hợi/Dậu; Canh Tân Ngọ/Dần; Nhâm Quý Mão/Tỵ | §9.2 bước 13 | ✅ ⚠️ | Canh theo sách VN. Nên ghi trường phái vào disclaimer |
| Hỏa/Linh | Khởi [Dần,Tuất] [Sửu,Mão] [Mão,Tuất] [Dậu,Tuất]; thuận: Hỏa thuận, Linh nghịch | §9.2 bước 15 | ✅ ⚠️ | V01: Ngọ/Ngọ ✓; V03: Thân/Thân ✓ |
| Thiên Mã | Thân Tý Thìn→Dần; Dần Ngọ Tuất→Thân; Tỵ Dậu Sửu→Hợi; Hợi Mão Mùi→Tỵ (theo chi năm) | Đúng (Mã tại cung xung chi đầu tam hợp) | ✅ | V01 Dần, V03 Thân |
| Đào Hoa | Thân Tý Thìn→Dậu; Dần Ngọ Tuất→Mão; Tỵ Dậu Sửu→Ngọ; Hợi Mão Mùi→Tý | Đúng | ✅ | V01 Dậu, V03 Mão |
| Hồng Loan / Thiên Hỷ | `3 − chi năm` / đối cung | Hồng Loan khởi Mão tại Tý, đếm nghịch theo chi năm; Thiên Hỷ xung chiếu | ✅ | V01 Mão/Dậu; V03 (Ngọ) Dậu/Mão |
| Thái Tuế | Tại chi năm | Đúng | ✅ | |
| Tứ Hóa | Bảng khớp §9.4; tìm cả ở phụ tinh (Xương, Khúc, Tả, Hữu) | Đúng | ✅ | V03 Canh: Lộc@Hợi, Quyền@Tuất, Khoa@Mão, Kỵ@Dậu |
| Tràng Sinh | Thủy/Thổ→Thân, Mộc→Hợi, Kim→Tỵ, Hỏa→Dần; thuận/nghịch theo âm dương nam nữ | Đúng | ✅ | |
| Đại hạn | `cục + 10i` từ Mệnh, thuận/nghịch | Đúng | ✅ ⚠️ | Đây là **tuổi mụ (âm)**. Nên ghi "tuổi âm" trong `luanCung`/sheet để người dùng khỏi nhầm với tuổi thật |
| Sinh ≥ 23h | `pages/tuvi.js`: lấy âm lịch của **ngày dương +1**, giờ Tý | §9.1: ngày âm +1 | ✅ | Đúng cả khi qua năm: 16/02/2026 23:30 (29/12 Ất Tỵ) → 1/1 **Bính Ngọ**. ⚠️ Logic này nằm trong page nên không test được. Nên chuyển vào engine (`lapLaSoTuDuong(d,m,y,h,mi,nam)`) |
| Tháng nhuận | Dùng `lu.month` → tính như tháng chính; disclaimer có ghi | §9.1 | ✅ | |
| Vô chính diệu mượn xung chiếu | `cung[chi+6]` | Đúng tập quán VN | ✅ | |
| Tam phương tứ chính | chi, +4, +8, +6 | Đúng | ✅ | |
| Ngũ hành 14 sao (`data/tuvi.js`) | Tử Vi Thổ, Cơ Mộc, Dương Hỏa, Vũ Kim, Đồng Thủy, Liêm Hỏa, Phủ Thổ, Âm Thủy, Tham Thủy, Cự Thủy, Tướng Thủy, Lương Mộc, Sát Kim, Phá Thủy | Hệ VN | ✅ | (Hệ TQ: Tham Mộc, Lương Thổ, Sát Hỏa — không cần đổi) |
| Diễn giải sao/cung | Tích cực, có lời khuyên, không phán | | ✅ | Khôi "quý nhân nam", Việt "quý nhân nữ" là cách hiểu dân gian ⚠️. Chính xác hơn: Khôi = quý nhân dương (ban ngày), Việt = quý nhân âm |
| Tuần/Triệt | Chưa an | §9.2 ghi là tùy chọn | ⚠️ | Nên bổ sung ở phiên bản sau (người dùng VN hay hỏi) |

### 2. `js/engine/battu.js` (đại vận, hỷ dụng)
| Hạng mục | Kết quả app | Đúng theo quy tắc | Trạng thái | Ghi chú / cách sửa |
|---|---|---|---|---|
| Chiều đại vận | Theo can **năm Bát tự** (Lập Xuân): dương nam/âm nữ thuận | Đúng | ✅ | |
| Tuổi khởi vận | Số ngày đến tiết kế tiếp (thuận) hoặc tiết trước (nghịch), chia 3, làm tròn, tối thiểu 1 | Quy tắc "3 ngày = 1 năm" | ✅ | Đã kiểm: nam 15/05/1990 10:30 → thuận, khởi **7** (Mang chủng ≈ 06/06); nữ cùng giờ → nghịch, khởi **3** (Lập hạ 06/05). Nữ 03/02/1995 (Giáp, dương nữ) → nghịch, khởi **9**; nam 04/02/1995 20:00 (Ất, âm nam) → nghịch, khởi **1** |
| Can chi đại vận | Trụ tháng ±k | Đúng | ✅ | B01 nam: Nhâm Ngọ, Quý Mùi, Giáp Thân…; nữ: Canh Thìn, Kỷ Mão, Mậu Dần… |
| `findSunLongitude` lùi 35 ngày cho chiều nghịch | Tìm đúng tiết trước (mỗi kinh độ chỉ lặp 1 lần/năm) | Đúng | ✅ | |
| Hỷ dụng / kỵ thần khi Thân vượng / nhược | Vượng: Thực Thương, Tài, Quan (chọn 2 hành ít nhất); kỵ Ấn, Tỷ. Nhược: Ấn, Tỷ; kỵ Quan, Tài | §8.4 | ✅ | |
| Hỷ dụng khi **Trung hòa** | Lấy 2 hành ít nhất (bổ khuyết); kỵ = hành nhiều nhất | Bổ khuyết là cách đơn giản chấp nhận được | ⚠️ | Có ca mâu thuẫn: 01/01/2000 23:30 (Kỷ Thổ, 37%, gần nhược) → kỵ = **Thổ**, tức chính hành nhật chủ. Góp ý: nếu tỷ lệ < 43% thì loại `dmH` và `sinhRa(dmH)` khỏi kỵ thần. Nếu > 43% thì loại `sinh(dmH)`, `khac(dmH)`, `biKhac(dmH)` khỏi kỵ thần. Trường hợp loại hết thì ghi "không có kỵ thần rõ" |
| Tàng can Tỵ | `[Bính, Canh, Mậu]` | `quy-tac.md` ghi Bính, Mậu, Canh | ⚠️ | Hai thứ tự đều có trong sách (thứ tự chỉ ảnh hưởng hiển thị). Nên đồng bộ một thứ tự với tài liệu |
| Không có giờ sinh | Trụ tháng/năm tính lúc 12:00 | | ⚠️ | Gộp vào lỗi ❌5: cảnh báo khi ngày sinh trùng ngày giao tiết |
| Mục "Sức khoẻ" (`pages/battu.js`) | Hành thiếu → "nên chú ý cơ quan tương ứng (gan, tim…)" | Nguyên tắc 4: không phán bệnh tật | ⚠️ | Giọng đã nhẹ. Nên thêm "theo quan niệm Đông y cổ, chỉ để tham khảo, không thay thế khám bệnh" hoặc đổi tiêu đề thành "Cân bằng ngũ hành" |

### 3. `js/engine/calendar.js`
| Hạng mục | Kết quả app | Đúng theo quy tắc | Trạng thái | Ghi chú / cách sửa |
|---|---|---|---|---|
| `TRUC` nên/kỵ | Khớp §5 | | ✅ | Bế "nên an táng" có trong một số sách ⚠️ |
| `VIEC` trực hợp/kỵ | Cưới: Định, Thành, Khai, Mãn / kỵ Phá, Bế, Nguy, Trừ. Động thổ: kỵ Kiến ✓. Nhập trạch: kỵ Chấp ✓ | Hợp lý | ✅ | ⚠️ Xuất hành: nên thêm `Thu` vào `kyTruc` (theo §5, Thu kỵ xuất hành) |
| `tuoiXung` | Chi xung + can khắc hai chiều (vd Quý Dậu → Kỷ Mão, Đinh Mão) | "Thiên khắc địa xung" | ✅ | Một số lịch in 4 tuổi theo bảng riêng ⚠️. Cách của app nhất quán |
| `dayInfo.diem` | 5 ± 2 (thần) + loại trực ± 1 (tú) − 1.5×số ngày kỵ | | ❌ / ⚠️ | Xem lỗi ❌2 và ❌3. Phân bố năm 2026: Xấu 168 ngày, TB 105, Tốt 92. Gần nửa năm bị "Xấu" → ⚠️ nên đổi nhãn "Xấu" thành "Nên cân nhắc" cho đỡ hù |
| `danhGiaViec` | Hoàng đạo ±3, trực ±3, tú ±1, mỗi ngày kỵ −4, tuổi xung −4, hại −1, hợp +2, tháng 7 kiêng cưới −2 | | ❌ | Xem lỗi ❌2 và ❌3 |
| `leTet` dương lịch | Đủ ngày lễ chính | | ✅ ⚠️ | Có thể thêm: 3/2 (thành lập Đảng), 19/5, 27/7 (Thương binh – Liệt sĩ), 22/12 (QĐND) |
| `leTet` âm lịch | Tết, Rằm Giêng, Hàn thực 3/3, Giỗ Tổ 10/3, Phật đản 15/4, Đoan ngọ 5/5, Vu Lan 15/7, Trung thu 15/8, Trùng cửu 9/9, ông Táo 23/12, Giao thừa = ngày cuối tháng Chạp; bỏ qua tháng nhuận | Đúng | ✅ | Đã kiểm: 16/02/2026 (29/12, tháng thiếu) → "Giao thừa" |
| 28 tú, ngày kỵ, trực theo tiết | Đã có test | | ✅ | |
| Giờ hiện tại (`pages/ngay.js`) | `hourToChi(now.getHours())` theo giờ máy | | ⚠️ | Người dùng ở nước ngoài sẽ bị lệch. Nên quy về UTC+7: `(now.getUTCHours() + 7) % 24` |
| Can chi tháng trên hero | Theo tháng âm, còn trực theo tiết | Hai quy ước đã chọn trong §2/§5 | ⚠️ | Nên ghi chú nhỏ "trực tính theo tiết khí" để người dùng khỏi thấy lệch |

### 4. `js/engine/nguhanh.js`
| Hạng mục | Kết quả app | Đúng theo quy tắc | Trạng thái | Ghi chú / cách sửa |
|---|---|---|---|---|
| `quaiSo` | Công thức §10.1 | | ✅ | Đã có test F01–F06 |
| `mauHop` | Tương sinh = hành sinh mình; kỵ = hành khắc mình | Đúng | ✅ | Kim: hợp Vàng/Nâu; kỵ Đỏ/Hồng/Tím |
| `HANH_INFO.mau`, `huong`, `vat` | Đúng ngũ hành | | ✅ | |
| `HANH_INFO.so` | Mộc 3,4 · Hỏa 9 · Thổ 2,5,8 · Kim 6,7 · Thủy 1 | `quy-tac.md` §10.4 dùng **Hà Đồ** (Thủy 1,6; Hỏa 2,7; Mộc 3,8; Kim 4,9; Thổ 5,0) | ⚠️ | Đây là hệ **Lạc Thư/Cửu cung**, cũng rất phổ biến ở VN. Không bắt đổi, nhưng UI phải ghi "Con số theo Lạc Thư (cửu cung)" để nhất quán. Quy tắc §10.4 chấp nhận hệ này như một lựa chọn trường phái |
| `BAT_TRACH`, `cungPhiHop` | Khớp §10.2 | | ✅ | |
| `DU_NIEN_NGHIA['Tuyệt Mệnh']` | "Xấu nhất: hao tổn sức khoẻ, tài lộc — **tuyệt đối** tránh…" | Nguyên tắc 4: không hù dọa | ⚠️ | Đổi thành "Hướng kém nhất — nên tránh đặt cửa chính, giường ngủ; có thể đặt nhà vệ sinh, kho" |

### 5. Nội dung chữ
| File | Kết quả | Trạng thái | Ghi chú / cách sửa |
|---|---|---|---|
| `data/lich.js` THAN_NGHIA | Đúng (Kim Đường = Bảo Quang; Tư Mệnh tốt ban ngày; Kim Quỹ lợi sinh con) | ✅ | |
| `data/lich.js` TRUC_NGHIA | Khớp §5 | ✅ | |
| `data/lich.js` TU_NGHIA | 26/28 sao đúng | ⚠️ | **Tinh** (Nhật Mã): sách ghi tốt xây phòng mới, kỵ chôn cất, cưới gả → sửa thành "Hợp xây dựng nhỏ; kỵ cưới hỏi, an táng". **Mão** (Nhật Kê): sách ghi tốt xây dựng, kỵ chôn cất, cưới gả, trổ cửa → sửa thành "Hợp xây dựng; kỵ cưới hỏi, an táng, trổ cửa" |
| `engine/calendar.js` mô tả ngày kỵ | Đúng kiến thức; câu Nguyệt Kỵ đúng ca dao | ⚠️ | Dương Công "nên tránh mọi việc trọng đại" và Thọ Tử "Trăm sự đều kỵ" hơi nặng. Gợi ý: "…nên cân nhắc, ưu tiên chọn ngày khác cho việc lớn" |
| `data/tuvi.js` | Đúng, tích cực | ✅ | (Khôi/Việt xem mục 1) |
| `data/battu.js` NHAT_CHU, HANH_GOI_Y | Đúng hình tượng 10 can | ✅ | |
| `engine/battu.js` THAP_THAN_NGHIA | Đúng | ✅ | |
| `data/thanso.js` | Ý nghĩa số 1–9, 11, 22, 33 và năm cá nhân đúng; chỉ số Thái độ = ngày + tháng đúng | ✅ | |
| `engine/thanso.js` mũi tên biểu đồ | Tên các mũi tên đầy/trống đúng hệ Pythagoras (Kế hoạch, Ý chí, Hoạt động, Thực tế, Cân bằng cảm xúc, Trí tuệ, Quyết tâm, Tâm linh; trống: Uất giận, Thụ động, Hỗn loạn, Nhạy cảm, Trí nhớ kém, Trì hoãn, Hoài nghi) | ✅ | Mũi tên trống 1-2-3 không bao giờ xảy ra với năm 1900–2099 (năm luôn chứa 1 hoặc 2). Vô hại |
| `data/chitay.js` | Khớp §13. Có câu "Sinh đạo ngắn KHÔNG có nghĩa là đoản thọ" | ✅ | Rất tốt |
| `pages/phongthuy.js` gợi ý đặt nhà/bàn/giường/bếp/bàn thờ | Cửa chính Sinh Khí/Diên Niên ✓; bàn làm việc Sinh Khí/Phục Vị ✓; đầu giường Thiên Y/Diên Niên ✓; bếp "tọa hung hướng cát" ✓; bàn thờ Phục Vị/Diên Niên ✓ | ✅ | ⚠️ Nhà vệ sinh, kho: sách Bát trạch ưu tiên đặt ở **Tuyệt Mệnh / Ngũ Quỷ** ("lấy hung trấn hung"). Nên ghi "một trong 4 hướng xấu, tốt nhất Tuyệt Mệnh hoặc Ngũ Quỷ" |
| `engine/tinhduyen.js` | Đúng thang §11.3 (xung > hợp > hại/phá/hình; Tỵ–Thân, Dần–Hợi được 1.5); tự hình Thìn/Ngọ/Dậu/Hợi; lời chúc tích cực | ✅ | Nhóm thần số 1-5-7 / 2-4-8 / 3-6-9 đúng |

---

## C. Ca kiểm thử nên thêm vào `tests/` (tôi không sửa tests/)

| ID | Hàm | Đầu vào | Kỳ vọng |
|---|---|---|---|
| X01 | `lapLaSo` (V01) phụ tinh | 13/2 Giáp Tý, giờ Thìn, nam | Thiên Mã **Dần**, Đào Hoa **Dậu**, Hồng Loan **Mão**, Thiên Hỷ **Dậu**, Thái Tuế **Tý** |
| X02 | `lapLaSo` (V03) phụ tinh + Tứ hóa | 21/4 Canh Ngọ, giờ Tỵ, nữ | Thiên Mã **Thân**, Đào Hoa **Mão**, Hồng Loan **Dậu**, Thiên Hỷ **Mão**; Khôi **Ngọ**, Việt **Dần**; Hóa Lộc@**Hợi**, Quyền@**Tuất**, Khoa@**Mão**, Kỵ@**Dậu** |
| X03 | `MIEU_HAM` | — | Mỗi chuỗi dài 12 ký tự; khớp nguyên bảng §9.5 |
| X04 | Tử vi sinh 23h qua năm (sau khi chuyển logic vào engine) | 16/02/2026 23:30 | âm 1/1/**2026 Bính Ngọ**, giờ Tý |
| X05 | `lapBatTu` đại vận | nam 15/05/1990 10:30 | `thuan = true`, `tuoiKhoi = 7`, đại vận 1–3: Nhâm Ngọ, Quý Mùi, Giáp Thân |
| X06 | `lapBatTu` đại vận | nữ 15/05/1990 10:30 | `thuan = false`, `tuoiKhoi = 3`, đại vận: Canh Thìn, Kỷ Mão, Mậu Dần |
| X07 | `lapBatTu` đại vận | nữ 03/02/1995 14:00 | `thuan = false`, `tuoiKhoi = 9`, đại vận 1: Bính Tý |
| X08 | `lapBatTu` đại vận | nam 04/02/1995 20:00 | `thuan = false`, `tuoiKhoi = 1`, đại vận 1: Đinh Sửu |
| X09 | `lapBatTu` cờ sát tiết (sau sửa ❌5) | 04/02/2026 03:00 | `satTiet = true` |
| X10 | `dayInfo` (sau sửa ❌2) | 17/02/2026; 01/03/2026 | `muc !== 'tot'` |
| X11 | `danhGiaViec` (sau sửa ❌3) | 24/02/2026, 'cuoi-hoi' | Danh sách lý do không có "Phạm Sát Chủ Âm" |
| X12 | `tuoiXung` | ngày Quý Dậu; ngày Giáp Tý | [Kỷ Mão, Đinh Mão]; [Canh Ngọ, Mậu Ngọ] |
| X13 | `leTet` | 16/02/2026; 10/3 âm 2026; 15/7 nhuận (nếu có) | ['Giao thừa']; 'Giỗ Tổ Hùng Vương'; không có lễ |
| X14 | `leapMonthOf` | 2017, 2020, 2023, 2025, 2026, 2028, 2033 | 6, 4, 2, 6, 0, 5, 11 |
| X15 | `mauHop(Kim)` | 3 | tương sinh [Vàng, Nâu đất], kỵ [Đỏ, Hồng, Tím] |
| X16 | Disclaimer (sau sửa ❌1) | `disclaimer()` | chứa "tham khảo – giải trí" |
