# Huyền Cơ — Bộ quy tắc chuẩn & ca kiểm thử (Giai đoạn 1)

> Soạn bởi: chuyên gia Tử vi – Phong thủy – Lịch pháp (agent `chuyen-gia-tu-vi`).
> Mục đích: (1) coder lập trình đúng theo đây; (2) làm chuẩn để thẩm định sau.
> Ký hiệu: ✅ đã tự tính/đối chiếu chắc chắn · ⚠️ có dị biệt trường phái hoặc chưa chắc 100% (app phải theo **lựa chọn ghi ở đây**, cho phép đổi trong cài đặt nếu muốn).
> Mọi giá trị số trong file đã được tính lại bằng script node độc lập (thuật toán Hồ Ngọc Đức + Meeus) và đối chiếu một số mốc với lịch vạn niên VN trên mạng.
> **Miễn trừ bắt buộc trên UI:** "Nội dung mang tính tham khảo – giải trí, không thay thế tư vấn chuyên môn."

Quy ước chỉ số dùng xuyên suốt (coder dùng đúng thứ tự này):

| Chỉ số | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| CAN | Giáp | Ất | Bính | Đinh | Mậu | Kỷ | Canh | Tân | Nhâm | Quý | | |
| CHI | Tý | Sửu | Dần | Mão | Thìn | Tỵ | Ngọ | Mùi | Thân | Dậu | Tuất | Hợi |

- Ngũ hành Can: Giáp Ất Mộc · Bính Đinh Hỏa · Mậu Kỷ Thổ · Canh Tân Kim · Nhâm Quý Thủy. Can chẵn (0,2,4,6,8) = Dương, lẻ = Âm.
- Ngũ hành Chi (bản khí): Tý Thủy, Sửu Thổ, Dần Mộc, Mão Mộc, Thìn Thổ, Tỵ Hỏa, Ngọ Hỏa, Mùi Thổ, Thân Kim, Dậu Kim, Tuất Thổ, Hợi Thủy. Chi chẵn = Dương.
- Tương sinh: Mộc → Hỏa → Thổ → Kim → Thủy → Mộc. Tương khắc: Mộc khắc Thổ, Thổ khắc Thủy, Thủy khắc Hỏa, Hỏa khắc Kim, Kim khắc Mộc.
- Vị trí 60 hoa giáp: chỉ số `i` (0..59) thỏa `i%10 = can`, `i%12 = chi` (Giáp Tý = 0, Mậu Ngọ = 54, Quý Dậu = 9).

---

## 1. Âm lịch Việt Nam (thuật toán Hồ Ngọc Đức, UTC+7)

### 1.1 Quy tắc
| Quy tắc | Nội dung |
|---|---|
| Múi giờ | **UTC+7 cho mọi năm** (thuật toán HNĐ dùng `timeZone = 7`). Lịch TQ dùng UTC+8 → khác biệt. |
| Ngày đầu tháng | Ngày (theo giờ VN) chứa thời điểm **Sóc** (trăng mới, `NewMoon(k)`). |
| Tháng 11 âm | Tháng chứa **Đông chí** (kinh độ mặt trời 270°). |
| Năm nhuận | Nếu giữa hai tháng 11 âm liên tiếp có **13 tháng** (tức `b11 − a11 > 365` ngày) → năm có tháng nhuận. |
| Tháng nhuận | **Tháng đầu tiên** sau tháng 11 (của năm trước) mà **không chứa trung khí** nào (trung khí = kinh độ mặt trời bội số của 30°: Vũ thủy 330°, Xuân phân 0°, …, Đông chí 270°). Trong HNĐ: `getLeapMonthOffset` — tháng có `getSunLongitude(đầu tháng) == getSunLongitude(đầu tháng sau)`. Tháng nhuận mang **cùng số** với tháng liền trước. |
| Phạm vi tin cậy | 1900–2100 (khuyên giới hạn input UI ở đây). |
| Lỗi hay gặp | `lunar2solar(…, leap=1)` của HNĐ **không báo lỗi** nếu năm đó không nhuận (trả về tháng thường). Coder phải tự kiểm `leap` hợp lệ (tháng nhuận đúng là tháng đó) rồi mới chuyển. |
| Tháng đủ/thiếu | 30 hoặc 29 ngày = hiệu hai ngày Sóc liên tiếp; không có quy luật cố định. |

### 1.2 Khác biệt VN – TQ (do UTC+7 vs UTC+8) ✅ (đã tính bằng cả tz=7 và tz=8)
| Sự kiện | Việt Nam (UTC+7) | Trung Quốc (UTC+8) | Nguyên nhân |
|---|---|---|---|
| Tết Mậu Thân 1968 | 29/01/1968 | 30/01/1968 | Sóc rơi gần nửa đêm |
| Tết Ất Sửu 1985 | **21/01/1985** | 20/02/1985 | VN: 1984 không nhuận, 1985 nhuận **tháng 2**; TQ: 1984 nhuận **tháng 10** → lệch cả tháng |
| Ngày 28/12/1984 | 7/12 âm | 7/11 âm | hệ quả của dòng trên |
| Năm 1987 | nhuận **tháng 7** (từ 24/08/1987) | nhuận **tháng 6** | trung khí rơi sát nửa đêm |
| Tết Đinh Hợi 2007 | **17/02/2007** | 18/02/2007 | Sóc 17/02/2007 ≈ 23:15 giờ VN = 00:15 ngày 18 giờ Bắc Kinh |
| Tết Canh Tuất 2030 | **02/02/2030** | 03/02/2030 | Sóc sát nửa đêm |
| Nhuận 3 năm 2031 | bắt đầu 21/04/2031 (30 ngày) | bắt đầu 22/04/2031 | |

### 1.3 Ca kiểm thử — Tết Nguyên Đán (mùng 1 tháng Giêng) 2020→2030 (VN) ✅
| Năm âm | Can chi | Tết dương lịch |
|---|---|---|
| 2020 | Canh Tý | 25/01/2020 |
| 2021 | Tân Sửu | 12/02/2021 |
| 2022 | Nhâm Dần | 01/02/2022 |
| 2023 | Quý Mão | 22/01/2023 |
| 2024 | Giáp Thìn | 10/02/2024 |
| 2025 | Ất Tỵ | 29/01/2025 |
| 2026 | Bính Ngọ | 17/02/2026 |
| 2027 | Đinh Mùi | 06/02/2027 |
| 2028 | Mậu Thân | 26/01/2028 |
| 2029 | Kỷ Dậu | 13/02/2029 |
| 2030 | Canh Tuất | 02/02/2030 (TQ: 03/02) |

### 1.4 Ca kiểm thử — tháng nhuận (VN, UTC+7) ✅
> ⚠️ **Đính chính đề bài:** năm 2028 nhuận **tháng 5** (không phải tháng 6). Đã kiểm bằng duyệt từng ngày 1980–2040 ở cả UTC+7 và UTC+8.

| Năm âm | Tháng nhuận | Mùng 1 tháng nhuận (dương) | Số ngày |
|---|---|---|---|
| 2001 | 4 | 23/05/2001 | 29 |
| 2004 | 2 | 21/03/2004 | 29 |
| 2006 | 7 | 24/08/2006 | 29 |
| 2009 | 5 | 23/06/2009 | 29 |
| 2012 | 4 | 21/05/2012 | 29 |
| 2014 | 9 | 24/10/2014 | 29 |
| 2017 | 6 | 23/07/2017 | 30 |
| **2020** | **4** | 23/05/2020 | 29 |
| **2023** | **2** | 22/03/2023 | 29 |
| **2025** | **6** | 25/07/2025 | 29 |
| **2028** | **5** | 23/06/2028 | 29 |
| 2031 | 3 | 21/04/2031 | 30 |
| 2033 | 11 | 22/12/2033 | 29 |

Chuyển đổi mẫu (dương → âm, `d/m/năm`, N = nhuận):
| Dương lịch | Âm lịch |
|---|---|
| 01/01/2000 | 25/11/1999 (Kỷ Mão) |
| 15/05/1990 | 21/4/1990 |
| 23/05/2020 | 1/4N/2020 |
| 21/06/2020 | 1/5/2020 (tháng 5 thường, ngay sau nhuận 4) |
| 22/03/2023 | 1/2N/2023 |
| 20/04/2023 | 1/3/2023 |
| 25/07/2025 | 1/6N/2025 |
| 20/08/2025 | 27/6N/2025 |
| 23/06/2028 | 1/5N/2028 |
| 22/12/2033 | 1/11N/2033 |
| 25/12/2026 | 17/11/2026 (Bính Ngọ) |

---

## 2. Can chi

### 2.1 Công thức ✅
| Đối tượng | Công thức (chỉ số theo bảng quy ước) |
|---|---|
| Số ngày Julius | `jdFromDate(d,m,y)` của HNĐ: `a=⌊(14−m)/12⌋, y'=y+4800−a, m'=m+12a−3, JD=d+⌊(153m'+2)/5⌋+365y'+⌊y'/4⌋−⌊y'/100⌋+⌊y'/400⌋−32045` (lịch Gregory). |
| **Ngày** | `can = (JD + 9) % 10`, `chi = (JD + 1) % 12` |
| **Năm âm** Y | `can = (Y + 6) % 10`, `chi = (Y + 8) % 12` (1984 = Giáp Tý ✅). Dùng **năm âm lịch (theo Tết)** cho lịch, tử vi, tuổi; dùng **năm Lập Xuân** cho Bát tự (mục 8). |
| **Tháng âm** m (1..12) | `chi = (m + 1) % 12` (tháng Giêng = Dần). `can = (Y*12 + m + 3) % 10` ≡ **ngũ hổ độn**: can tháng Giêng = `(can_năm % 5)*2 + 2` |
| Tháng nhuận | ⚠️ Lịch VN thông dụng **dùng can chi của tháng chính cùng số** (app chọn vậy, ghi thêm chữ "nhuận"). |
| **Giờ** | `chi_giờ = ⌊(giờ + 1)/2⌋ % 12` (23:00–00:59 = Tý, 01:00–02:59 = Sửu, …). `can_giờ = ((can_ngày % 5)*2 + chi_giờ) % 10` ≡ **ngũ thử độn** |

Ngũ hổ độn (can tháng Giêng/Dần) & ngũ thử độn (can giờ Tý):
| Can năm / can ngày | Giáp, Kỷ | Ất, Canh | Bính, Tân | Đinh, Nhâm | Mậu, Quý |
|---|---|---|---|---|---|
| Tháng Giêng (Dần) | Bính Dần | Mậu Dần | Canh Dần | Nhâm Dần | Giáp Dần |
| Giờ Tý | Giáp Tý | Bính Tý | Mậu Tý | Canh Tý | Nhâm Tý |

**Giờ Tý & đổi ngày** ⚠️ trường phái. **App chọn:** từ **23:00 tính sang ngày hôm sau** (can chi ngày +1, ngày âm +1) cho **Bát tự và Tử vi**; lịch ngày (trang lịch) vẫn đổi ngày lúc 00:00. Trường phái "Tý sớm/Tý muộn" (giữ ngày, dùng can giờ của ngày sau) là tùy chọn nâng cao.
Giờ sinh dùng **giờ đồng hồ UTC+7**, không hiệu chỉnh giờ mặt trời thật (⚠️ ghi chú: miền Nam VN trước 1975 có giai đoạn dùng UTC+8 — app có thể nhắc người dùng).

### 2.2 Mốc kiểm thử (phép tính ghi rõ) ✅
**01/01/2000:** JD = 2451545. can = (2451545+9)%10 = 2451554 % 10 = 4 → **Mậu**; chi = 2451546 % 12 = 6 (vì 12×204295 = 2451540) → **Ngọ**. ⇒ **Mậu Ngọ** ✅ (khớp mốc chuẩn). Âm lịch 25/11 năm Kỷ Mão, tháng Bính Tý.

