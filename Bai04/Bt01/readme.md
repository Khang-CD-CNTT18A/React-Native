# Bai04 - Bt01: SettingsApp

## 1. Giới thiệu

**SettingsApp** là ứng dụng React Native được xây dựng bằng Expo, giúp người dùng quản lý và tùy chỉnh các cài đặt cá nhân ngay trên thiết bị.

Ứng dụng sử dụng AsyncStorage để lưu trữ dữ liệu, giúp các thiết lập được giữ nguyên khi đóng và mở lại ứng dụng.

**Link app

[https://snack.expo.dev/@lamminhkhang/settingsapp]

## 2. Công nghệ sử dụng

- React Native
- Expo SDK 58
- JavaScript
- AsyncStorage
- React Hooks (`useState`, `useEffect`)
- React Native Modal

## 3. Chức năng chính

### 3.1. Cài đặt thông tin cá nhân
- Nhập và chỉnh sửa họ tên.
- Nhập và chỉnh sửa email.
- Lựa chọn ngôn ngữ.

### 3.2. Cài đặt giao diện
- Chuyển đổi giao diện sáng và tối.
- Điều chỉnh kích thước chữ.
- Xem trước nội dung theo cỡ chữ đã chọn.

### 3.3. Cài đặt thông báo
- Bật thông báo.
- Tắt thông báo.

### 3.4. Lưu cài đặt
- Sử dụng AsyncStorage để lưu dữ liệu.
- Tự động lưu khi cài đặt thay đổi.
- Tải lại cài đặt đã lưu khi mở ứng dụng.

### 3.5. Khôi phục cài đặt mặc định
- Nhấn nút Khôi phục cài đặt mặc định.
- Hiển thị hộp thoại xác nhận.
- Có thể chọn Hủy hoặc Đồng ý.
- Khi xác nhận, tất cả cài đặt được đưa về giá trị mặc định.
- Lưu lại cài đặt mặc định bằng AsyncStorage.
- Hiển thị thông báo kết quả.

## 4. Cấu trúc thư mục

```text
Bt01/
├── components/
│   ├── Header.js
│   ├── ProfileSettings.js
│   ├── AppearanceSettings.js
│   ├── NotificationSettings.js
│   └── ResetButton.js
├── App.js
├── package.json
└── README.md
```

## 5. Cài đặt và chạy ứng dụng

Bước 1: Cài đặt các thư viện cần thiết.

```bash
npm install
```

Bước 2: Khởi động ứng dụng Expo.

```bash
npx expo start
```

Bước 3: Quét mã QR bằng Expo Go hoặc chạy trên thiết bị giả lập Android.

## 6. Hình ảnh ứng dụng

### Giao diện chính

![alt text](anh.1.jpg)

### Cài đặt thông tin cá nhân

![alt text](anh.2.jpg)

### Cài đặt giao diện và Cài đặt thông báo

![alt text](anh.3.jpg)

### Hộp thoại khôi phục mặc định

![alt text](anh.4.jpg)

*Lưu ý: Thay các đường dẫn ảnh mẫu bằng ảnh chụp thực tế của ứng dụng.*

## 7. Kết quả đạt được

- Xây dựng được ứng dụng quản lý cài đặt cá nhân bằng React Native.
- Thực hiện được chức năng thay đổi giao diện sáng/tối.
- Điều chỉnh được kích thước chữ.
- Lưu và đọc dữ liệu bằng AsyncStorage.
- Xây dựng hộp thoại xác nhận khôi phục cài đặt mặc định.
- Tổ chức mã nguồn thành các Component riêng biệt.

## 8. Thông tin bài tập

- **Phần:** Bai04
- **Bài tập:** Bt01
- **Tên ứng dụng:** SettingsApp
- **Môi trường:** Expo Snack / Expo
- **Ngôn ngữ:** JavaScript