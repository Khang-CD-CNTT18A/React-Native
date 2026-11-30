# BAI 02 - BT09: FLASHCARD APP

## 1. Thông tin sinh viên

- **Họ và tên:** Lâm Minh Khang
- **Lớp:** CNTT18A
- **Trường:** Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Ngành học:** Công nghệ thông tin điện tử

## 2. Giới thiệu ứng dụng

FlashCardApp là ứng dụng học từ vựng tiếng Anh bằng phương pháp Flashcard, được xây dựng bằng React Native trên nền tảng Expo Snack.

Ứng dụng giúp người học ghi nhớ từ vựng thông qua thẻ học có hiệu ứng lật và các chức năng tương tác.

## 3. Các chức năng chính

- Thiết kế màn hình chọn bộ từ vựng.
- Hiển thị từ tiếng Anh và nghĩa tiếng Việt.
- Nhấn vào Flashcard để lật thẻ bằng Animated API.
- Có nút Tiếp theo và Quay lại.
- Hiển thị tiến độ học tập, ví dụ 3/10 thẻ.
- Đánh dấu Đã nhớ và Cần ôn tập.
- Hiển thị kết quả khi hoàn thành bộ từ.
- Có chức năng học lại bộ từ và quay về màn hình chính.

## 4. Các component sử dụng

| Component | Chức năng |
|---|---|
| DeckCard | Hiển thị bộ từ vựng |
| Flashcard | Hiển thị và tạo hiệu ứng lật thẻ |
| ProgressBar | Hiển thị tiến độ học tập |
| StudyControls | Điều khiển quá trình học |
| ResultSummary | Tổng kết kết quả học tập |

## 5. Công nghệ sử dụng

- React Native
- JavaScript
- Expo Snack
- Animated API
- React Hooks: useState, useRef, useEffect
- StyleSheet

## 6. Cấu trúc thư mục

```text
Bt09/
├── FlashCardApp/
│   └── App.js
├── components/
│   ├── DeckCard.js
│   ├── Flashcard.js
│   ├── ProgressBar.js
│   ├── StudyControls.js
│   └── ResultSummary.js
├── image/
│   ├── home.jpg
│   ├── deck.jpg
│   ├── flashcard.jpg
│   ├── progress.jpg
│   ├── result.jpg
│   └── flip.jpg
└── Readme.md
```

## 7. Link ứng dụng Expo Snack

**Tên ứng dụng:** FlashCardApp

[**Link Expo Snack:** Dán đường dẫn Expo Snack của ứng dụng tại đây.][(https://snack.expo.dev/@lamminhkhang/flashcardapp)]

## 8. Hình ảnh giao diện ứng dụng

### 8.1. Màn hình chọn bộ từ vựng

![alt text](bai02.bt09.1.jpg)

### 8.2. Màn hình Flashcard

![alt text](bai02.bt09.2.jpg)

### 8.3. Hiệu ứng lật thẻ bằng Animated API

![alt text](bai02.bt09.3.jpg)

### 8.4. Thanh tiến độ học tập

![alt text](bai02.bt09.4.jpg)

### 8.5. Màn hình kết quả hoàn thành

![alt text](bai02.bt09.5.jpg)

## 9. Mô tả một số đoạn code quan trọng

### 9.1. Animated API - Hiệu ứng lật thẻ

```javascript
Animated.timing(animation, {
  toValue: flipped ? 1 : 0,
  duration: 450,
  useNativeDriver: true,
}).start();
```

Đoạn code sử dụng Animated API để tạo hiệu ứng xoay thẻ khi người dùng nhấn vào Flashcard.

### 9.2. Hiển thị tiến độ học tập

```javascript
const percent = (current / total) * 100;
```

Tính phần trăm tiến độ dựa trên số thẻ hiện tại và tổng số thẻ.

### 9.3. Đánh dấu từ vựng

```javascript
const markWord = (type) => {
  setMarks(prev => ({ ...prev, [index]: type }));
};
```

Lưu trạng thái từ vựng là đã nhớ hoặc cần ôn tập.

## 10. Kết luận

Qua bài thực hành, em đã vận dụng React Native và Animated API để xây dựng ứng dụng học từ vựng FlashCardApp.

Em đã thực hành cách chia component, quản lý trạng thái bằng React Hooks, tạo hiệu ứng lật thẻ, theo dõi tiến độ và tổng kết kết quả học tập.

Ứng dụng giúp em hiểu rõ hơn về cách xây dựng giao diện và tạo tương tác trong React Native.