**25/12/2026:** a = ⌊(14−12)/12⌋ = 0; y' = 6826; m' = 9.
JD = 25 + ⌊(153·9+2)/5⌋ + 365·6826 + ⌊6826/4⌋ − ⌊6826/100⌋ + ⌊6826/400⌋ − 32045
= 25 + 275 + 2 491 490 + 1706 − 68 + 17 − 32 045 = **2 461 400**.
can = 2461409 % 10 = 9 → **Quý**; chi = 2461401 % 12 = 9 (12×205116 = 2461392) → **Dậu** ⇒ **Quý Dậu** ✅.
Kiểm chéo: 2461400 − 2451545 = 9855; 9855 % 60 = 15; Mậu Ngọ (54) + 15 = 69 % 60 = 9 = Quý Dậu ✅.
Âm lịch: **17/11 năm Bính Ngọ**, tháng **Canh Tý** (Bính → Canh Dần, tháng 11 = Canh + 10 → Canh), thứ Sáu.

---

## 3. 24 tiết khí

- Tiết khí thứ k bắt đầu khi **kinh độ hoàng đạo biểu kiến của Mặt Trời** = 15°·k. "**Tiết**" (12 cái, đổi tháng Bát tự) ở 315°, 345°, 15°, … ; "**Trung khí**" (12 cái, dùng xác định tháng nhuận) ở bội số 30°.
- Bát tự: **Lập Xuân (315°) đổi năm**; mỗi **Tiết** đổi tháng. Công thức: `chi_tháng = (2 + ⌊((λ − 315 + 360) % 360)/30⌋) % 12`, `can_tháng` theo ngũ hổ độn từ can **năm Lập Xuân**.
- Độ chính xác: công thức Meeus độ chính xác thấp (đã dùng) sai ±10–15 phút. ⚠️ Người sinh trong ±1 giờ quanh thời điểm giao tiết → UI cảnh báo "sát giờ giao tiết". Khuyên coder dùng bảng thời điểm tiết khí tính sẵn (1900–2100) bằng VSOP87 rút gọn, hoặc Meeus ch.25 + nutation (sai < 1 phút).
- ✅ **v1.3.0:** đã thay bằng VSOP87 rút gọn + chương động + quang sai + ΔT Espenak–Meeus (`js/engine/sun.js`). Đối chiếu 292 mốc USNO/HKO 1901–2099: sai trung bình 0,3′, tối đa 0,7′ (1901–2028), 1,7′ (2040–2099, do ΔT tương lai). Test S01–S03.
- ✅ **v1.4.0 — giờ sinh lịch sử:** quy đổi giờ đồng hồ → UTC+7 theo IANA tzdata (Phù Liễn +7:06:30 đến 5/1911; +8 từ 31/12/1942 23h; +9 từ 14/3/1945 23h; +7 từ 2/9/1945; +8 từ 1/4/1947; miền Bắc +7 từ 10/1954; miền Nam +7 từ 1/7/1955, +8 từ 31/12/1959 23h, +7 từ 13/6/1975). Âm lịch ngày sinh: múi +8 trước 1/1/1968 (miền Nam đến 12/6/1975), QĐ 121-CP. Hỏi nơi sinh khi 1/10/1954–12/6/1975. Chuyên gia thẩm định: (a)(b)(c) đạt; sửa lỗi "ngày 0" của `solarToLunar` (sóc sát nửa đêm). Test M01–M09.
- ✅ **v1.5.0 — trang Lịch năm cũ:** âm lịch, ngày giao tiết khí và trực tính theo múi lịch thời kỳ (`tzLich`); 1968–6/1975 có nút chọn lịch miền Bắc/Nam (lưu `hc.lichmien`). Test M10–M11.
- Lịch ngày: **tiết khí của ngày D** = tiết có thời điểm bắt đầu ≤ 24:00 ngày D (giờ VN), tức ngày giao tiết thuộc tiết mới.

| λ (°) | Tên | Loại | Ngày (≈) | Tháng chi (Bát tự) | Thời điểm 2026 (giờ VN, ±15′) | Ý nghĩa ngắn |
|---|---|---|---|---|---|---|
| 315 | Lập xuân | Tiết | 4–5/2 | **Dần** (đổi năm) | 04/02 02:55 | Bắt đầu mùa xuân |
| 330 | Vũ thủy | Trung khí | 18–19/2 | | 18/02 22:45 | Mưa ẩm |
| 345 | Kinh trập | Tiết | 5–6/3 | **Mão** | 05/03 20:49 | Sâu bọ thức giấc |
| 0 | Xuân phân | Trung khí | 20–21/3 | | 20/03 21:36 | Giữa xuân, ngày ≈ đêm |
| 15 | Thanh minh | Tiết | 4–5/4 | **Thìn** | 05/04 01:27 | Trời trong sáng (tảo mộ) |
| 30 | Cốc vũ | Trung khí | 20–21/4 | | 20/04 08:29 | Mưa rào, tốt cho lúa |
| 45 | Lập hạ | Tiết | 5–6/5 | **Tỵ** | 05/05 18:35 | Bắt đầu mùa hè |
| 60 | Tiểu mãn | Trung khí | 21–22/5 | | 21/05 07:28 | Lúa bắt đầu chắc hạt |
| 75 | Mang chủng | Tiết | 5–6/6 | **Ngọ** | 05/06 22:36 | Lúa trổ bông, gieo trồng |
| 90 | Hạ chí | Trung khí | 21–22/6 | | 21/06 15:19 | Giữa hè, ngày dài nhất |
| 105 | Tiểu thử | Tiết | 7–8/7 | **Mùi** | 07/07 08:49 | Nóng nhẹ |
| 120 | Đại thử | Trung khí | 22–23/7 | | 23/07 02:12 | Nóng oi nhất |
| 135 | Lập thu | Tiết | 7–8/8 | **Thân** | 07/08 18:39 | Bắt đầu mùa thu |
| 150 | Xử thử | Trung khí | 23–24/8 | | 23/08 09:21 | Hết nóng, mưa ngâu |
| 165 | Bạch lộ | Tiết | 7–8/9 | **Dậu** | 07/09 21:41 | Nắng nhạt, sương trắng |
| 180 | Thu phân | Trung khí | 22–23/9 | | 23/09 07:08 | Giữa thu, ngày ≈ đêm |
| 195 | Hàn lộ | Tiết | 8–9/10 | **Tuất** | 08/10 13:29 | Sương lạnh |
| 210 | Sương giáng | Trung khí | 23–24/10 | | 23/10 16:39 | Sương mù xuất hiện |
| 225 | Lập đông | Tiết | 7–8/11 | **Hợi** | 07/11 16:50 | Bắt đầu mùa đông |
| 240 | Tiểu tuyết | Trung khí | 22–23/11 | | 22/11 14:22 | Hanh khô, rét nhẹ |
| 255 | Đại tuyết | Tiết | 7–8/12 | **Tý** | 07/12 09:48 | Rét, tuyết nhiều (phương Bắc) |
| 270 | Đông chí | Trung khí | 21–22/12 | | 22/12 03:48 | Giữa đông, đêm dài nhất |
| 285 | Tiểu hàn | Tiết | 5–6/1 | **Sửu** | 05/01 15:18 | Rét nhẹ |
| 300 | Đại hàn | Trung khí | 20–21/1 | | 20/01 08:40 | Rét đậm nhất |

Mốc đối chiếu thiên văn (UTC, theo bảng USNO — ⚠️ coder đối chiếu lại khi viết test): Xuân phân 2026 = 20/03 14:46 UTC (21:46 VN), Hạ chí 2026 = 21/06 08:24 UTC (15:24 VN), Đông chí 2026 = 21/12 20:50 UTC (22/12 03:50 VN) — code chính xác phải ra trong ±2 phút; công thức thấp của tôi lệch 2–10 phút.

---

## 4. Ngày Hoàng đạo / Hắc đạo & Giờ hoàng đạo

### 4.1 Vòng 12 thần (Ngọc Hạp / Hiệp Kỷ) ✅
Thứ tự cố định (đi thuận theo chi): 
| # | Thần | Loại |
|---|---|---|
| 0 | Thanh Long | **Hoàng đạo** |
| 1 | Minh Đường | **Hoàng đạo** |
| 2 | Thiên Hình | Hắc đạo |
| 3 | Chu Tước | Hắc đạo |
| 4 | Kim Quỹ | **Hoàng đạo** |
| 5 | Kim Đường (= Bảo Quang) | **Hoàng đạo** |
| 6 | Bạch Hổ | Hắc đạo |
| 7 | Ngọc Đường | **Hoàng đạo** |
| 8 | Thiên Lao | Hắc đạo |
| 9 | Huyền Vũ | Hắc đạo |
| 10 | Tư Mệnh | **Hoàng đạo** |
| 11 | Câu Trận | Hắc đạo |

### 4.2 Ngày: chi khởi Thanh Long theo tháng
`thần = (chi_ngày − chi_khởi + 12) % 12`
| Tháng | 1, 7 | 2, 8 | 3, 9 | 4, 10 | 5, 11 | 6, 12 |
|---|---|---|---|---|---|---|
| Thanh Long tại ngày | Tý | Dần | Thìn | Ngọ | Thân | Tuất |

⚠️ **Tháng dùng để tra:** cổ thư tính theo tháng tiết khí (chi tháng). Lịch VN thông dụng (xemlicham.com…) tra theo **tháng âm lịch**, tháng nhuận dùng như tháng chính — **app chọn tháng âm** cho ngày hoàng/hắc đạo (đối chiếu: 07/02/2026 = 20/12 âm, ngày Nhâm Tý → **Thiên Hình hắc đạo**, khớp xemlicham; nếu tính theo tiết Dần sẽ ra Thanh Long).
Bảng ngày hoàng đạo theo tháng âm (suy từ trên): 
| Tháng | Ngày hoàng đạo (chi) |
|---|---|
| 1, 7 | Tý, Sửu, Thìn, Tỵ, Mùi, Tuất |
| 2, 8 | Dần, Mão, Ngọ, Mùi, Dậu, Tý |
| 3, 9 | Thìn, Tỵ, Thân, Dậu, Hợi, Dần |
| 4, 10 | Ngọ, Mùi, Tuất, Hợi, Sửu, Thìn |
| 5, 11 | Thân, Dậu, Tý, Sửu, Mão, Ngọ |
| 6, 12 | Tuất, Hợi, Dần, Mão, Tỵ, Thân |

### 4.3 Giờ hoàng đạo theo chi ngày ✅
Cùng vòng 12 thần, áp lên 12 giờ; Thanh Long khởi tại giờ: Tý/Ngọ → Thân; Sửu/Mùi → Tuất; Dần/Thân → Tý; Mão/Dậu → Dần; Thìn/Tuất → Thìn; Tỵ/Hợi → Ngọ. Kết quả (đã kiểm bằng code: bảng = công thức):
| Chi ngày | 6 giờ hoàng đạo |
|---|---|
| Tý, Ngọ | Tý (23–1), Sửu (1–3), Mão (5–7), Ngọ (11–13), Thân (15–17), Dậu (17–19) |
| Sửu, Mùi | Dần (3–5), Mão (5–7), Tỵ (9–11), Thân (15–17), Tuất (19–21), Hợi (21–23) |
| Dần, Thân | Tý, Sửu, Thìn (7–9), Tỵ, Mùi (13–15), Tuất |
| Mão, Dậu | Tý, Dần, Mão, Ngọ, Mùi, Dậu |
| Thìn, Tuất | Dần, Thìn, Tỵ, Thân, Dậu, Hợi |
| Tỵ, Hợi | Sửu, Thìn, Ngọ, Mùi, Tuất, Hợi |

---

## 5. Thập nhị trực

**Quy tắc an:** trực Kiến tại ngày có **chi trùng chi tháng**; `trực = (chi_ngày − chi_tháng + 12) % 12` với thứ tự Kiến(0) Trừ Mãn Bình Định Chấp Phá Nguy Thành Thu Khai Bế(11).
**Tháng dùng:** ✅ **tháng TIẾT KHÍ** (Lập xuân → Dần, Kinh trập → Mão, …) — đây là quy tắc cổ thư và là cách của lịch vạn niên VN phổ biến (xemlicham: 09/02/2026 ngày Giáp Dần, đã qua Lập xuân dù còn tháng Chạp âm → **trực Kiến**). Hệ quả tự nhiên: **ngày giao tiết lặp lại trực của hôm trước** (vd 06/12/2026 và 07/12/2026 — ngày Đại tuyết — đều trực **Bình**). ⚠️ Một số trang (baohatinh) dùng tháng âm → khác; không theo.

