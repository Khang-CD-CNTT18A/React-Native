# BAI04 - BT03: STUDENT APP

## 1. Giới thiệu

StudentApp là ứng dụng quản lý lớp học và sinh viên được xây dựng bằng React Native và Expo.

Ứng dụng hỗ trợ quản lý thông tin lớp học, sinh viên, tìm kiếm, lọc, sắp xếp và thống kê kết quả học tập. Dữ liệu được lưu trữ để sử dụng lại khi mở ứng dụng.

## 2. Công nghệ sử dụng

- React Native
- Expo SDK 58
- JavaScript
- Expo SQLite (Android)
- IndexedDB (Web)
- React Hooks

## 3. Chức năng chính

### Quản lý lớp học
- Hiển thị danh sách lớp học.
- Thêm lớp học mới.
- Chỉnh sửa thông tin lớp học.
- Xóa lớp học.

### Quản lý sinh viên
- Hiển thị danh sách sinh viên.
- Thêm sinh viên mới.
- Chỉnh sửa thông tin sinh viên.
- Xóa sinh viên.
- Quản lý mã sinh viên, họ tên, email, số điện thoại và điểm.

### Tìm kiếm và sắp xếp
- Tìm kiếm sinh viên theo mã hoặc họ tên.
- Lọc sinh viên theo lớp.
- Sắp xếp theo họ tên hoặc điểm.
- Sắp xếp tăng dần và giảm dần.

### Thống kê
- Thống kê số lượng sinh viên.
- Thống kê điểm trung bình.
- Thống kê theo từng lớp học.

## 4. Cấu trúc thư mục

```text
Bt03/
│
├── App.js
│
├── database/
│   ├── database.js
│   └── database.web.js
│
└── README.md
```

## 5. Hình ảnh minh chứng

### 5.1. Giao diện chính

![alt text](anhbt03.1.jpg)

### 5.2. Quản lý lớp học

![alt text](anhbt03.2.jpg)

### 5.3. Quản lý sinh viên

![alt text](anhbt03.3.jpg)

### 5.4. Tìm kiếm và lọc sinh viên

![alt text](anhbt03.4.jpg)

### 5.5. Thống kê sinh viên

![alt text](anhbt03.5.jpg)

## 6. Hướng dẫn chạy ứng dụng

--link app
[https://snack.expo.dev/@lamminhkhang/studentapp]

1. Mở dự án trên Expo Snack.
2. Kiểm tra các file `App.js` và thư mục `database`.
3. Cài đặt các thư viện cần thiết.
4. Chọn nền tảng Android hoặc Web để chạy ứng dụng.
5. Kiểm tra các chức năng quản lý lớp học và sinh viên.

## 7. Kết quả

Ứng dụng hoàn thành các chức năng quản lý lớp học và sinh viên, hỗ trợ tìm kiếm, lọc, sắp xếp và thống kê dữ liệu.

Dữ liệu được lưu trữ bằng SQLite trên Android và IndexedDB trên Web.

---

**Bài thực hành:** Bai04 - Bt03  
**Ứng dụng:** StudentApp  
**Sinh viên thực hiện:** Lâm Minh Khang  
**Lớp:** CNTT18A  
**Trường:** Cao đẳng Kỹ thuật Công nghệ Nha Trang
