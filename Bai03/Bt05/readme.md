# BT05 - DEVICE STATE APP

## 1. Giới thiệu
**DeviceStateApp** là ứng dụng React Native được xây dựng nhằm thực hành quản lý trạng thái hoạt động của ứng dụng và theo dõi trạng thái kết nối mạng trên thiết bị.

Ứng dụng sử dụng `AppState` để theo dõi trạng thái Foreground/Background và `NetInfo` để kiểm tra kết nối Internet.

## 2. Công nghệ sử dụng
- React Native
- Expo SDK 58.0.0
- JavaScript
- React Hooks (`useState`, `useEffect`)
- AppState API
- NetInfo (`@react-native-community/netinfo`)
- React Native Paper
- Expo Vector Icons

## 3. Chức năng chính

### 3.1. Theo dõi trạng thái ứng dụng
- Hiển thị trạng thái hoạt động hiện tại.
- Nhận biết ứng dụng đang ở Foreground, Background hoặc Inactive.
- Tự động cập nhật khi trạng thái ứng dụng thay đổi.

### 3.2. Theo dõi kết nối mạng
- Kiểm tra thiết bị có kết nối mạng hay không.
- Hiển thị loại kết nối mạng.
- Màu xanh khi có kết nối.
- Màu đỏ khi mất kết nối.

### 3.3. Lịch sử sự kiện
- Ghi nhận thời điểm ứng dụng chuyển sang Background.
- Ghi nhận thời điểm ứng dụng quay lại Foreground.
- Ghi nhận các sự kiện thay đổi kết nối mạng.
- Hiển thị tối đa 5 sự kiện gần nhất.

### 3.4. Quản lý Listener
- Sử dụng `useEffect` để đăng ký các Listener.
- Tự động cập nhật dữ liệu khi có thay đổi.
- Hủy Listener khi Component bị tháo gỡ để tránh rò rỉ bộ nhớ.

## 4. Cấu trúc thư mục

```text
Bt05/
│
├── App.js
│
└── components/
    ├── StatusCard.js
    └── EventHistory.js
```

## 5. Mô tả các Component

| Tập tin | Chức năng |
|---|---|
| `App.js` | Quản lý trạng thái ứng dụng, kết nối mạng và lịch sử sự kiện. |
| `StatusCard.js` | Hiển thị thông tin trạng thái ứng dụng và mạng. |
| `EventHistory.js` | Hiển thị danh sách 5 sự kiện gần nhất. |

## 6. Link chạy ứng dụng

**Expo Snack:**  
[Dán link Expo Snack của DeviceStateApp tại đây][https://snack.expo.dev/@lamminhkhang/devicestateapp]

## 7. Hình ảnh kết quả

### Giao diện chính

![alt text](bai03.bt05.1.jpg)

### Trạng thái kết nối mạng

![alt text](bai03.bt05.2.jpg)

### Lịch sử sự kiện

![alt text](bai03.bt05.3.jpg)

## 8. Kết luận

Sau khi hoàn thành bài thực hành, em đã hiểu cách sử dụng AppState API để theo dõi trạng thái hoạt động của ứng dụng, sử dụng NetInfo để kiểm tra kết nối mạng và quản lý Listener bằng useEffect.

Qua bài tập, em đã vận dụng được React Hooks và cách chia giao diện thành các Component riêng biệt trong React Native.