| Trực | Nên | Kỵ |
|---|---|---|
| Kiến | Xuất hành, khai trương, nhậm chức, cầu tài | Động thổ, đào giếng, an táng |
| Trừ | Tẩy uế, cúng giải hạn, chữa bệnh, dọn dẹp | Cưới hỏi, xuất vốn lớn, đi xa |
| Mãn | Cầu phúc, cầu tài, tế tự, khai trương, nhập kho | Kiện tụng, nhậm chức, an táng |
| Bình | Việc thường ngày, sửa đường, sơn sửa nhà | Kiện tụng, khởi sự lớn mang tính tranh chấp |
| Định | Cưới hỏi, ký kết, nhập học, mua gia súc | Kiện tụng, xuất hành xa |
| Chấp | Xây đắp, trồng trọt, tuyển người, sửa chữa | Xuất hành, dọn nhà, xuất tiền, mở kho |
| Phá | Phá dỡ nhà cũ, chữa bệnh, trừ bỏ cái xấu | Hầu hết việc lớn: cưới, khai trương, ký kết |
| Nguy | Cúng lễ, cầu an | Việc mạo hiểm, leo cao, đi sông nước, khởi công lớn |
| Thành | Hầu hết việc tốt: khai trương, cưới, nhập trạch, nhập học, ký kết | Kiện tụng, tranh chấp |
| Thu | Thu hoạch, thu nợ, nhập kho, mua hàng | Khai trương, an táng, xuất hành |
| Khai | Khai trương, động thổ, cưới hỏi, nhập học, xuất hành | An táng, chôn cất |
| Bế | Đắp đê, lấp hố, xây tường, việc kết thúc | Khai trương, nhậm chức, chữa mắt, đi xa |

(Tóm lược theo Ngọc Hạp/Lịch vạn sự; các sách chi tiết khác nhau ở việc phụ — chấp nhận.)

---

## 6. Nhị thập bát tú

**Công thức:** `tú = (JD + 11) % 28`, 0 = Giác. ✅ Mốc đối chiếu: 01/01/2024 (thứ Hai) = **Tất** (baohatinh, xemlicham); 09/02/2026 = **Tâm** (xemlicham); 07/02/2026 = **Đê** (baohatinh); 25/12/2026 = **Lâu** (baohatinh).
**Kiểm tra nhất quán (unit test):** mỗi tú gắn cố định một thứ trong tuần: `thứ = (tú % 7 + 4) % 7` (0 = Chủ nhật) — Giác luôn thứ Năm (Mộc), Tâm thứ Hai (Nguyệt), Tất thứ Hai, Lâu thứ Sáu (Kim).

| # | Tú (con vật) | Hành/Diệu | Tính chất | # | Tú | Hành/Diệu | Tính chất |
|---|---|---|---|---|---|---|---|
| 0 | Giác (Giao) | Mộc | Cát | 14 | Khuê (Lang) | Mộc | Hung ⚠️(có sách: bình) |
| 1 | Cang (Long) | Kim | Hung | 15 | Lâu (Cẩu) | Kim | Cát |
| 2 | Đê (Lạc) | Thổ | Hung | 16 | Vị (Trĩ) | Thổ | Cát |
| 3 | Phòng (Thố) | Nhật | Cát | 17 | Mão (Kê) | Nhật | Hung |
| 4 | Tâm (Hồ) | Nguyệt | Hung | 18 | Tất (Ô) | Nguyệt | Cát |
| 5 | Vĩ (Hổ) | Hỏa | Cát | 19 | Chủy (Hầu) | Hỏa | Hung |
| 6 | Cơ (Báo) | Thủy | Cát | 20 | Sâm (Viên) | Thủy | Cát ⚠️(kỵ cưới) |
| 7 | Đẩu (Giải) | Mộc | Cát | 21 | Tỉnh (Hãn) | Mộc | Cát |
| 8 | Ngưu (Ngưu) | Kim | Hung | 22 | Quỷ (Dương) | Kim | Hung |
| 9 | Nữ (Bức) | Thổ | Hung | 23 | Liễu (Chương) | Thổ | Hung |
| 10 | Hư (Thử) | Nhật | Hung | 24 | Tinh (Mã) | Nhật | Hung ⚠️ |
| 11 | Nguy (Yến) | Nguyệt | Hung | 25 | Trương (Lộc) | Nguyệt | Cát |
| 12 | Thất (Trư) | Hỏa | Cát | 26 | Dực (Xà) | Hỏa | Hung |
| 13 | Bích (Du) | Thủy | Cát | 27 | Chẩn (Dẫn) | Thủy | Cát |

---

## 7. Ngày kỵ phổ biến (theo ngày/tháng **âm lịch**; tháng nhuận dùng bảng tháng chính cùng số) ✅

| Ngày kỵ | Quy tắc |
|---|---|
| **Tam nương** | Mùng 3, 7, 13, 18, 22, 27 âm lịch (mọi tháng) |
| **Nguyệt kỵ** | Mùng 5, 14, 23 âm lịch |
| **Dương công kỵ nhật** (13 ngày/năm) | 13/1 · 11/2 · 9/3 · 7/4 · 5/5 · 3/6 · **8/7 và 29/7** · 27/8 · 25/9 · 23/10 · 21/11 · 19/12 (lịch Việt; sách TQ ghi tháng 7 là 1/7 và 29/7) |
| **Sát chủ âm** (theo chi ngày) | T1 Tỵ · T2 Tý · T3 Mùi · T4 Mão · T5 Thân · T6 Tuất · T7 Hợi · T8 Sửu · T9 Ngọ · T10 Dậu · T11 Dần · T12 Thìn (⚠️ vài sách đảo T7/T8) |
| **Sát chủ dương** (theo chi ngày) | T1 Tý · T2 Sửu · T3 Sửu · T4 Tuất · T5 Thìn · T6 Thìn · T7 Sửu · T8 Thìn · T9 Sửu · T10 Thìn · T11 Mùi · T12 Thìn |
| **Thọ tử** (Thụ tử, theo chi ngày) | T1 Tuất · T2 Thìn · T3 Hợi · T4 Tỵ · T5 Tý · T6 Ngọ · T7 Sửu · T8 Mùi · T9 Dần · T10 Thân · T11 Mão · T12 Dậu |

Hiển thị: nêu nhẹ nhàng ("nên cân nhắc việc lớn"), không hù dọa.

---

## 8. Bát tự / Tứ trụ

### 8.1 Lập 4 trụ
| Trụ | Quy tắc |
|---|---|
| Năm | Theo **Lập Xuân** (không theo Tết, không theo 1/1). Sinh trước thời điểm Lập Xuân → năm trước. |
| Tháng | Theo **Tiết** (bảng mục 3); can theo ngũ hổ độn của can năm Lập Xuân. |
| Ngày | `(JD+9)%10`, `(JD+1)%12`; sinh từ 23:00 → dùng JD+1 (mục 2.1). |
| Giờ | Chi theo khung 2 tiếng; can theo ngũ thử độn từ **can ngày (đã đổi nếu ≥23h)**. |

### 8.2 Tàng can (bản khí – trung khí – dư khí) ✅
| Chi | Tý | Sửu | Dần | Mão | Thìn | Tỵ | Ngọ | Mùi | Thân | Dậu | Tuất | Hợi |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Tàng can | Quý | Kỷ, Quý, Tân | Giáp, Bính, Mậu | Ất | Mậu, Ất, Quý | Bính, Mậu, Canh | Đinh, Kỷ | Kỷ, Đinh, Ất | Canh, Nhâm, Mậu | Tân | Mậu, Tân, Đinh | Nhâm, Giáp |

### 8.3 Thập thần (so với Nhật chủ = can ngày) ✅
| Quan hệ với Nhật chủ | Cùng âm dương | Khác âm dương |
|---|---|---|
| Cùng hành | Tỷ Kiên | Kiếp Tài |
| Nhật chủ sinh ra | Thực Thần | Thương Quan |
| Nhật chủ khắc | Thiên Tài | Chính Tài |
| Khắc Nhật chủ | Thất Sát (Thiên Quan) | Chính Quan |
| Sinh Nhật chủ | Thiên Ấn (Kiêu) | Chính Ấn |

Áp cho 3 can lộ (năm, tháng, giờ) và mọi tàng can.

### 8.4 Đếm ngũ hành & vượng/nhược (đơn giản hóa cho app)
- **Đếm ngũ hành:** 8 chữ (4 can + hành bản khí của 4 chi) → hiển thị biểu đồ 5 hành. (Tùy chọn hiển thị phụ: cộng tàng can trọng số 0.6/0.3/0.1.)
- **Điểm trợ thân:** cộng trọng số của các vị trí có hành **= hành Nhật chủ hoặc sinh Nhật chủ**: can năm 1, can tháng 1, can giờ 1, chi năm 1, **chi tháng (nguyệt lệnh) 3**, chi ngày 1.5, chi giờ 1 (tổng 9.5; không tính can ngày).
- Tỷ lệ = điểm/9.5: **≥ 50% → Thân vượng**; **≤ 35% → Thân nhược**; còn lại **Trung hòa**.
- Gợi ý hành hỷ dụng: Thân vượng → hành Nhật chủ sinh/khắc/khắc mình (Thực Thương, Tài, Quan Sát); Thân nhược → Ấn (sinh mình) và Tỷ Kiếp (cùng hành). Ghi rõ "phân tích sơ bộ".

### 8.5 Ca kiểm thử ✅ (sun-longitude ±15′, các ca này cách giờ giao tiết ≥ 1 ngày trừ khi ghi chú)
**Người mẫu A — Nam, 15/05/1990 10:30 (VN).** λ☉ = 54.06° (sau Lập hạ 06/05/1990 01:32) → tháng Tỵ.
| Trụ | Năm | Tháng | Ngày | Giờ |
|---|---|---|---|---|
| Can chi | **Canh Ngọ** | **Tân Tỵ** | **Canh Thìn** | **Tân Tỵ** |
| Thập thần (can) | Tỷ Kiên | Kiếp Tài | Nhật chủ (Canh Kim) | Kiếp Tài |
| Tàng can | Đinh(Chính Quan) Kỷ(Chính Ấn) | Bính(Thất Sát) Mậu(Thiên Ấn) Canh(Tỷ Kiên) | Mậu(Thiên Ấn) Ất(Chính Tài) Quý(Thương Quan) | Bính(Thất Sát) Mậu(Thiên Ấn) Canh(Tỷ Kiên) |
| Nạp âm | Lộ Bàng Thổ | Bạch Lạp Kim | Bạch Lạp Kim | Bạch Lạp Kim |
Đếm 8 chữ: Kim 4, Hỏa 3, Thổ 1, Mộc 0, Thủy 0. Điểm trợ thân = 1+1+1 (Canh, Tân, Tân) + 1.5 (Thìn Thổ) = 4.5/9.5 = 47.4% → **Trung hòa**.
(Phép: ngày JD 2448027 → Canh Thìn; can ngày Canh → giờ Tý = Bính Tý → Tỵ = Tân Tỵ.)

**Người mẫu B — Nữ, 03/02/1995 14:00 (VN).** Lập Xuân 1995 ≈ 04/02/1995 14:18 giờ VN (±15′) → **sinh trước Lập Xuân** → năm Bát tự **Giáp Tuất** (trong khi năm âm lịch đã là **Ất Hợi** vì Tết 31/01/1995 — ca kiểm thử quan trọng).
| Trụ | Năm | Tháng | Ngày | Giờ |
|---|---|---|---|---|
| Can chi | **Giáp Tuất** | **Đinh Sửu** | **Ất Sửu** | **Quý Mùi** |
| Thập thần (can) | Kiếp Tài | Thực Thần | Nhật chủ (Ất Mộc) | Thiên Ấn |
Đếm: Thổ 4, Mộc 2, Hỏa 1, Thủy 1, Kim 0. Trợ thân = 1 (Giáp) + 1 (Quý) = 2/9.5 = 21% → **Thân nhược**.
Đối chứng: cùng người sinh **04/02/1995 20:00** (sau Lập Xuân) → **Ất Hợi · Mậu Dần · Bính Dần · Mậu Tuất**.

