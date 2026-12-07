# Bai03 - Bt07: GPSApp

## 1. Giới thiệu

**GPSApp** là ứng dụng React Native được xây dựng bằng Expo Snack, sử dụng thư viện Expo Location để lấy vị trí hiện tại và theo dõi hành trình di chuyển.

Ứng dụng có giao diện LMK với tông màu đen và vàng, hỗ trợ lưu lịch sử hành trình trên thiết bị.

## 2. Công nghệ sử dụng

- React Native
- Expo Snack (Expo SDK 58)
- JavaScript
- expo-location
- expo-task-manager
- expo-clipboard
- @react-native-async-storage/async-storage

## 3. Chức năng chính

- Xin quyền truy cập vị trí từ thiết bị.
- Hiển thị vĩ độ và kinh độ hiện tại.
- Hiển thị độ chính xác GPS.
- Hiển thị thời gian cập nhật vị trí.
- Bắt đầu và kết thúc hành trình.
- Theo dõi vị trí khi ứng dụng đang hoạt động.
- Tính toán tổng quãng đường di chuyển.
- Hiển thị số lượng điểm GPS đã ghi nhận.
- Lưu lịch sử hành trình bằng AsyncStorage.
- Sao chép thông tin hành trình bằng Clipboard.
- Thông báo khi người dùng chưa cấp quyền vị trí.

## 4. Cấu trúc thư mục

```text
Bt07/
├── App.js
├── package.json
├── components/
│   ├── Header.js
│   ├── LocationInfo.js
│   ├── TrackingControls.js
│   ├── TripSummary.js
│   └── HistoryCard.js
└── README.md
```

## 5. Các Component

| Component | Chức năng |
|---|---|
| Header | Hiển thị tiêu đề GPSApp |
| LocationInfo | Hiển thị thông tin vị trí GPS |
| TrackingControls | Điều khiển bắt đầu và kết thúc hành trình |
| TripSummary | Hiển thị quãng đường và số điểm GPS |
| HistoryCard | Hiển thị lịch sử hành trình và chức năng sao chép |

## 6. Hình ảnh ứng dụng

### Giao diện chính

![alt text](bai03.bt07.1.jpg)

### Thông tin vị trí GPS

![alt text](bai03.bt07.2.jpg)

### Thống kê quãng đường

![alt text](bai03.bt07.3.jpg)

### Lịch sử hành trình

![alt text](bai03.bt07.4.jpg)

### Sao chép thông tin hành trình

![alt text](bai03.bt07.5.jpg)

## 7. Cách chạy ứng dụng

1. Truy cập Expo Snack.
2. Mở dự án GPSApp.
3. Cài đặt các thư viện cần thiết.
4. Chạy ứng dụng.
5. Cấp quyền truy cập vị trí cho trình duyệt hoặc thiết bị.
6. Nhấn **Bắt đầu hành trình** để theo dõi vị trí.
7. Nhấn **Kết thúc hành trình** để lưu lịch sử.

**Lưu ý:** Ứng dụng hiện theo dõi vị trí khi đang hoạt động ở chế độ foreground, chưa triển khai theo dõi GPS nền khi ứng dụng chạy background.

## 8. Liên kết dự án

- **Expo Snack:** Dán [https://snack.expo.dev/@lamminhkhang/gpsapp]
- **GitHub:** https://github.com/Khang-CD-CNTT18A/React-Native/tree/main/Bai03/Bt07

## 9. Kết luận

Qua bài thực hành Bt07, em đã vận dụng React Native và Expo Location để xây dựng ứng dụng theo dõi vị trí GPS. Đồng thời, em đã thực hành sử dụng AsyncStorage để lưu dữ liệu, Clipboard để sao chép thông tin và AppState để xử lý trạng thái hoạt động của ứng dụng.
