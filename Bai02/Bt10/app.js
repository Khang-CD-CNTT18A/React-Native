
import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, SafeAreaView, ScrollView
} from 'react-native';

import { Provider, useDispatch, useSelector } from 'react-redux';

import store from './redux/store';

import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from './redux/cartSlice';

import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import CartItem from './components/CartItem';
import CartBadge from './components/CartBadge';
import CartSummary from './components/CartSummary';

const products = [
  {
    id: '1',
    name: 'Toyota Camry',
    price: 1200000000,
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800',
    description: 'Sedan sang trọng, tiện nghi và tiết kiệm nhiên liệu.'
  },
  {
    id: '2',
    name: 'Honda Civic',
    price: 789000000,
    image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800',
    description: 'Sedan thể thao với thiết kế trẻ trung, hiện đại.'
  },
  {
    id: '3',
    name: 'BMW X5',
    price: 3500000000,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800',
    description: 'SUV cao cấp với động cơ mạnh mẽ và nội thất sang trọng.'
  },
  {
    id: '4',
    name: 'Mercedes C-Class',
    price: 1600000000,
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800',
    description: 'Mẫu sedan hạng sang mang phong cách thanh lịch.'
  },
  {
    id: '5',
    name: 'Porsche 911',
    price: 7200000000,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
    description: 'Xe thể thao nổi tiếng với hiệu suất vận hành ấn tượng.'
  },
  {
    id: '6',
    name: 'Lamborghini Huracan',
    price: 18000000000,
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800',
    description: 'Siêu xe thể thao với thiết kế mạnh mẽ và động cơ V10.'
  },
  {
    id: '7',
    name: 'Audi R8',
    price: 13000000000,
    image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800',
    description: 'Siêu xe thể thao kết hợp công nghệ và hiệu suất cao.'
  },
  {
    id: '8',
    name: 'Ferrari F8',
    price: 25000000000,
    image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800',
    description: 'Siêu xe Ferrari với thiết kế khí động học nổi bật.'
  },
];

function ShoppingApp() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const [screen, setScreen] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const totalQuantity = cartItems.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const openDetail = (product) => {
    setSelectedProduct(product);
    setScreen('detail');
  };

  const checkout = () => {
    if (cartItems.length === 0) return;
    dispatch(clearCart());
    setScreen('success');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>LMK SHOWROOM</Text>

        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => setScreen('cart')}
        >
          <CartBadge count={totalQuantity} />
        </TouchableOpacity>
      </View>

      {screen === 'home' && (
        <View style={{ flex: 1 }}>
          <Text style={styles.heading}>Danh sách xe nổi bật</Text>

          <FlatList
            data={products}
            keyExtractor={item => item.id}
            numColumns={2}
            columnWrapperStyle={{ justifyContent: 'space-between' }}
            contentContainerStyle={{ padding: 8 }}
            renderItem={({ item }) => (
              <ProductCard
                product={item}
                onPress={() => openDetail(item)}
                onAdd={() => dispatch(addToCart(item))}
              />
            )}
          />
        </View>
      )}

      {screen === 'detail' && selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onBack={() => setScreen('home')}
          onAdd={() => dispatch(addToCart(selectedProduct))}
        />
      )}

      {screen === 'cart' && (
        <View style={{ flex: 1, padding: 12 }}>
          <Text style={styles.heading}>Giỏ hàng của bạn</Text>

          {cartItems.length === 0 ? (
            <Text style={styles.empty}>Giỏ hàng đang trống!</Text>
          ) : (
            <ScrollView>
              {cartItems.map(item => (
                <CartItem
                  key={item.id}
                  item={item}
                  onIncrease={() =>
                    dispatch(increaseQuantity(item.id))
                  }
                  onDecrease={() =>
                    dispatch(decreaseQuantity(item.id))
                  }
                  onRemove={() =>
                    dispatch(removeFromCart(item.id))
                  }
                />
              ))}
            </ScrollView>
          )}

          <CartSummary
            totalQuantity={totalQuantity}
            totalPrice={totalPrice}
            onCheckout={checkout}
          />

          <TouchableOpacity onPress={() => setScreen('home')}>
            <Text style={styles.back}>← Tiếp tục mua sắm</Text>
          </TouchableOpacity>
        </View>
      )}

      {screen === 'success' && (
        <View style={styles.success}>
          <Text style={styles.successIcon}>✅</Text>
          <Text style={styles.successTitle}>
            Đặt hàng thành công!
          </Text>
          <Text style={styles.successText}>
            Cảm ơn bạn đã mua hàng tại LMK SHOWROOM.
          </Text>

          <TouchableOpacity
            style={styles.homeButton}
            onPress={() => setScreen('home')}
          >
            <Text style={styles.homeButtonText}>
              Quay về trang chủ
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <ShoppingApp />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  header: {
    backgroundColor: '#172554',
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  cartButton: {
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    margin: 14,
    color: '#172554',
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    color: '#64748b',
    fontSize: 16,
  },
  back: {
    color: '#172554',
    fontSize: 16,
    marginTop: 15,
    marginBottom: 10,
  },
  success: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  successIcon: {
    fontSize: 65,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#15803d',
    marginVertical: 15,
  },
  successText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#475569',
  },
  homeButton: {
    backgroundColor: '#172554',
    padding: 15,
    borderRadius: 10,
    marginTop: 25,
  },
  homeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