**Ca C — giờ Tý muộn:** 01/01/2000 23:30 → (quy tắc 23h) **Kỷ Mão · Bính Tý · Kỷ Mùi · Giáp Tý**; nếu chọn quy tắc 0h thì Kỷ Mão · Bính Tý · Mậu Ngọ · Nhâm Tý. 01/01/2000 12:00 → Kỷ Mão · Bính Tý · Mậu Ngọ · Mậu Ngọ.

---

## 9. Tử vi Đẩu Số (trường phái phổ biến VN — Thái Thứ Lang)

### 9.1 Đầu vào
Ngày/tháng/năm **âm lịch**, giờ sinh (chi), giới tính. Năm theo **Tết**. Sinh ≥ 23:00 → ngày âm +1 (giờ Tý). ⚠️ **Tháng nhuận:** app chọn **tính như tháng chính cùng số** (tùy chọn: ngày 1–15 tính tháng đó, 16–30 tính tháng sau).
**Âm/Dương nam nữ:** can năm dương (Giáp, Bính, Mậu, Canh, Nhâm) + nam = **Dương nam**, + nữ = Dương nữ; tương tự Âm nam/Âm nữ. **Thuận** = Dương nam, Âm nữ; **Nghịch** = Âm nam, Dương nữ.

### 9.2 Các bước an (chỉ số chi: Tý 0 … Hợi 11; tháng m 1..12; giờ h = chỉ số chi giờ)
| Bước | Quy tắc / công thức |
|---|---|
| 1. Cung Mệnh | Từ Dần (tháng 1) đếm thuận đến tháng sinh, rồi từ đó đếm **nghịch** đến giờ sinh: `Mệnh = (2 + m − 1 − h) mod 12` |
| 2. Cung Thân | Từ cung tháng sinh đếm **thuận** đến giờ sinh: `Thân = (2 + m − 1 + h) mod 12`. Thân luôn trùng 1 trong 6 cung: Mệnh, Phúc Đức, Quan Lộc, Thiên Di, Tài Bạch, Phu Thê. |
| 3. 12 cung | Từ Mệnh đi **thuận**: Mệnh, Phụ Mẫu, Phúc Đức, Điền Trạch, Quan Lộc, Nô Bộc, Thiên Di, Tật Ách, Tài Bạch, Tử Tức, Phu Thê, Huynh Đệ |
| 4. Can 12 cung | Ngũ hổ độn theo can năm: cung Dần mang can tháng Giêng, rồi tăng dần thuận Dần→Mão→…→Tý→Sửu (Sửu nhận can thứ 12). `can(cung c) = (canDần + (c − 2 mod 12)) % 10` |
| 5. Cục | Nạp âm của can chi cung Mệnh → **Thủy nhị cục (2), Mộc tam cục (3), Kim tứ cục (4), Thổ ngũ cục (5), Hỏa lục cục (6)** |
| 6. Tử Vi | Cho cục c, ngày d: tìm k ≥ 0 nhỏ nhất để (d+k) chia hết cho c; q = (d+k)/c. Từ Dần đếm q cung (Dần là 1) → vị trí P. Nếu k lẻ: lùi k cung; k chẵn: tiến k cung. (Bảng 9.3) |
| 7. Thiên Phủ | Đối xứng Tử Vi qua trục Dần–Thân: `Phủ = (4 − TửVi) mod 12` |
| 8. Chòm Tử Vi (nghịch) | Thiên Cơ = TV−1; Thái Dương = TV−3; Vũ Khúc = TV−4; Thiên Đồng = TV−5; Liêm Trinh = TV−8 |
| 9. Chòm Thiên Phủ (thuận) | Thái Âm = P+1; Tham Lang = P+2; Cự Môn = P+3; Thiên Tướng = P+4; Thiên Lương = P+5; Thất Sát = P+6; Phá Quân = P+10 |
| 10. Lộc Tồn | Theo can năm: Giáp Dần · Ất Mão · Bính Tỵ · Đinh Ngọ · Mậu Tỵ · Kỷ Ngọ · Canh Thân · Tân Dậu · Nhâm Hợi · Quý Tý. **Kình Dương = LT+1, Đà La = LT−1** |
| 11. Văn Xương / Văn Khúc | Xương: từ Tuất đếm nghịch đến giờ sinh `(10 − h)`; Khúc: từ Thìn thuận `(4 + h)` |
| 12. Tả Phù / Hữu Bật | Tả: từ Thìn thuận đến tháng sinh `(4 + m − 1)`; Hữu: từ Tuất nghịch `(10 − (m − 1))` |
| 13. Thiên Khôi / Thiên Việt | Giáp, Mậu: Sửu/Mùi · Ất, Kỷ: Tý/Thân · Bính, Đinh: Hợi/Dậu · Nhâm, Quý: Mão/Tỵ · **Canh, Tân: Ngọ/Dần** ⚠️ (Toàn Thư TQ: Canh = Sửu/Mùi như Giáp Mậu; app theo sách VN: Canh Tân → Khôi Ngọ, Việt Dần) |
| 14. Địa Không / Địa Kiếp | Khởi Hợi tại giờ Tý: Kiếp thuận `(11 + h)`, Không nghịch `(11 − h)` |
| 15. Hỏa Tinh / Linh Tinh ⚠️ | Điểm khởi (tại giờ Tý) theo chi năm: Dần Ngọ Tuất: Hỏa Sửu, Linh Mão · Thân Tý Thìn: Hỏa Dần, Linh Tuất · Tỵ Dậu Sửu: Hỏa Mão, Linh Tuất · Hợi Mão Mùi: Hỏa Dậu, Linh Tuất. **Dương nam/Âm nữ: Hỏa thuận, Linh nghịch; Âm nam/Dương nữ: Hỏa nghịch, Linh thuận** (đếm h bước). (⚠️ trường phái TQ: cả hai đi thuận) |
| 16. Tứ Hóa (can năm) | bảng 9.4 |
| 17. Vòng Tràng Sinh | Khởi Tràng Sinh: **Thủy & Thổ cục → Thân; Mộc → Hợi; Kim → Tỵ; Hỏa → Dần**. Thuận (Dương nam/Âm nữ) hoặc nghịch: Tràng Sinh, Mộc Dục, Quan Đới, Lâm Quan, Đế Vượng, Suy, Bệnh, Tử, Mộ, Tuyệt, Thai, Dưỡng |
| 18. Đại hạn | Khởi tại cung Mệnh với tuổi = số cục (tuổi âm/tuổi mụ), mỗi cung 10 năm, thuận/nghịch như trên. Vd Hỏa lục cục: Mệnh 6–15, cung kế 16–25… |
| (tùy chọn) Tuần, Triệt | Triệt theo can năm: Giáp Kỷ Thân-Dậu · Ất Canh Ngọ-Mùi · Bính Tân Thìn-Tỵ · Đinh Nhâm Dần-Mão · Mậu Quý Tý-Sửu. Tuần: 2 chi "không vong" của tuần giáp chứa năm sinh (`chiĐầuTuần = chi − can`; Tuần = chiĐầuTuần−2, −1) |

### 9.3 Bảng vị trí Tử Vi (cục × ngày 1→30) ✅ (đã khớp bảng sách)
- **Thủy 2:** Sửu, Dần, Dần, Mão, Mão, Thìn, Thìn, Tỵ, Tỵ, Ngọ, Ngọ, Mùi, Mùi, Thân, Thân, Dậu, Dậu, Tuất, Tuất, Hợi, Hợi, Tý, Tý, Sửu, Sửu, Dần, Dần, Mão, Mão, Thìn
- **Mộc 3:** Thìn, Sửu, Dần, Tỵ, Dần, Mão, Ngọ, Mão, Thìn, Mùi, Thìn, Tỵ, Thân, Tỵ, Ngọ, Dậu, Ngọ, Mùi, Tuất, Mùi, Thân, Hợi, Thân, Dậu, Tý, Dậu, Tuất, Sửu, Tuất, Hợi
- **Kim 4:** Hợi, Thìn, Sửu, Dần, Tý, Tỵ, Dần, Mão, Sửu, Ngọ, Mão, Thìn, Dần, Mùi, Thìn, Tỵ, Mão, Thân, Tỵ, Ngọ, Thìn, Dậu, Ngọ, Mùi, Tỵ, Tuất, Mùi, Thân, Ngọ, Hợi
- **Thổ 5:** Ngọ, Hợi, Thìn, Sửu, Dần, Mùi, Tý, Tỵ, Dần, Mão, Thân, Sửu, Ngọ, Mão, Thìn, Dậu, Dần, Mùi, Thìn, Tỵ, Tuất, Mão, Thân, Tỵ, Ngọ, Hợi, Thìn, Dậu, Ngọ, Mùi
- **Hỏa 6:** Dậu, Ngọ, Hợi, Thìn, Sửu, Dần, Tuất, Mùi, Tý, Tỵ, Dần, Mão, Hợi, Thân, Sửu, Ngọ, Mão, Thìn, Tý, Dậu, Dần, Mùi, Thìn, Tỵ, Sửu, Tuất, Mão, Thân, Tỵ, Ngọ

### 9.4 Tứ Hóa theo can năm
| Can | Hóa Lộc | Hóa Quyền | Hóa Khoa | Hóa Kỵ |
|---|---|---|---|---|
| Giáp | Liêm Trinh | Phá Quân | Vũ Khúc | Thái Dương |
| Ất | Thiên Cơ | Thiên Lương | Tử Vi | Thái Âm |
| Bính | Thiên Đồng | Thiên Cơ | Văn Xương | Liêm Trinh |
| Đinh | Thái Âm | Thiên Đồng | Thiên Cơ | Cự Môn |
| Mậu | Tham Lang | Thái Âm | Hữu Bật | Thiên Cơ |
| Kỷ | Vũ Khúc | Tham Lang | Thiên Lương | Văn Khúc |
| Canh ⚠️ | Thái Dương | Vũ Khúc | Thái Âm | Thiên Đồng |
| Tân | Cự Môn | Thái Dương | Văn Khúc | Văn Xương |
| Nhâm ⚠️ | Thiên Lương | Tử Vi | Tả Phù | Vũ Khúc |
| Quý | Phá Quân | Cự Môn | Thái Âm | Tham Lang |
⚠️ Canh: có phái dùng Khoa = Thiên Phủ/Thiên Đồng, Kỵ = Thái Âm; Nhâm: có phái Khoa = Thiên Phủ. App theo bảng trên (phổ biến VN).

### 9.5 Miếu (M) – Vượng (V) – Đắc (Đ) – Bình hòa (B) – Hãm (H) của 14 chính tinh ⚠️
Theo hệ phổ biến VN (Thái Thứ Lang). Các sách lệch nhau ở vài ô (đánh dấu * là ô hay tranh luận) — chỉ dùng để tô màu/diễn giải, **không** ảnh hưởng vị trí sao.
| Sao | Tý | Sửu | Dần | Mão | Thìn | Tỵ | Ngọ | Mùi | Thân | Dậu | Tuất | Hợi |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Tử Vi | B | Đ | M | B | V | M | M | Đ | M | B | V | B |
| Thiên Cơ | Đ | Đ | H | M | M | V | Đ | Đ | V | M | M | H |
| Thái Dương | H | Đ | V | V | V | M | M | Đ | H* | H | H | H |
| Vũ Khúc | V | M | V | Đ | M | H | V | M | V | Đ | M | H |
| Thiên Đồng | V | H | M | Đ | H | Đ | H | H | M | H | H* | Đ |
| Liêm Trinh | V | Đ | V | H | M | H | V | Đ | V | H | M | H |
| Thiên Phủ | M | B | M | B | V | Đ | M | Đ | M | B | V | Đ |
| Thái Âm | V | Đ | H | H | H | H | H | Đ | V | M | M | M |
| Tham Lang | H* | M | Đ | H | V | H | H* | M | Đ | H | V | H |
| Cự Môn | V | H | V | M | H | H | V | H | Đ | M | H | Đ |
| Thiên Tướng | V | Đ | M | H | V | Đ | V | Đ | M | H | V | Đ |
| Thiên Lương | V | Đ | V | V | M | H | M | Đ | V | H | M | H |
| Thất Sát | M | Đ | M | H | H | V | M | Đ | M | H | H | V |
| Phá Quân | M | V | H | H | Đ | H | M | V | H | H | Đ | H |

