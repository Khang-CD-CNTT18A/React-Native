# BAI 03 - BT04: PROFILE APP

## 1. Thông tin bài tập

- **Tên ứng dụng:** ProfileApp
- **Bài thực hành:** Bt04 – Quản lý hồ sơ sinh viên
- **Nền tảng:** React Native
- **Công cụ:** Expo Snack
- **Lưu trữ dữ liệu:** AsyncStorage

## 2. Link ứng dụng Expo Snack

[Nhấn vào đây để chạy ứng dụng ProfileApp][https://snack.expo.dev/@lamminhkhang/profileapp]

## 3. Giới thiệu

ProfileApp là ứng dụng quản lý hồ sơ sinh viên được xây dựng bằng React Native. Ứng dụng cho phép người dùng nhập, lưu trữ, xem, cập nhật và xóa thông tin cá nhân của sinh viên.

Dữ liệu được lưu bằng AsyncStorage nên vẫn được giữ lại khi đóng và mở lại ứng dụng.

## 4. Các chức năng chính

- Nhập mã sinh viên.
- Nhập họ và tên.
- Nhập lớp.
- Nhập địa chỉ email.
- Nhập sở thích.
- Kiểm tra các trường bắt buộc trước khi lưu.
- Kiểm tra định dạng email.
- Lưu thông tin bằng AsyncStorage.
- Tự động đọc và hiển thị hồ sơ đã lưu khi mở ứng dụng.
- Cập nhật thông tin hồ sơ sinh viên.
- Xóa hồ sơ với hộp thoại xác nhận.

## 5. Các Component sử dụng

### App.js
- Là component chính của ứng dụng.
- Quản lý trạng thái hồ sơ sinh viên.
- Đọc, lưu, cập nhật và xóa dữ liệu bằng AsyncStorage.
- Điều khiển hộp thoại thông báo và xác nhận.

### ProfileForm.js
- Hiển thị biểu mẫu nhập thông tin sinh viên.
- Kiểm tra dữ liệu bắt buộc.
- Kiểm tra định dạng email.
- Gửi dữ liệu để lưu hoặc cập nhật hồ sơ.

### ProfileDisplay.js
- Hiển thị thông tin hồ sơ sinh viên.
- Cung cấp chức năng cập nhật hồ sơ.
- Cung cấp chức năng xóa hồ sơ.

## 6. Công nghệ sử dụng

- React Native
- JavaScript
- React Hooks: useState, useEffect
- AsyncStorage
- React Native StyleSheet
- React Native Modal

## 7. Hình ảnh giao diện ứng dụng

### 7.1. Giao diện nhập hồ sơ sinh viên

![alt text](bai03.bt04.1.jpg)

### 7.2. Giao diện hồ sơ sinh viên sau khi lưu

![alt text](bai03.bt04.2.jpg)

### 7.3. Giao diện cập nhật hồ sơ

![alt text](bai03.bt04.3.jpg)

### 7.4. Hộp thoại xác nhận xóa hồ sơ

![alt text](bai03.bt04.4.jpg)

## 8. Cấu trúc thư mục

```text
Bt04/
├── App.js
├── Readme.md
├── components/
│   ├── ProfileForm.js
│   └── ProfileDisplay.js
└── image/
    ├── form.jpg
    ├── profile.jpg
    ├── update.jpg
    └── delete.jpg
```

## 9. Kết luận

Qua bài thực hành ProfileApp, em đã vận dụng kiến thức React Native để xây dựng ứng dụng quản lý hồ sơ sinh viên, biết cách tách giao diện thành các Component riêng biệt, kiểm tra dữ liệu đầu vào và sử dụng AsyncStorage để lưu trữ dữ liệu trên thiết bị.

Ứng dụng đáp ứng các chức năng nhập, lưu, đọc, cập nhật và xóa hồ sơ sinh viên theo yêu cầu bài thực hành.