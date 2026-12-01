# Bài 03 - Bài tập 02: ClipboardApp

## 1. Thông tin bài tập

- **Tên ứng dụng:** ClipboardApp
- **Nền tảng:** React Native
- **Công cụ thực hiện:** Expo Snack
- **Ngôn ngữ lập trình:** JavaScript

## 2. Link ứng dụng Expo

[Expo Snack - ClipboardApp][https://snack.expo.dev/@lamminhkhang/clipboardapp]

## 3. Mô tả chức năng

Ứng dụng ClipboardApp được xây dựng nhằm thực hành thao tác sao chép và dán nội dung văn bản bằng React Native.

Các chức năng chính:

- **Nhập nội dung:** Cho phép người dùng nhập văn bản vào ô nhập liệu.
- **Sao chép:** Sao chép nội dung văn bản vào Clipboard.
- **Dán:** Lấy nội dung đã sao chép và hiển thị trên giao diện.
- **Xóa:** Xóa nội dung nhập và nội dung đã dán trên giao diện.
- **Đếm ký tự:** Tự động cập nhật số lượng ký tự khi người dùng nhập văn bản.
- **Kiểm tra dữ liệu:** Thông báo khi người dùng chưa nhập nội dung mà nhấn Sao chép.
- **Ẩn bàn phím:** Tự động ẩn bàn phím sau khi thực hiện sao chép.

## 4. Công nghệ sử dụng

- React Native
- Expo Snack
- JavaScript
- React Hooks (`useState`)
- Expo Clipboard (`expo-clipboard`)
- TextInput
- TouchableOpacity
- ScrollView
- StyleSheet
- Keyboard

## 5. Các thành phần chính trong App.js

| Thành phần | Chức năng |
|---|---|
| `TextInput` | Nhập nội dung văn bản |
| `TouchableOpacity` | Tạo các nút chức năng |
| `handleCopy()` | Xử lý sao chép |
| `handlePaste()` | Xử lý dán nội dung |
| `handleClear()` | Xử lý xóa nội dung |
| `useState` | Quản lý trạng thái ứng dụng |
| `Clipboard` | Truy cập Clipboard |
| `Keyboard.dismiss()` | Ẩn bàn phím |

## 6. Cấu trúc thư mục

```text
Bai03/
└── Bt02/
    ├── App.js
    ├── Readme.md
    └── image/
        ├── home.jpg
        ├── input.jpg
        ├── copy.jpg
        ├── paste.jpg
        └── clear.jpg
```

## 7. Hình ảnh giao diện ứng dụng

### 7.1. Giao diện chính

![alt text](bai03.bt02.1.jpg)

### 7.2. Chức năng sao chép

![alt text](bai03.bt02.2.jpg)

### 7.3. Chức năng dán

![alt text](bai03.bt02.3.jpg)

### 7.4. Chức năng xóa

![alt text](bai03.bt02.4.jpg)

## 8. Kết luận

Qua bài thực hành, em đã vận dụng kiến thức React Native để xây dựng ứng dụng ClipboardApp, biết cách sử dụng Expo Clipboard để sao chép và dán văn bản, xử lý sự kiện nhấn nút, quản lý trạng thái bằng useState và hiển thị số ký tự của nội dung nhập.

**Bài thực hành đã hoàn thành.**