### 9.6 Lá số mẫu 1 (đầy đủ, tự an từng bước) ✅
**Nam, sinh 15/03/1984 08:30 (giờ Thìn).** Đổi âm: **13/2 năm Giáp Tý** (Tết 1984 = 02/02/1984). Giáp = can dương → **Dương nam → thuận**.
1. **Mệnh:** tháng 2 → cung Mão (Dần=1, Mão=2); giờ Thìn h=4, nghịch 4 cung từ Mão: Dần, Sửu, Tý, **Hợi** → Mệnh tại **Hợi**. Công thức: (2+1−4) mod 12 = 11 ✅.
2. **Thân:** từ Mão thuận 4: Thìn, Tỵ, Ngọ, **Mùi** → Thân tại Mùi = cung **Tài Bạch** (Thân cư Tài Bạch).
3. **12 cung (thuận từ Hợi):** Hợi Mệnh · Tý Phụ Mẫu · Sửu Phúc Đức · Dần Điền Trạch · Mão Quan Lộc · Thìn Nô Bộc · Tỵ Thiên Di · Ngọ Tật Ách · Mùi Tài Bạch · Thân Tử Tức · Dậu Phu Thê · Tuất Huynh Đệ.
4. **Can cung:** Giáp → Bính Dần; Dần Bính, Mão Đinh, Thìn Mậu, Tỵ Kỷ, Ngọ Canh, Mùi Tân, Thân Nhâm, Dậu Quý, Tuất Giáp, **Hợi Ất**, Tý Bính, Sửu Đinh.
5. **Cục:** Mệnh = **Ất Hợi** → nạp âm **Sơn Đầu Hỏa** → **Hỏa lục cục (6)**.
6. **Tử Vi:** d=13, c=6 → k=5 (13+5=18), q=3 → từ Dần đếm 3: Dần, Mão, **Thìn**; k=5 lẻ → lùi 5: Mão, Dần, Sửu, Tý, **Hợi** → Tử Vi tại **Hợi** (khớp bảng 9.3, Hỏa 6 ngày 13 = Hợi).
7. **Thiên Phủ:** (4 − 11) mod 12 = 5 → **Tỵ**.
8. Chòm Tử Vi: Thiên Cơ **Tuất**, Thái Dương **Thân**, Vũ Khúc **Mùi**, Thiên Đồng **Ngọ**, Liêm Trinh **Mão**.
9. Chòm Thiên Phủ: Thái Âm **Ngọ**, Tham Lang **Mùi**, Cự Môn **Thân**, Thiên Tướng **Dậu**, Thiên Lương **Tuất**, Thất Sát **Hợi**, Phá Quân **Mão**.
10. Lộc Tồn **Dần**, Kình Dương **Mão**, Đà La **Sửu**.
11. Văn Xương (10−4) **Ngọ**; Văn Khúc (4+4) **Thân**.
12. Tả Phù (4+1) **Tỵ**; Hữu Bật (10−1) **Dậu**.
13. Thiên Khôi **Sửu**, Thiên Việt **Mùi** (Giáp).
14. Địa Kiếp (11+4) **Mão**; Địa Không (11−4) **Mùi**.
15. Hỏa/Linh: năm Tý (nhóm Thân Tý Thìn) → Hỏa khởi Dần, Linh khởi Tuất; dương nam: Hỏa thuận 4 → **Ngọ**, Linh nghịch 4 → **Ngọ** (⚠️ theo trường phái đã chọn).
16. Tứ Hóa (Giáp): Lộc → Liêm Trinh (Mão), Quyền → Phá Quân (Mão), Khoa → Vũ Khúc (Mùi), Kỵ → Thái Dương (Thân).
17. Tràng Sinh (Hỏa cục → Dần, thuận): Dần Tràng Sinh, Mão Mộc Dục, Thìn Quan Đới, Tỵ Lâm Quan, Ngọ Đế Vượng, Mùi Suy, Thân Bệnh, Dậu Tử, Tuất Mộ, Hợi Tuyệt, Tý Thai, Sửu Dưỡng.
18. Đại hạn (thuận, khởi 6): Hợi 6–15, Tý 16–25, Sửu 26–35, Dần 36–45, Mão 46–55, Thìn 56–65, Tỵ 66–75, Ngọ 76–85, Mùi 86–95, Thân 96–105, Dậu 106–115, Tuất 116–125.
19. Triệt **Thân–Dậu**; Tuần **Tuất–Hợi**.

Bảng tổng hợp lá số mẫu 1:
| Cung (chi) | Can | Tên cung | Chính tinh (miếu hãm) | Phụ tinh chính |
|---|---|---|---|---|
| Tý | Bính | Phụ Mẫu | — (vô chính diệu) | |
| Sửu | Đinh | Phúc Đức | — | Đà La, Thiên Khôi |
| Dần | Bính | Điền Trạch | — | Lộc Tồn |
| Mão | Đinh | Quan Lộc | Liêm Trinh (H) [Hóa Lộc], Phá Quân (H) [Hóa Quyền] | Kình Dương, Địa Kiếp |
| Thìn | Mậu | Nô Bộc | — | |
| Tỵ | Kỷ | Thiên Di | Thiên Phủ (Đ) | Tả Phù |
| Ngọ | Canh | Tật Ách | Thiên Đồng (H), Thái Âm (H) | Văn Xương, Hỏa Tinh, Linh Tinh |
| Mùi | Tân | Tài Bạch (Thân) | Vũ Khúc (M) [Hóa Khoa], Tham Lang (M) | Thiên Việt, Địa Không |
| Thân | Nhâm | Tử Tức | Thái Dương (H) [Hóa Kỵ], Cự Môn (Đ) | Văn Khúc |
| Dậu | Quý | Phu Thê | Thiên Tướng (H) | Hữu Bật |
| Tuất | Giáp | Huynh Đệ | Thiên Cơ (M), Thiên Lương (M) | |
| Hợi | Ất | **Mệnh** | Tử Vi (B), Thất Sát (V) | |
Kiểm tra cấu trúc (luôn đúng với mọi lá số — dùng làm unit test): Tử Phủ đối xứng qua Dần–Thân; Thất Sát luôn xung chiếu Thiên Phủ (P+6); Phá Quân luôn xung chiếu Thiên Tướng; Thân cách Mệnh một số chẵn cung (0,2,4,…,10).

### 9.7 Lá số mẫu 2 & 3 (vị trí chính, để test chiều nghịch)
**Mẫu 2 — Nam, 20/11/1993 01:00 (giờ Sửu)** → âm **7/10 Quý Dậu**, **Âm nam → nghịch**. Mệnh **Tuất** (Nhâm Tuất – Đại Hải Thủy → **Thủy nhị cục**), Thân **Tý** (Phúc Đức). Tử Vi **Thìn** (d=7,c=2: k=1, q=4 → Tỵ, lùi 1 → Thìn), Thiên Phủ **Tý**.
Chính tinh: Tý: Vũ Khúc, Thiên Phủ · Sửu: Thái Dương, Thái Âm · Dần: Tham Lang · Mão: Thiên Cơ, Cự Môn · Thìn: Tử Vi, Thiên Tướng · Tỵ: Thiên Lương · Ngọ: Thất Sát · Mùi: — · Thân: Liêm Trinh · Dậu: — · Tuất: Phá Quân · Hợi: Thiên Đồng.
Phụ: Lộc Tồn Tý, Kình Sửu, Đà Hợi; Xương Dậu, Khúc Tỵ; Tả Sửu, Hữu Sửu (tháng 10: 4+9=13→Sửu, 10−9=1→Sửu); Khôi Mão, Việt Tỵ; Kiếp Tý, Không Tuất; Hỏa Dần (Tỵ Dậu Sửu → khởi Mão, nghịch 1), Linh Hợi (khởi Tuất, thuận 1). Tứ Hóa Quý: Lộc Phá Quân, Quyền Cự Môn, Khoa Thái Âm, Kỵ Tham Lang. Tràng Sinh (Thủy → Thân, nghịch): Thân TS, Mùi MD, Ngọ QĐ, Tỵ LQ, Thìn ĐV, Mão Suy, Dần Bệnh, Sửu Tử, Tý Mộ, Hợi Tuyệt, Tuất Thai, Dậu Dưỡng. Đại hạn (nghịch, khởi 2): Tuất 2–11, Dậu 12–21, Thân 22–31, …, Hợi 112–121.

**Mẫu 3 — Nữ, 15/05/1990 10:30 (giờ Tỵ)** → âm **21/4 Canh Ngọ**, **Dương nữ → nghịch**. Mệnh **Tý** (Mậu Tý – Tích Lịch Hỏa → **Hỏa lục cục**), Thân **Tuất** (Phu Thê). Tử Vi **Dần**, Thiên Phủ **Dần**.
Chính tinh: Tý: Phá Quân · Sửu: Thiên Cơ · Dần: Tử Vi, Thiên Phủ · Mão: Thái Âm · Thìn: Tham Lang · Tỵ: Cự Môn · Ngọ: Liêm Trinh, Thiên Tướng · Mùi: Thiên Lương · Thân: Thất Sát · Dậu: Thiên Đồng · Tuất: Vũ Khúc · Hợi: Thái Dương.
Phụ: Lộc Tồn Thân, Kình Dậu, Đà Mùi; Xương Tỵ, Khúc Dậu; Tả Mùi, Hữu Mùi; Kiếp Thìn, Không Ngọ; Hỏa Thân, Linh Thân (Dần Ngọ Tuất: Hỏa khởi Sửu nghịch 5 → Thân; Linh khởi Mão thuận 5 → Thân); ⚠️ Khôi Ngọ / Việt Dần và Tứ Hóa Canh (Dương Lộc, Vũ Quyền, Âm Khoa, Đồng Kỵ) theo lựa chọn ở 9.2/9.4. Tràng Sinh (Hỏa → Dần, nghịch): Dần TS, Sửu MD, Tý QĐ, Hợi LQ, Tuất ĐV, Dậu Suy, Thân Bệnh, Mùi Tử, Ngọ Mộ, Tỵ Tuyệt, Thìn Thai, Mão Dưỡng. Đại hạn: Tý 6–15, Hợi 16–25, Tuất 26–35, …

---

## 10. Phong thủy Bát trạch & Ngũ hành

### 10.1 Cung phi (Quái số)
**Năm dùng:** ⚠️ app chọn **năm âm lịch (theo Tết)** — cách phổ biến ở VN; trường phái Bát trạch/Huyền Không chặt chẽ dùng **Lập Xuân**. (Người sinh trước Tết → dùng năm trước.) Hiển thị ghi chú khi người dùng sinh giữa Lập Xuân và Tết hoặc ngược lại.
Công thức (đã kiểm khớp công thức theo thế kỷ cho 1900–2099) ✅:
- **Nam:** `K = (11 − Y % 9) % 9`; nếu K = 0 → 9; **K = 5 → 2 (Khôn)**.
- **Nữ:** `K = (Y % 9 + 4) % 9`; nếu K = 0 → 9; **K = 5 → 8 (Cấn)**.
- Quái: 1 Khảm · 2 Khôn · 3 Chấn · 4 Tốn · 6 Càn · 7 Đoài · 8 Cấn · 9 Ly.
- **Đông tứ mệnh:** Khảm, Ly, Chấn, Tốn. **Tây tứ mệnh:** Càn, Khôn, Cấn, Đoài.
- Ngũ hành quái: Khảm Thủy · Ly Hỏa · Chấn Mộc · Tốn Mộc · Càn Kim · Đoài Kim · Khôn Thổ · Cấn Thổ.

Ca kiểm thử: 1984 nam Đoài/nữ Cấn · 1985 nam Càn/nữ Ly · **1990 nam Khảm/nữ Cấn** · 1995 nam Khôn/nữ Khảm · 2000 nam Ly/nữ Càn · 2024 nam Chấn/nữ Chấn · 2026 nam Khảm/nữ Cấn.

