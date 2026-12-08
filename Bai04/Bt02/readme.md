# 📒 NOTEBOOK APP – ỨNG DỤNG QUẢN LÝ GHI CHÚ

## 1. Giới thiệu

**NotebookApp** là ứng dụng quản lý ghi chú được xây dựng bằng React Native và Expo.

Ứng dụng giúp người dùng tạo, chỉnh sửa, xóa, tìm kiếm và quản lý ghi chú theo danh mục. Ngoài ra, ứng dụng còn hỗ trợ lưu trữ dữ liệu, sao lưu và khôi phục ghi chú.

## 2. Công nghệ sử dụng

- React Native
- Expo SDK 58
- JavaScript
- Expo FileSystem
- React Hooks (`useState`, `useEffect`, `useMemo`)
- Async Storage trên trình duyệt thông qua LocalStorage

## 3. Các chức năng chính

### 3.1. Quản lý ghi chú
- Thêm ghi chú mới.
- Chỉnh sửa nội dung ghi chú.
- Xóa ghi chú.
- Hiển thị danh sách ghi chú bằng FlatList.
- Lưu ngày cập nhật ghi chú.

### 3.2. Tìm kiếm và phân loại
- Tìm kiếm ghi chú theo tiêu đề và nội dung.
- Lọc ghi chú theo danh mục.
- Thống kê số lượng ghi chú theo danh mục.

### 3.3. Lưu trữ dữ liệu
- Lưu danh sách ghi chú vào file `notes.json` trên thiết bị.
- Sử dụng LocalStorage khi chạy trên trình duyệt.
- Tự động tải dữ liệu khi mở ứng dụng.
- Xử lý trường hợp chưa có dữ liệu hoặc dữ liệu không hợp lệ.

### 3.4. Sao lưu và khôi phục
- Sao lưu toàn bộ danh sách ghi chú.
- Xóa dữ liệu ghi chú chính.
- Khôi phục dữ liệu từ bản sao lưu.
- Thông báo kết quả khi thực hiện thao tác.

### 3.5. Giao diện
- Giao diện tối kết hợp màu vàng.
- Hộp thoại xác nhận khi xóa dữ liệu.
- Hộp thoại thông báo thành công hoặc thất bại.
- Hiển thị thông báo khi danh sách chưa có ghi chú.

## 4. Cấu trúc thư mục

```text
Bt02/
│
├── App.js
│
├── components/
│   ├── Header.js
│   ├── SearchBar.js
│   ├── NoteCard.js
│   ├── NoteForm.js
│   ├── CategoryFilter.js
│   ├── CategoryStats.js
│   ├── BackupControls.js
│   └── AppDialog.js
│
└── README.md
```

## 5. Hình ảnh ứng dụng

### Giao diện chính

![alt text](bt04.1.jpg)

### Chức năng thêm ghi chú

![alt text](bt04.2.jpg)

### Chức năng chỉnh sửa ghi chú

![alt text](bt04.3.jpg)

### Chức năng tìm kiếm và lọc

![alt text](bt04.5.jpg)

### Chức năng sao lưu và khôi phục

![alt text](bt04.6.jpg)

### Hộp thoại xác nhận

![alt text](bt04.7.jpg)

## 6. Hướng dẫn chạy ứng dụng

### Chạy bằng Expo Snack

1. Truy cập [https://snack.expo.dev/@lamminhkhang/notebookapp]
2. Mở dự án NotebookApp.
3. Chọn môi trường chạy phù hợp.
4. Chờ ứng dụng tải và khởi động.

### Chạy bằng Expo cục bộ

Cài đặt các thư viện cần thiết:

```bash
npm install
```

Khởi chạy ứng dụng:

```bash
npx expo start
```

## 7. Kết quả thực hiện

Ứng dụng NotebookApp đã hoàn thành các chức năng quản lý ghi chú theo yêu cầu:

- Thêm, sửa, xóa ghi chú.
- Tìm kiếm và lọc theo danh mục.
- Thống kê số lượng ghi chú.
- Lưu trữ dữ liệu.
- Sao lưu và khôi phục dữ liệu.
- Xử lý thông báo và xác nhận thao tác ngay trong ứng dụng.

## 8. Tác giả

- **Họ và tên:** Lâm Minh Khang
- **Lớp:** CNTT18A
- **Trường:** Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Môn học:** Lập trình ứng dụng React Native

---

**NotebookApp – Ứng dụng quản lý ghi chú bằng React Native và Expo.**
