# BAI03 - BT06: OFFLINENOTEAPP

## 1. Giới thiệu ứng dụng

**OfflineNoteApp** là ứng dụng ghi chú ngoại tuyến được xây dựng bằng React Native và Expo Snack.

Ứng dụng cho phép người dùng tạo, chỉnh sửa, xóa, tìm kiếm và phân loại ghi chú. Dữ liệu được lưu trữ trên thiết bị bằng AsyncStorage, giúp ghi chú không bị mất khi đóng ứng dụng.

### Thông tin ứng dụng

- **Tên ứng dụng:** OfflineNoteApp
- **Nền tảng:** Expo Snack
- **Expo SDK:** 58.0.0
- **Ngôn ngữ:** JavaScript
- **Framework:** React Native

### Link ứng dụng Expo

[https://snack.expo.dev/@lamminhkhang/offlinenoteapp]

## 2. Các chức năng chính

- Thêm ghi chú mới.
- Chỉnh sửa nội dung ghi chú.
- Xóa ghi chú và xác nhận trước khi xóa.
- Tìm kiếm ghi chú theo tiêu đề và nội dung.
- Phân loại ghi chú: Cá nhân, Học tập, Công việc.
- Đánh dấu ghi chú quan trọng.
- Tự động lưu bản nháp khi ứng dụng chuyển xuống Background.
- Khôi phục bản nháp khi mở lại ứng dụng.
- Sao chép nội dung ghi chú vào Clipboard.
- Dán nội dung từ Clipboard vào trình soạn thảo.
- Lưu dữ liệu bằng AsyncStorage.

## 3. Các API sử dụng

| API | Chức năng |
|---|---|
| AsyncStorage | Lưu và khôi phục ghi chú, bản nháp |
| AppState | Theo dõi trạng thái ứng dụng và lưu bản nháp khi chuyển Background |
| Clipboard | Sao chép và dán nội dung ghi chú |
| Keyboard | Ẩn bàn phím khi lưu hoặc chuyển màn hình soạn thảo |
| PanResponder | Xử lý thao tác vuốt trái để xóa, vuốt phải để đánh dấu quan trọng |
| Alert | Hiển thị hộp thoại xác nhận trước khi xóa |

## 4. Cấu trúc mã nguồn

```text
Bt06/
├── App.js
├── components/
│   ├── Header.js
│   ├── SearchBar.js
│   ├── CategoryFilter.js
│   ├── NoteCard.js
│   ├── NoteEditor.js
│   └── EmptyState.js
└── README.md
```

### Mô tả các Component

**1. Header.js**
- Hiển thị tên ứng dụng Offline Notes.
- Hiển thị tổng số ghi chú.
- Có nút tạo ghi chú mới.

**2. SearchBar.js**
- Hiển thị ô tìm kiếm.
- Cho phép tìm kiếm theo tiêu đề và nội dung ghi chú.

**3. CategoryFilter.js**
- Hiển thị các danh mục ghi chú.
- Lọc ghi chú theo Cá nhân, Học tập, Công việc và Quan trọng.

**4. NoteCard.js**
- Hiển thị thông tin từng ghi chú.
- Hỗ trợ chỉnh sửa, sao chép, đánh dấu quan trọng và xóa.
- Sử dụng PanResponder để xử lý thao tác vuốt.

**5. NoteEditor.js**
- Hiển thị biểu mẫu thêm và chỉnh sửa ghi chú.
- Cho phép nhập tiêu đề, nội dung và chọn danh mục.
- Hỗ trợ sao chép và dán bằng Clipboard.

**6. EmptyState.js**
- Hiển thị thông báo khi danh sách ghi chú trống.

**7. App.js**
- Là thành phần chính của ứng dụng.
- Quản lý dữ liệu và trạng thái ghi chú.
- Kết nối các Component.
- Xử lý AsyncStorage, AppState, Keyboard và Alert.
- Thực hiện tìm kiếm, phân loại và lưu bản nháp.

## 5. Hình ảnh minh chứng giao diện

### Ảnh 1: Màn hình danh sách ghi chú

![alt text](bai03.bt06.1.jpg)

### Ảnh 2: Màn hình thêm ghi chú

![alt text](bai03.bt06.2.jpg)

### Ảnh 3: Màn hình chỉnh sửa ghi chú

![alt text](bai03.bt06.3.jpg)

### Ảnh 4: Chức năng tìm kiếm và phân loại

![alt text](bai03.bt06.4.jpg)

### Ảnh 5: Ghi chú quan trọng

![alt text](bai03.bt06.5.jpg)

### Ảnh 6: Hộp thoại xác nhận xóa

![alt text](bai03.bt06.6.jpg)

*Lưu ý: Các đường dẫn ảnh trên là tên ảnh cần chuẩn bị. Hãy tạo thư mục images và thay bằng ảnh chụp thực tế từ ứng dụng Expo Snack.*

## 6. Kết luận

Qua bài thực hành OfflineNoteApp, em đã vận dụng React Native và các API AsyncStorage, AppState, Clipboard, Keyboard, PanResponder và Alert để xây dựng ứng dụng ghi chú ngoại tuyến.

Ứng dụng đáp ứng các chức năng thêm, sửa, xóa, tìm kiếm, phân loại, lưu trữ và khôi phục ghi chú.

**Sinh viên thực hiện:** Lâm Minh Khang  
**Lớp:** CNTT18A  
**Trường:** Cao đẳng Kỹ thuật Công nghệ Nha Trang