### 10.2 Bảng 8 hướng (sinh bằng thuật "du niên" biến hào — đã kiểm bằng code) ✅
| Quái (hướng gốc) | Sinh Khí | Thiên Y | Diên Niên | Phục Vị | Tuyệt Mệnh | Ngũ Quỷ | Lục Sát | Họa Hại |
|---|---|---|---|---|---|---|---|---|
| Khảm (Bắc) | Đông Nam | Đông | Nam | Bắc | Tây Nam | Đông Bắc | Tây Bắc | Tây |
| Ly (Nam) | Đông | Đông Nam | Bắc | Nam | Tây Bắc | Tây | Tây Nam | Đông Bắc |
| Chấn (Đông) | Nam | Bắc | Đông Nam | Đông | Tây | Tây Bắc | Đông Bắc | Tây Nam |
| Tốn (Đông Nam) | Bắc | Nam | Đông | Đông Nam | Đông Bắc | Tây Nam | Tây | Tây Bắc |
| Càn (Tây Bắc) | Tây | Đông Bắc | Tây Nam | Tây Bắc | Nam | Đông | Bắc | Đông Nam |
| Khôn (Tây Nam) | Đông Bắc | Tây | Tây Bắc | Tây Nam | Bắc | Đông Nam | Nam | Đông |
| Cấn (Đông Bắc) | Tây Nam | Tây Bắc | Tây | Đông Bắc | Đông Nam | Bắc | Đông | Nam |
| Đoài (Tây) | Tây Bắc | Tây Nam | Đông Bắc | Tây | Đông | Nam | Đông Nam | Bắc |
Thuật du niên (để code tự sinh/kiểm): quái biểu diễn [hào trên, giữa, dưới]; lần lượt lật hào: trên → **Sinh Khí**, giữa → **Ngũ Quỷ**, dưới → **Diên Niên**, giữa → **Lục Sát**, trên → **Họa Hại**, giữa → **Thiên Y**, dưới → **Tuyệt Mệnh** (Phục Vị = chính nó).
Ý nghĩa: Sinh Khí (tài lộc, thăng tiến – tốt nhất), Thiên Y (sức khỏe, quý nhân), Diên Niên (hòa thuận, tình duyên), Phục Vị (ổn định, học hành); Tuyệt Mệnh (xấu nhất), Ngũ Quỷ (thị phi, hao tài), Lục Sát (bất hòa), Họa Hại (trở ngại nhỏ).

### 10.3 Ngũ hành nạp âm 60 hoa giáp (30 cặp) ✅
| # | Cặp | Nạp âm | # | Cặp | Nạp âm |
|---|---|---|---|---|---|
| 1 | Giáp Tý – Ất Sửu | Hải Trung **Kim** | 16 | Giáp Ngọ – Ất Mùi | Sa Trung **Kim** |
| 2 | Bính Dần – Đinh Mão | Lư Trung **Hỏa** | 17 | Bính Thân – Đinh Dậu | Sơn Hạ **Hỏa** |
| 3 | Mậu Thìn – Kỷ Tỵ | Đại Lâm **Mộc** | 18 | Mậu Tuất – Kỷ Hợi | Bình Địa **Mộc** |
| 4 | Canh Ngọ – Tân Mùi | Lộ Bàng **Thổ** | 19 | Canh Tý – Tân Sửu | Bích Thượng **Thổ** |
| 5 | Nhâm Thân – Quý Dậu | Kiếm Phong **Kim** | 20 | Nhâm Dần – Quý Mão | Kim Bạch **Kim** |
| 6 | Giáp Tuất – Ất Hợi | Sơn Đầu **Hỏa** | 21 | Giáp Thìn – Ất Tỵ | Phú Đăng **Hỏa** |
| 7 | Bính Tý – Đinh Sửu | Giản Hạ **Thủy** | 22 | Bính Ngọ – Đinh Mùi | Thiên Hà **Thủy** |
| 8 | Mậu Dần – Kỷ Mão | Thành Đầu **Thổ** | 23 | Mậu Thân – Kỷ Dậu | Đại Trạch **Thổ** |
| 9 | Canh Thìn – Tân Tỵ | Bạch Lạp **Kim** | 24 | Canh Tuất – Tân Hợi | Thoa Xuyến **Kim** |
| 10 | Nhâm Ngọ – Quý Mùi | Dương Liễu **Mộc** | 25 | Nhâm Tý – Quý Sửu | Tang Đố **Mộc** |
| 11 | Giáp Thân – Ất Dậu | Tuyền Trung **Thủy** | 26 | Giáp Dần – Ất Mão | Đại Khê **Thủy** |
| 12 | Bính Tuất – Đinh Hợi | Ốc Thượng **Thổ** | 27 | Bính Thìn – Đinh Tỵ | Sa Trung **Thổ** |
| 13 | Mậu Tý – Kỷ Sửu | Tích Lịch **Hỏa** | 28 | Mậu Ngọ – Kỷ Mùi | Thiên Thượng **Hỏa** |
| 14 | Canh Dần – Tân Mão | Tùng Bách **Mộc** | 29 | Canh Thân – Tân Dậu | Thạch Lựu **Mộc** |
| 15 | Nhâm Thìn – Quý Tỵ | Trường Lưu **Thủy** | 30 | Nhâm Tuất – Quý Hợi | Đại Hải **Thủy** |
Tra nhanh: `nạp âm = bảng[⌊i/2⌋]` với i = chỉ số 60 hoa giáp. Công thức kiểm tra hành (unit test): giá trị can (Giáp Ất 1, Bính Đinh 2, Mậu Kỷ 3, Canh Tân 4, Nhâm Quý 5) + giá trị chi (Tý Sửu Ngọ Mùi 0, Dần Mão Thân Dậu 1, Thìn Tỵ Tuất Hợi 2); >5 thì −5 → 1 Kim, 2 Thủy, 3 Hỏa, 4 Thổ, 5 Mộc (đã khớp cả 60).
⚠️ Lỗi thường gặp trên mạng: 25/12/2026 (Quý Dậu) bị ghi "Thiên Thượng Hỏa" — sai, đúng là **Kiếm Phong Kim**.

### 10.4 Màu – số – hướng theo ngũ hành (bản mệnh = nạp âm năm sinh)
| Hành | Màu bản mệnh | Màu tương sinh (tốt) | Màu kỵ (bị khắc) | Số (Hà Đồ) | Hướng |
|---|---|---|---|---|---|
| Kim | Trắng, xám, bạc, ánh kim | Vàng, nâu đất (Thổ sinh Kim) | Đỏ, hồng, tím (Hỏa) | 4, 9 | Tây, Tây Bắc |
| Mộc | Xanh lá | Đen, xanh dương (Thủy) | Trắng, xám (Kim) | 3, 8 | Đông, Đông Nam |
| Thủy | Đen, xanh dương | Trắng, xám, bạc (Kim) | Vàng, nâu đất (Thổ) | 1, 6 | Bắc |
| Hỏa | Đỏ, hồng, cam, tím | Xanh lá (Mộc) | Đen, xanh dương (Thủy) | 2, 7 | Nam |
| Thổ | Vàng, nâu đất | Đỏ, hồng, cam (Hỏa) | Xanh lá (Mộc) | 5, 0 (10) | Trung tâm, Tây Nam, Đông Bắc |
⚠️ Số theo Lạc Thư/Bát trạch khác (Khảm 1, Khôn 2, Chấn 3, Tốn 4, Càn 6, Đoài 7, Cấn 8, Ly 9) — app ghi rõ đang dùng Hà Đồ.

---

## 11. Xem tuổi hợp (tình duyên)

### 11.1 Quan hệ địa chi ✅
| Quan hệ | Nhóm/cặp |
|---|---|
| Tam hợp | Thân–Tý–Thìn (Thủy) · Dần–Ngọ–Tuất (Hỏa) · Tỵ–Dậu–Sửu (Kim) · Hợi–Mão–Mùi (Mộc) |
| Lục hợp | Tý–Sửu · Dần–Hợi · Mão–Tuất · Thìn–Dậu · Tỵ–Thân · Ngọ–Mùi |
| Tứ hành xung | Tý–Ngọ–Mão–Dậu · Dần–Thân–Tỵ–Hợi · Thìn–Tuất–Sửu–Mùi (trong đó **lục xung** = cặp cách 6: Tý–Ngọ, Sửu–Mùi, Dần–Thân, Mão–Dậu, Thìn–Tuất, Tỵ–Hợi) |
| Lục hại | Tý–Mùi · Sửu–Ngọ · Dần–Tỵ · Mão–Thìn · Thân–Hợi · Dậu–Tuất |
| Lục phá | Tý–Dậu · Ngọ–Mão · Thân–Tỵ · Dần–Hợi · Thìn–Sửu · Tuất–Mùi |
| Tương hình | Dần–Tỵ–Thân (vô ân) · Sửu–Tuất–Mùi (trì thế) · Tý–Mão (vô lễ) · tự hình: Thìn, Ngọ, Dậu, Hợi (cùng chi) |

### 11.2 Thiên can
- **Hợp:** Giáp–Kỷ, Ất–Canh, Bính–Tân, Đinh–Nhâm, Mậu–Quý.
- **Xung/khắc:** Giáp–Canh, Ất–Tân, Bính–Nhâm, Đinh–Quý (xung), và các cặp có hành khắc nhau còn lại (Mậu–Giáp, Kỷ–Ất, Canh–Bính, Tân–Đinh, Nhâm–Mậu, Quý–Kỷ…).

### 11.3 Thang điểm 10 minh bạch (5 tiêu chí × 2 điểm) — app chọn
| Tiêu chí | 2 | 1.5 | 1 | 0.5 | 0 |
|---|---|---|---|---|---|
| ① Mệnh (nạp âm năm) | Tương sinh (2 chiều đều tính) | | Bình hòa (cùng hành) | | Tương khắc |
| ② Thiên can năm | Hợp | Tương sinh | Bình (cùng hành/không liên quan) | | Xung/khắc |
| ③ Địa chi năm | Tam hợp / Lục hợp | Lục hợp nhưng kèm hình/phá (Tỵ–Thân, Dần–Hợi) | Bình | Hại / Phá / Hình | Lục xung |
| ④ Cung phi (du niên quái nam → quái nữ) | Sinh Khí, Diên Niên | Thiên Y, Phục Vị | | Họa Hại, Lục Sát | Ngũ Quỷ, Tuyệt Mệnh |
| ⑤ Thiên mệnh (ngũ hành quái phi) | Tương sinh | | Bình hòa | | Tương khắc |
Ưu tiên khi nhiều quan hệ: xung > hợp > hại/phá/hình. Kết luận: ≥ 8 "Rất hợp", 6–7.5 "Khá hợp", 4–5.5 "Trung bình", < 4 "Cần vun đắp nhiều" (không dùng từ "đại kỵ", "không nên cưới").
Ca kiểm thử (giả định sinh sau Tết):
- Nam **1990 Canh Ngọ** × Nữ **1992 Nhâm Thân**: ① Lộ Bàng Thổ – Kiếm Phong Kim: sinh **2** · ② Canh–Nhâm: Kim sinh Thủy **1.5** · ③ Ngọ–Thân: bình **1** · ④ Khảm–Đoài: Họa Hại **0.5** · ⑤ Thủy–Kim: sinh **2** ⇒ **7.0/10**.
- Nam **1984 Giáp Tý** × Nữ **1990 Canh Ngọ**: ① Hải Trung Kim – Lộ Bàng Thổ **2** · ② Giáp–Canh xung **0** · ③ Tý–Ngọ xung **0** · ④ Đoài–Cấn: Diên Niên **2** · ⑤ Kim–Thổ sinh **2** ⇒ **6.0/10**.

---

## 12. Thần số học Pythagoras

