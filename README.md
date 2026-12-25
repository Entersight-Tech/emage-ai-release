<p align="center">
  <img src="images/banner.jpg" alt="Người mẫu AI Sienna mặc cùng một bộ đồ trong năm bức ảnh tạo bằng Emage AI" width="100%">
</p>

# Emage AI: có gì mới

**Emage AI là phòng chụp AI cho thời trang, sản phẩm của Entersight (tên cũ MUSE Studio).** Từ ảnh sản phẩm, Emage AI tạo ảnh người mẫu mặc đúng bộ đồ đó, rồi đổi dáng, đổi nền, trang điểm và xuất packshot.

[Trang chủ](https://emageai.studio/?utm_source=github&utm_medium=referral&utm_campaign=release-repo) · [Đăng ký trải nghiệm](https://emageai.studio/contact?utm_source=github&utm_medium=referral&utm_campaign=release-repo) · [Blog](https://emageai.studio/blog?utm_source=github&utm_medium=referral&utm_campaign=release-repo) · [Lịch sử cập nhật](CHANGELOG.md) · [English](README.en.md)

## Mới cập nhật

<!-- release:notes -->
### 2.7.1 · 25/12/2026 · File ảnh có nhãn AI, ít chữ lạ trên áo hơn

- **Mới:** Ảnh tạo trong Studio và ảnh Upscale có sẵn nhãn nguồn AI trong file.
- **Sửa lỗi:** Giảm việc AI tự thêm chữ, số hoặc logo không có trên món đồ.
- **Sửa lỗi:** Giảm việc Đổi Pose lấy nhầm người trong ảnh bối cảnh.
- **Sửa lỗi:** Packshot làm theo món được nhắc trong ô ghi chú.
- **Tốt hơn:** Trang chủ dùng ảnh người mẫu AI Sienna.

**Các bản trước**

- **2.7.0** (23/12/2026): Khớp màu theo ảnh mẫu
- **2.6.0** (16/12/2026): Vóc dáng người mẫu đúng hơn
- **2.5.0** (13/12/2026): Người mẫu AI của riêng shop, cài lên điện thoại
- **2.4.0** (06/12/2026): Trang chủ mới, ảnh hiện nhanh hơn
- **2.3.0** (01/12/2026): Mẫu trend, đăng nhập bằng email

[Xem toàn bộ lịch sử](CHANGELOG.md)
<!-- /release:notes -->

Muốn nhận tin khi có bản mới: bấm **Watch → Custom → Releases** ở đầu trang này.

## Emage AI làm được gì

| Việc | Kết quả |
|---|---|
| **Lên Model** | Ảnh sản phẩm thành ảnh người mẫu mặc đúng món đó |
| **Try-On** | Mặc một món đồ lên người mẫu trong ảnh có sẵn |
| **Đổi Pose** | Đổi dáng đứng, giữ nguyên người và đồ |
| **Makeup & Tóc** | Đổi kiểu trang điểm và tóc theo ảnh mẫu |
| **Đổi Model** | Giữ bộ đồ, đổi người mặc |
| **Sửa ảnh** | Sửa một chi tiết bằng lời |
| **Packshot** | Ảnh sản phẩm nền trơn, mặt trước, mặt sau hoặc nghiêng |
| **Canvas** | Nối nhiều bước thành một chuỗi rồi chạy một lần |
| **Tạo nhân vật AI** | Người mẫu AI của riêng shop, dùng lại cho mọi bộ ảnh |

Cùng một người mẫu AI, cùng một bộ đồ, bốn lượt tạo ảnh:

| Lên Model | Đổi Pose | Makeup & Tóc | Đổi bối cảnh |
|---|---|---|---|
| ![Người mẫu AI Sienna mặc bộ áo yếm đen và chân váy tua rua trên nền trắng](images/example-on-model.webp) | ![Sienna quay lưng, hai tay vén tóc, cùng bộ đồ](images/example-pose.webp) | ![Sienna với tóc bob uốn, cùng bộ đồ](images/example-makeup-hair.webp) | ![Sienna đứng giữa hàng cột đá, cùng bộ đồ](images/example-scene.webp) |

## Thông số

| | |
|---|---|
| Ảnh sản phẩm mỗi lượt Lên Model | 1–5 ảnh, thêm tối đa 4 phụ kiện |
| Số ảnh tạo mỗi lượt | 1, 2, 4 hoặc 8 |
| Tỉ lệ khung hình | Tự động, 3:4, 4:5, 1:1, 9:16 |
| Phóng to (Upscale) | 2× hoặc 4×; bản 4× có cạnh dài khoảng 6.000 px |
| Thời gian | Lên Model khoảng 2–3 phút một ảnh, Try-On khoảng 1–2 phút |
| File đưa vào | JPG, PNG, WebP, tối đa 20 MB một ảnh |
| Màu | 19 preset, hoặc Khớp màu theo 1–3 ảnh mẫu |
| Ánh sáng | 5 bộ đèn sẵn, tự đặt đèn trong Canvas |
| Người mẫu AI | 10 ảnh một người: 6 góc mặt, 4 ảnh toàn thân |
| Canvas | Tối đa 8 bước tạo ảnh mỗi lần chạy |
| Dùng trên | Trình duyệt máy tính và điện thoại, cài được lên màn hình chính |
| Nhãn AI | File ảnh tải về có sẵn nhãn nguồn AI |

Thông số của bản 2.7.1, ngày 25/12/2026.

## Giao diện

| Chọn việc cần làm | Chọn người mẫu |
|---|---|
| ![Bảng chọn việc trong Studio ảnh](images/studio-choose-task.webp) | ![Bảng chọn người mẫu và góc ảnh](images/studio-choose-model.webp) |
| Bảy việc với ảnh nằm trong một bảng bên trái. | AI tự chọn góc hợp với ảnh, hoặc shop tự chọn. |

### Giao diện đã đổi thế nào

| 06/2026: kho ảnh KYE | 12/2026: trang chủ Emage AI |
|---|---|
| ![Trang tìm kiếm kho ảnh của KYE, tháng 6/2026](images/history-2026-06-kye-library.jpg) | ![Trang chủ Emage AI, tháng 12/2026](images/2.7.1-home-desktop.jpg) |

| Khi nào | Đổi gì |
|---|---|
| 04/2026 | Nền đen sang nền trắng, chữ dễ đọc hơn |
| 10/2026 | Dùng được trên điện thoại, mọi trang chung một kiểu |
| 11/2026 | Studio ảnh ba phần: chọn việc, xem ảnh, dải các lượt trước |
| 12/2026 | Trang chủ mới có ảnh trước và sau, cài app lên điện thoại |

## Từ KYE đến Emage AI

| Giai đoạn | Thời gian | Bước chính |
|---|---|---|
| **KYE** (0.x) | 11/2025 – 08/2026 | Kho ảnh tự gắn thẻ, thử đồ, thư viện người mẫu, moodboard |
| **MUSE Studio** (1.x) | 09/2026 – 11/2026 | Studio dạng chat, Lên Model từng bước, Canvas |
| **Emage AI** (2.x) | từ 16/11/2026 | Tên mới, lắp đèn, packshot nhiều góc, người mẫu AI riêng, Khớp màu |

## Nên biết trước

- AI vẫn có thể sai chữ, logo, chất vải hoặc chi tiết nhỏ. Shop nên soi lại ảnh trước khi đăng.
- Chưa có tự đăng ký tài khoản. Shop để lại thông tin ở [trang liên hệ](https://emageai.studio/contact?utm_source=github&utm_medium=referral&utm_campaign=release-repo) để được mở tài khoản.
- Emage AI không liên quan tới các công ty tên "Emage" ở Singapore.

## Về repo này

Repo này chỉ chứa thông tin cập nhật, không chứa mã nguồn. Mỗi bản có một ghi chú ngắn trong [`releases/`](releases) và viết theo [RULES.md](RULES.md).

Theo dõi Emage AI: [LinkedIn](https://www.linkedin.com/company/emageai-studio) · [Instagram](https://www.instagram.com/emageai.studio) · [Threads](https://www.threads.com/@emageai.studio)

© 2026 Entersight. Ảnh và chữ trong repo thuộc Entersight.
