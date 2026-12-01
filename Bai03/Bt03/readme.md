# Bài 03 - Bài tập 03: ScreenApp

## 1. Thông tin bài tập

- **Tên ứng dụng:** ScreenApp
- **Chủ đề giao diện:** LMK SHOWROOM
- **Nền tảng:** React Native
- **Công cụ thực hiện:** Expo Snack
- **Ngôn ngữ lập trình:** JavaScript

## 2. Link ứng dụng Expo

[Expo Snack - ScreenApp][https://snack.expo.dev/@lamminhkhang/screenapp]

## 3. Mục tiêu bài thực hành

- Hiển thị chiều rộng và chiều cao vùng hiển thị.
- Xác định giao diện đang ở chế độ ngang hay dọc.
- Xây dựng danh sách gồm 6 thẻ sản phẩm.
- Tự động thay đổi số cột theo kích thước màn hình.
- Cập nhật giao diện khi kích thước cửa sổ thay đổi.
- Tách mỗi thẻ sản phẩm thành một Component riêng.

## 4. Mô tả chức năng

### 4.1. Thông tin màn hình

Sử dụng `useWindowDimensions()` để lấy thông tin:

- Chiều rộng màn hình (width).
- Chiều cao màn hình (height).
- Chế độ hiển thị ngang hoặc dọc.

### 4.2. Giao diện danh sách sản phẩm

Ứng dụng hiển thị 6 mẫu siêu xe:

1. Lamborghini Revuelto
2. Ferrari SF90
3. Porsche 911
4. McLaren 750S
5. Bugatti Chiron
6. Koenigsegg Jesko

### 4.3. Giao diện thích ứng

Số cột tự động thay đổi theo chiều rộng vùng hiển thị:

| Chiều rộng | Số cột |
|---|---|
| Dưới 550 px | 1 cột |
| Từ 550 đến dưới 900 px | 2 cột |
| Từ 900 px trở lên | 3 cột |

### 4.4. Tách Component sản phẩm

Component `ProductCard.js` được tạo riêng trong thư mục `components`.

Nhiệm vụ:
- Hiển thị hình ảnh hoặc biểu tượng sản phẩm.
- Hiển thị tên xe.
- Hiển thị mô tả sản phẩm.
- Hiển thị giá bán.

Component này được import vào `App.js` và tái sử dụng cho cả 6 sản phẩm.

## 5. Công nghệ sử dụng

- React Native
- Expo Snack
- JavaScript
- `useWindowDimensions`
- `FlatList`
- `StyleSheet`
- React Component
- Props

## 6. Cấu trúc thư mục

```text
Bai03/
└── Bt03/
    ├── App.js
    ├── Readme.md
    │
    ├── components/
    │   └── ProductCard.js
    │
    └── image/
        ├── portrait.jpg
        ├── landscape.jpg
        ├── tablet.jpg
        └── desktop.jpg
```

## 7. Hình ảnh giao diện

### 7.1. Giao diện màn hình dọc

![alt text](bai03.bt03.1.jpg)

### 7.2. Giao diện màn hình ngang

![alt text](bai03.bt03.2.jpg)

### 7.3. Giao diện hai cột

![alt text](bai03.bt03.3.jpg)

### 7.4. Giao diện ba cột

![alt text](bai03.bt03.4.jpg)

## 8. Kết luận

Qua bài thực hành, em đã vận dụng kiến thức React Native để xây dựng giao diện thích ứng với kích thước màn hình. Biết cách sử dụng `useWindowDimensions()` để theo dõi chiều rộng, chiều cao, xác định hướng hiển thị và thay đổi số cột sản phẩm.

Ngoài ra, em đã biết cách tách giao diện thẻ sản phẩm thành Component riêng, truyền dữ liệu thông qua Props và tái sử dụng Component trong danh sách sản phẩm.

**Bài thực hành đã hoàn thành.**