### 12.1 Quy tắc (app chọn)
| Chỉ số | Cách tính |
|---|---|
| Rút gọn | Cộng các chữ số đến khi ≤ 9, **dừng nếu gặp 11, 22, 33** (số bậc thầy). |
| **Số chủ đạo** (Life Path) | Rút gọn **từng phần**: ngày, tháng, năm (mỗi phần giữ 11/22, không giữ 33 ở cấp phần), cộng 3 phần, rút gọn giữ 11/22/33. ⚠️ Khác với cách "cộng tất cả chữ số" (phổ biến ở một số sách VN) chỉ ở số bậc thầy — xem ca kiểm thử. |
| Bảng chữ | A J S = 1 · B K T = 2 · C L U = 3 · D M V = 4 · E N W = 5 · F O X = 6 · G P Y = 7 · H Q Z = 8 · I R = 9 |
| Chuẩn hóa tên | Bỏ dấu tiếng Việt (NFD, xóa dấu), **Đ → D**, viết hoa, bỏ khoảng trắng/ký tự khác. |
| Nguyên âm | A, E, I, O, U, **Y (luôn là nguyên âm** — trong tiếng Việt Y luôn đóng vai nguyên âm: Huy, Thúy, Yến, Nguyễn). |
| **Sứ mệnh** (Expression) | Tổng giá trị **mọi chữ** họ tên → rút gọn (giữ 11/22/33). |
| **Linh hồn** (Soul urge) | Tổng **nguyên âm** → rút gọn. |
| **Nhân cách** (Personality) | Tổng **phụ âm** → rút gọn. |
| **Ngày sinh** | Rút gọn ngày (giữ 11, 22): 29 → 11, 22 → 22. |
| **Năm cá nhân** năm N | rút gọn(ngày) + rút gọn(tháng) + rút gọn(N) → rút gọn về 1–9 (không giữ số bậc thầy). |

### 12.2 Ý nghĩa ngắn
| Số | Từ khóa |
|---|---|
| 1 | Tiên phong, độc lập, lãnh đạo |
| 2 | Hòa hợp, nhạy cảm, hợp tác |
| 3 | Sáng tạo, giao tiếp, lạc quan |
| 4 | Kỷ luật, thực tế, xây nền móng |
| 5 | Tự do, phiêu lưu, thích thay đổi |
| 6 | Yêu thương, trách nhiệm, gia đình |
| 7 | Chiêm nghiệm, trí tuệ, tâm linh |
| 8 | Quản trị, tài chính, thành tựu |
| 9 | Nhân ái, bao dung, cống hiến |
| 11 | Trực giác, truyền cảm hứng (bậc thầy của 2) |
| 22 | Nhà kiến tạo lớn, hiện thực hóa tầm nhìn (bậc thầy của 4) |
| 33 | Người thầy chữa lành, phụng sự (bậc thầy của 6) |

### 12.3 Ca kiểm thử ✅
| Họ tên, ngày sinh | Chủ đạo | Sứ mệnh | Linh hồn | Nhân cách | Ngày sinh | Năm cá nhân 2026 / 2027 |
|---|---|---|---|---|---|---|
| Nguyễn Văn An, 15/05/1990 | 6+5+1 = 12 → **3** | NGUYENVANAN = 48 → **3** | 17 → **8** | 31 → **4** | **6** | **3** / 4 |
| Trần Thị Thúy Hằng, 29/11/1984 | 11+11+22 = 44 → **8** | 77 → 14 → **5** | 21 → **3** | 56 → **11** | **11** | **5** / 6 |
| Lê Minh Đức, 04/07/2002 | 4+7+4 = 15 → **6** | LEMINHDUC = 44 → **8** | 17 → **8** | 27 → **9** | **4** | **3** / 4 |
| Phạm Ngọc Yến, 09/09/1999 | 9+9+1 = 19 → **1** | 58 → **4** | 19 → **1** | 39 → **3** | **9** | **1** / 2 |
Ca phân biệt quy tắc (từng phần vs cộng tất cả chữ số):
| Ngày sinh | Từng phần (app) | Cộng tất cả chữ số |
|---|---|---|
| 07/07/1981 | 7+7+1 = 15 → **6** | 33 |
| 25/11/1982 | 7+11+2 = 20 → **2** | 11 |
| 05/11/1986 | 5+11+6 = **22** | 31 → 4 |

---

## 13. Chỉ tay (dạng trắc nghiệm chọn đặc điểm)

Nguyên tắc: tay thuận = hiện tại/tự tạo; tay kia = bẩm sinh. Diễn giải tích cực, **không** phán tuổi thọ/bệnh tật (Sinh đạo ngắn ≠ đoản thọ — phải ghi rõ).

### 13.1 Đường chính
| Đường | Đặc điểm (lựa chọn) | Diễn giải gợi ý |
|---|---|---|
| **Sinh đạo** (Life line, ôm gò Kim Tinh) | Dài, sâu, cong rộng | Sinh lực dồi dào, nhiệt huyết |
| | Ngắn / mờ | Năng lượng thất thường, cần chăm sóc nghỉ ngơi (không phải đoản thọ) |
| | Cong hẹp sát ngón cái | Thận trọng, thích ổn định |
| | Đứt đoạn | Bước ngoặt, thay đổi môi trường sống |
| | Chạc ba ở cuối | Thích di chuyển, cuối đời năng động |
| | Đường song song (đường phụ) | Có hậu thuẫn, sức bền tốt |
| **Trí đạo** (Head line) | Dài, thẳng | Logic, phân tích, tập trung |
| | Cong xuống gò Thái Âm | Giàu tưởng tượng, sáng tạo |
| | Ngắn | Quyết đoán, thực tế, thích hành động |
| | Tách rời Sinh đạo ở đầu | Độc lập sớm, dám nghĩ dám làm |
| | Dính Sinh đạo đoạn dài | Thận trọng, chịu ảnh hưởng gia đình |
| | Chạc ba cuối (chạc nhà văn) | Đa tài, nhìn vấn đề nhiều phía |
| | Đứt / gợn sóng | Dễ phân tâm, ý tưởng thay đổi |
| **Tâm đạo** (Heart line) | Dài, kết thúc giữa ngón trỏ – giữa | Tình cảm cân bằng, chân thành |
| | Kết thúc dưới ngón trỏ, cong lên | Lý tưởng hóa tình yêu, chung thủy |
| | Kết thúc dưới ngón giữa | Thực tế, đề cao bản thân trong tình cảm |
| | Thẳng, ngắn | Kín đáo, ít biểu lộ |
| | Đậm, sâu | Tình cảm mãnh liệt |
| | Chạc ba ở đầu | Hài hòa lý trí và cảm xúc, dễ mến |
| | Đứt / nhiều nhánh nhỏ | Trải qua nhiều cung bậc cảm xúc |
| **Định mệnh** (Fate line, dọc giữa lòng bàn tay) | Rõ, thẳng từ cổ tay lên ngón giữa | Định hướng sự nghiệp rõ ràng |
| | Bắt đầu từ gò Thái Âm | Thành công nhờ người khác/công chúng |
| | Bắt đầu từ Sinh đạo | Tự lập, gia đình hỗ trợ ban đầu |
| | Mờ / không có | Tự do, linh hoạt, sự nghiệp tự định hình |
| | Đứt đoạn | Đổi nghề, chuyển hướng |
| (phụ) Đường Thái Dương | Có, rõ | Danh tiếng, khiếu nghệ thuật |
| (phụ) Đường hôn nhân (cạnh bàn tay dưới ngón út) | 1 đường rõ | Tình cảm sâu sắc, bền lâu |

### 13.2 Các gò
| Gò | Vị trí | Nổi đầy → | Phẳng → |
|---|---|---|---|
| Kim Tinh (Venus) | Gốc ngón cái | Ấm áp, yêu đời, giàu cảm xúc | Điềm đạm, tiết chế |
| Mộc Tinh (Jupiter) | Dưới ngón trỏ | Tham vọng, khả năng lãnh đạo | Khiêm tốn |
| Thổ Tinh (Saturn) | Dưới ngón giữa | Nghiêm túc, trách nhiệm, chiêm nghiệm | Vô tư, dễ hòa nhập |
| Thái Dương (Apollo) | Dưới ngón áp út | Nghệ thuật, tự tin, thích tỏa sáng | Thực tế, giản dị |
| Thủy Tinh (Mercury) | Dưới ngón út | Giao tiếp, kinh doanh, nhanh nhạy | Kiệm lời |
| Thái Âm (Luna) | Cạnh bàn tay đối diện ngón cái, phía dưới | Trực giác, tưởng tượng, mơ mộng | Thực tế |
| Hỏa Tinh (Mars) | Hai bên lòng bàn tay (trên/dưới) & "đồng bằng Hỏa Tinh" giữa lòng | Can đảm, kiên trì | Ôn hòa, tránh xung đột |

