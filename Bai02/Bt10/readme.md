# BÀI 02 - BT10: SHOPPING APP

## 1. Thông tin bài tập

- **Tên ứng dụng:** ShoppingApp
- **Chủ đề:** Ứng dụng mua sắm xe hơi – LMK SHOWROOM
- **Nền tảng:** React Native (Expo Snack)
- **Quản lý trạng thái:** Redux Toolkit
- **Sinh viên:** Lâm Minh Khang
- **Lớp:** CNTT18A
- **Trường:** Cao đẳng Kỹ thuật Công nghệ Nha Trang

## 2. Link ứng dụng

- **Expo Snack:** [(https://snack.expo.dev/@lamminhkhang/shoppingapp)]
- **GitHub:** https://github.com/Khang-CD-CNTT18A/React-Native/tree/main/Bai02/Bt10

## 3. Chức năng chính

- Hiển thị danh sách 8 mẫu xe hơi.
- Xem thông tin chi tiết sản phẩm.
- Thêm sản phẩm vào giỏ hàng.
- Tăng và giảm số lượng sản phẩm.
- Xóa sản phẩm khỏi giỏ hàng.
- Tự động tính tổng số lượng và tổng tiền.
- Hiển thị số lượng sản phẩm trên biểu tượng giỏ hàng.
- Quản lý giỏ hàng bằng Redux Toolkit.
- Thanh toán giả lập và thông báo đặt hàng thành công.

## 4. Cấu trúc thư mục

```text
Bt10/
│
├── App.js
│
├── redux/
│   ├── store.js
│   └── cartSlice.js
│
├── components/
│   ├── ProductCard.js
│   ├── ProductDetail.js
│   ├── CartItem.js
│   ├── CartBadge.js
│   └── CartSummary.js
│
└── Readme.md
```

## 5. Các component đã xây dựng

| Component | Chức năng |
|---|---|
| ProductCard | Hiển thị thông tin sản phẩm |
| ProductDetail | Hiển thị chi tiết xe |
| CartItem | Hiển thị và điều chỉnh sản phẩm trong giỏ |
| CartBadge | Hiển thị số lượng sản phẩm |
| CartSummary | Hiển thị tổng số lượng và tổng tiền |

## 6. Công nghệ sử dụng

- React Native
- Expo Snack
- Redux Toolkit
- React Redux
- JavaScript
- React Hooks (`useState`, `useSelector`, `useDispatch`)
- FlatList và ScrollView

## 7. Một số dòng code tiêu biểu

### Khởi tạo Redux Store

```javascript
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export default store;
```

### Thêm sản phẩm vào giỏ hàng

```javascript
addToCart: (state, action) => {
  const product = action.payload;
  const item = state.items.find(
    item => item.id === product.id
  );

  if (item) {
    item.quantity += 1;
  } else {
    state.items.push({
      ...product,
      quantity: 1,
    });
  }
},
```

### Tính tổng tiền

```javascript
const totalPrice = cartItems.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);
```

### Lấy dữ liệu giỏ hàng từ Redux

```javascript
const cartItems = useSelector(
  state => state.cart.items
);
```

## 8. Hình ảnh giao diện ứng dụng

### 8.1. Màn hình danh sách sản phẩm

![alt text](bai02.bt10.1.jpg)

### 8.2. Màn hình chi tiết sản phẩm

![alt text](bai02.bt10.2.jpg)

### 8.3. Màn hình giỏ hàng

![alt text](bai02.bt10.3.jpg)

### 8.4. Màn hình thanh toán thành công

![alt text](bai02.bt10.4.jpg)

## 9. Kết luận

Qua bài thực hành Bt10, em đã vận dụng React Native để xây dựng ứng dụng mua sắm nhiều màn hình, sử dụng Redux Toolkit để quản lý trạng thái giỏ hàng dùng chung.

Ứng dụng đáp ứng các yêu cầu về hiển thị sản phẩm, quản lý giỏ hàng, tính tổng tiền và thanh toán giả lập.

**Em xin cảm ơn!**