### 13.3 Hình bàn tay
| Tứ nguyên tố (Tây) | Đặc điểm | Ngũ hành tương ứng (Đông) | Tính cách |
|---|---|---|---|
| Đất (Earth) | Lòng vuông, ngón ngắn, da dày | **Thổ** (dày, chắc, thô) / **Kim** (vuông vức) | Thực tế, đáng tin, chăm chỉ |
| Khí (Air) | Lòng vuông, ngón dài | **Kim**/**Mộc** | Lý trí, giao tiếp, ham hiểu biết |
| Lửa (Fire) | Lòng dài, ngón ngắn | **Hỏa** (đầu ngón nhọn, thon, hồng hào) | Nhiệt huyết, hành động, bốc đồng |
| Nước (Water) | Lòng dài, ngón dài, mềm | **Thủy** (tròn, mềm, đầy đặn) / **Mộc** (thon dài, khớp rõ) | Nhạy cảm, trực giác, nghệ sĩ |
Ngũ hành bàn tay: **Kim** vuông, ngay ngắn · **Mộc** thon dài, khớp xương lộ · **Thủy** tròn, mềm, mập · **Hỏa** nhọn đầu ngón, gân lộ · **Thổ** dày, thô, nặng. (Hai hệ không ánh xạ 1-1 → app cho chọn một hệ, ghi rõ.)

---

## Ca kiểm thử máy chạy được

Định dạng ngày: `dd/mm/yyyy`; giờ `HH:MM` giờ VN (UTC+7). Âm lịch `ngày/tháng[N]/năm`.

### P1 — Âm lịch
| ID | Hàm | Đầu vào | Kỳ vọng |
|---|---|---|---|
| L01–L11 | solar2lunar | Tết bảng 1.3 (25/01/2020 … 02/02/2030) | `1/1/<năm>`, leap=0 |
| L12 | solar2lunar | 23/05/2020 | 1/4N/2020 |
| L13 | solar2lunar | 21/06/2020 | 1/5/2020 |
| L14 | solar2lunar | 22/03/2023 | 1/2N/2023 |
| L15 | solar2lunar | 20/04/2023 | 1/3/2023 |
| L16 | solar2lunar | 25/07/2025 | 1/6N/2025 |
| L17 | solar2lunar | 20/08/2025 | 27/6N/2025 |
| L18 | solar2lunar | 23/06/2028 | 1/5N/2028 |
| L19 | solar2lunar | 22/12/2033 | 1/11N/2033 |
| L20 | solar2lunar | 01/01/2000 | 25/11/1999 |
| L21 | solar2lunar | 25/12/2026 | 17/11/2026 |
| L22 | lunar2solar | 1/1/1985 | 21/01/1985 |
| L23 | lunar2solar | 1/1/2007 | 17/02/2007 |
| L24 | lunar2solar | 1/1/1968 | 29/01/1968 |
| L25 | lunar2solar | 1/7N/1987 | 24/08/1987 |
| L26 | leapMonth(năm) | 2017, 2020, 2023, 2025, 2028, 2026 | 6, 4, 2, 6, 5, 0 (không nhuận) |
| L27 | lunar2solar (leap không hợp lệ) | 1/6N/2026 | lỗi / null |

### P2 — Can chi
| ID | Đầu vào | Kỳ vọng |
|---|---|---|
| C01 | JD(01/01/2000) | 2451545; ngày **Mậu Ngọ** |
| C02 | JD(25/12/2026) | 2461400; ngày **Quý Dậu**; tháng âm Canh Tý; năm Bính Ngọ |
| C03 | 01/01/2024 | ngày Giáp Tý; tháng âm Giáp Tý; năm Quý Mão |
| C04 | 17/02/2026 | ngày Nhâm Tuất; tháng Canh Dần; năm Bính Ngọ |
| C05 | 09/02/2026 | ngày Giáp Dần; tháng âm **Kỷ Sửu**; năm Ất Tỵ |
| C06 | 15/05/1990 | ngày Canh Thìn |
| C07 | năm 1984 / 2026 / 1990 | Giáp Tý / Bính Ngọ / Canh Ngọ |
| C08 | giờ của ngày Canh, 10:30 | Tân Tỵ |
| C09 | giờ của ngày Mậu Ngọ, 12:00 | Mậu Ngọ |
| C10 | 23:30 ngày 01/01/2000 (quy tắc 23h) | ngày Kỷ Mùi, giờ Giáp Tý |

### P4 — Hoàng đạo / giờ hoàng đạo (ngày: tra theo tháng âm)
| ID | Ngày dương | Âm | Chi ngày | Thần ngày | Giờ hoàng đạo |
|---|---|---|---|---|---|
| H01 | 01/01/2000 | 25/11 | Ngọ | Tư Mệnh (HĐ) | Tý, Sửu, Mão, Ngọ, Thân, Dậu |
| H02 | 01/01/2024 | 20/11 | Tý | Kim Quỹ (HĐ) | Tý, Sửu, Mão, Ngọ, Thân, Dậu |
| H03 | 25/12/2026 | 17/11 | Dậu | Minh Đường (HĐ) | Tý, Dần, Mão, Ngọ, Mùi, Dậu |
| H04 | 17/02/2026 | 1/1 | Tuất | Tư Mệnh (HĐ) | Dần, Thìn, Tỵ, Thân, Dậu, Hợi |
| H05 | 07/02/2026 | 20/12 | Tý | **Thiên Hình (Hắc)** | Tý, Sửu, Mão, Ngọ, Thân, Dậu |
| H06 | 09/02/2026 | 22/12 | Dần | Kim Quỹ (HĐ) | Tý, Sửu, Thìn, Tỵ, Mùi, Tuất |
| H07 | 03/03/2026 | 15/1 | Tý | Thanh Long (HĐ) | Tý, Sửu, Mão, Ngọ, Thân, Dậu |
| H08 | 16/04/2026 | 29/2 | Thân | Bạch Hổ (Hắc) | Tý, Sửu, Thìn, Tỵ, Mùi, Tuất |
| H09 | 23/05/2020 | 1/4N | Dần | Thiên Lao (Hắc) — nhuận dùng như tháng 4 | Tý, Sửu, Thìn, Tỵ, Mùi, Tuất |
| H10 | 24/02/2026 | 8/1 | Tỵ | Kim Đường (HĐ) | Sửu, Thìn, Ngọ, Mùi, Tuất, Hợi |

### P5 — Thập nhị trực (theo tiết khí) + 28 tú + ngày kỵ
| ID | Ngày dương | Tiết/chi tháng | Trực | Tú | Ngày kỵ |
|---|---|---|---|---|---|
| T01 | 01/01/2000 | Đông chí / Tý | Phá | Vị | — |
| T02 | 01/01/2024 | Đông chí / Tý | Kiến | Tất | — |
| T03 | 25/12/2026 | Đông chí / Tý | Thu | Lâu | — |
| T04 | 07/02/2026 | Lập xuân / Dần | Khai | Đê | — |
| T05 | 09/02/2026 | Lập xuân / Dần | **Kiến** | Tâm | Tam nương (22) |
| T06 | 13/02/2026 | Lập xuân / Dần | Định | Ngưu | — |
| T07 | 17/02/2026 | Lập xuân / Dần | Thành | Thất | Thọ tử (T1, ngày Tuất) |
| T08 | 06/12/2026 | Tiểu tuyết / Hợi | Bình | Tinh | — |
| T09 | 07/12/2026 (ngày giao Đại tuyết) | Đại tuyết / Tý | **Bình** (lặp trực) | Trương | — |
| T10 | 29/01/2025 | Đại hàn / Sửu | Thu | Sâm | Thọ tử (T1, ngày Tuất) |
| T11 | 19/02/2026 (3/1 âm, Giáp Tý) | Vũ thủy / Dần | Khai | Khuê | Tam nương + Sát chủ dương |
| T12 | 21/02/2026 (5/1 âm) | Vũ thủy / Dần | Kiến | Vị | Nguyệt kỵ |
| T13 | 24/02/2026 (8/1 âm, Kỷ Tỵ) | Vũ thủy / Dần | Bình | Chủy | Sát chủ âm |
| T14 | 01/03/2026 (13/1 âm, Giáp Tuất) | Vũ thủy / Dần | Thành | Tinh | Tam nương + Dương công kỵ + Thọ tử |
| T15 | 03/03/2026 (15/1 âm, Bính Tý) | Vũ thủy / Dần | Khai | Dực | Sát chủ dương |

### P8 — Bát tự
| ID | Đầu vào | Kỳ vọng 4 trụ (Năm · Tháng · Ngày · Giờ) | Khác |
|---|---|---|---|
| B01 | Nam 15/05/1990 10:30 | Canh Ngọ · Tân Tỵ · Canh Thìn · Tân Tỵ | Nhật chủ Canh Kim; đếm Kim4 Hỏa3 Thổ1 Mộc0 Thủy0; 47% → Trung hòa |
| B02 | Nữ 03/02/1995 14:00 | **Giáp Tuất** · Đinh Sửu · Ất Sửu · Quý Mùi | trước Lập Xuân; Thổ4 Mộc2 Hỏa1 Thủy1 Kim0; 21% → Thân nhược |
| B03 | 04/02/1995 20:00 | Ất Hợi · Mậu Dần · Bính Dần · Mậu Tuất | sau Lập Xuân |
| B04 | 01/01/2000 23:30 | Kỷ Mão · Bính Tý · Kỷ Mùi · Giáp Tý | quy tắc 23h |
| B05 | 01/01/2000 12:00 | Kỷ Mão · Bính Tý · Mậu Ngọ · Mậu Ngọ | |
| B06 | 25/12/2026 09:00 | Bính Ngọ · Canh Tý · Quý Dậu · Đinh Tỵ | |
| B07 | 10/02/2024 00:30 | Giáp Thìn · Bính Dần · Giáp Thìn · Giáp Tý | |
| B08 | thapThan(Canh, Bính) / (Canh, Đinh) / (Ất, Quý) | Thất Sát / Chính Quan / Thiên Ấn | |

### P9 — Tử vi
| ID | Đầu vào | Kỳ vọng |
|---|---|---|
| V01 | Nam 15/03/1984 08:30 (13/2 Giáp Tý, giờ Thìn) | Mệnh Hợi (Ất Hợi), Thân Mùi (Tài Bạch), **Hỏa lục cục**; Tử Vi Hợi, Thiên Cơ Tuất, Thái Dương Thân, Vũ Khúc Mùi, Thiên Đồng Ngọ, Liêm Trinh Mão, Thiên Phủ Tỵ, Thái Âm Ngọ, Tham Lang Mùi, Cự Môn Thân, Thiên Tướng Dậu, Thiên Lương Tuất, Thất Sát Hợi, Phá Quân Mão; Lộc Tồn Dần, Kình Mão, Đà Sửu; Xương Ngọ, Khúc Thân; Tả Tỵ, Hữu Dậu; Khôi Sửu, Việt Mùi; Kiếp Mão, Không Mùi; Hỏa Ngọ, Linh Ngọ; Hóa Lộc Liêm Trinh, Quyền Phá Quân, Khoa Vũ Khúc, Kỵ Thái Dương; Tràng Sinh tại Dần (thuận); đại hạn Mệnh 6–15 |
| V02 | Nam 20/11/1993 01:00 (7/10 Quý Dậu, giờ Sửu) | Mệnh Tuất (Nhâm Tuất), Thân Tý, **Thủy nhị cục**; Tử Vi Thìn, Thiên Cơ Mão, Thái Dương Sửu, Vũ Khúc Tý, Thiên Đồng Hợi, Liêm Trinh Thân, Thiên Phủ Tý, Thái Âm Sửu, Tham Lang Dần, Cự Môn Mão, Thiên Tướng Thìn, Thiên Lương Tỵ, Thất Sát Ngọ, Phá Quân Tuất; Tràng Sinh tại Thân (nghịch); đại hạn Tuất 2–11, Dậu 12–21 |
| V03 | Nữ 15/05/1990 10:30 (21/4 Canh Ngọ, giờ Tỵ) | Mệnh Tý (Mậu Tý), Thân Tuất, **Hỏa lục cục**; Tử Vi Dần, Thiên Phủ Dần, Thiên Cơ Sửu, Thái Dương Hợi, Vũ Khúc Tuất, Thiên Đồng Dậu, Liêm Trinh Ngọ, Thái Âm Mão, Tham Lang Thìn, Cự Môn Tỵ, Thiên Tướng Ngọ, Thiên Lương Mùi, Thất Sát Thân, Phá Quân Tý; đại hạn Tý 6–15, Hợi 16–25 (nghịch) |
| V04 | tuViPos(cục, ngày) | đúng toàn bộ bảng 9.3 (150 giá trị) |
| V05 | Bất biến | Phủ = (4−TV) mod 12; Thất Sát = Phủ+6; Phá Quân = Thiên Tướng+6; Thân ∈ {Mệnh, Phúc Đức, Quan Lộc, Thiên Di, Tài Bạch, Phu Thê} với mọi tháng × giờ |

### P10 — Bát trạch & nạp âm
| ID | Đầu vào | Kỳ vọng |
|---|---|---|
| F01 | Nam 1990 / Nữ 1990 | Khảm (Đông tứ mệnh) / Cấn (Tây tứ mệnh) |
| F02 | Nam 1995 / Nữ 1995 | Khôn (K=5→2) / Khảm |
| F03 | Nam 2000 / Nữ 2000 | Ly / Càn |
| F04 | Nam 1984 / Nữ 1984 | Đoài / Cấn |
| F05 | Nữ 1986 / Nam 1986 | Khảm / Khôn |
| F06 | Nữ 2024 / Nam 2024 | Chấn / Chấn |
| F07 | hướng(Khảm) | SK Đông Nam, TY Đông, DN Nam, PV Bắc, TM Tây Nam, NQ Đông Bắc, LS Tây Bắc, HH Tây |
| F08 | hướng(Càn) | SK Tây, TY Đông Bắc, DN Tây Nam, PV Tây Bắc, TM Nam, NQ Đông, LS Bắc, HH Đông Nam |
| F09 | du niên(Khảm → Ly) / (Đoài → Cấn) / (Khảm → Đoài) | Diên Niên / Diên Niên / Họa Hại |
| F10 | nạp âm Giáp Tý / Mậu Ngọ / Quý Dậu / Bính Ngọ / Canh Ngọ / Nhâm Tuất | Hải Trung Kim / Thiên Thượng Hỏa / Kiếm Phong Kim / Thiên Hà Thủy / Lộ Bàng Thổ / Đại Hải Thủy |
| F11 | 60 hoa giáp | công thức hành (10.3) khớp cả 60 |
| F12 | Điểm hợp Nam 1990 × Nữ 1992 / Nam 1984 × Nữ 1990 | 7.0 / 6.0 |

### P12 — Thần số học
| ID | Đầu vào | Kỳ vọng (Chủ đạo, Sứ mệnh, Linh hồn, Nhân cách, Ngày sinh, Năm cá nhân 2026) |
|---|---|---|
| N01 | "Nguyễn Văn An", 15/05/1990 | 3, 3, 8, 4, 6, 3 |
| N02 | "Trần Thị Thúy Hằng", 29/11/1984 | 8, 5, 3, 11, 11, 5 |
| N03 | "Lê Minh Đức", 04/07/2002 | 6, 8, 8, 9, 4, 3 |
| N04 | "Phạm Ngọc Yến", 09/09/1999 | 1, 4, 1, 3, 9, 1 |
| N05 | Chủ đạo 07/07/1981 · 25/11/1982 · 05/11/1986 | 6 · 2 · 22 |
| N06 | chuẩn hóa "Đặng Thùy Dương" | "DANGTHUYDUONG" |
