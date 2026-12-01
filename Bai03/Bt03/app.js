
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  useWindowDimensions,
  SafeAreaView,
} from 'react-native';

import ProductCard from './components/ProductCard';

// DỮ LIỆU 6 SẢN PHẨM
const products = [
  {
    id: '1',
    name: 'Lamborghini Revuelto',
    description: 'Siêu xe Hybrid V12',
    price: '45 tỷ VNĐ',
    image: '🏎️',
  },
  {
    id: '2',
    name: 'Ferrari SF90',
    description: 'Siêu xe thể thao',
    price: '40 tỷ VNĐ',
    image: '🚗',
  },
  {
    id: '3',
    name: 'Porsche 911',
    description: 'Xe thể thao cao cấp',
    price: '8 tỷ VNĐ',
    image: '🏎️',
  },
  {
    id: '4',
    name: 'McLaren 750S',
    description: 'Siêu xe hiệu suất cao',
    price: '25 tỷ VNĐ',
    image: '🚘',
  },
  {
    id: '5',
    name: 'Bugatti Chiron',
    description: 'Siêu xe tốc độ',
    price: '80 tỷ VNĐ',
    image: '🏎️',
  },
  {
    id: '6',
    name: 'Koenigsegg Jesko',
    description: 'Siêu xe Hypercar',
    price: '100 tỷ VNĐ',
    image: '🚗',
  },
];

export default function App() {
  const { width, height } = useWindowDimensions();

  // Xác định chế độ màn hình
  const isLandscape = width > height;

  // Tự động xác định số cột
  let columns = 1;

  if (width >= 900) {
    columns = 3;
  } else if (width >= 550) {
    columns = 2;
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        key={columns}
        data={products}
        numColumns={columns}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}

        columnWrapperStyle={
          columns > 1 ? styles.row : undefined
        }

        ListHeaderComponent={
          <View>
            <Text style={styles.title}>
              LMK SHOWROOM
            </Text>

            <Text style={styles.subtitle}>
              Không gian siêu xe cao cấp
            </Text>

            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>
                THÔNG TIN MÀN HÌNH
              </Text>

              <Text style={styles.infoText}>
                Chiều rộng: {Math.round(width)} px
              </Text>

              <Text style={styles.infoText}>
                Chiều cao: {Math.round(height)} px
              </Text>

              <Text style={styles.infoText}>
                Chế độ: {isLandscape ? 'Ngang' : 'Dọc'}
              </Text>

              <Text style={styles.infoText}>
                Số cột sản phẩm: {columns}
              </Text>
            </View>

            <Text style={styles.sectionTitle}>
              DANH SÁCH SẢN PHẨM
            </Text>
          </View>
        }

        renderItem={({ item }) => (
          <View
            style={[
              styles.itemWrapper,
              { width: `${100 / columns}%` },
            ]}
          >
            <ProductCard item={item} />
          </View>
        )}

        ListFooterComponent={
          <Text style={styles.footer}>
            © 2026 LMK SHOWROOM
          </Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  listContent: {
    padding: 16,
    paddingBottom: 30,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1D4ED8',
    textAlign: 'center',
    marginTop: 15,
  },

  subtitle: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 6,
    marginBottom: 20,
  },

  infoCard: {
    backgroundColor: '#1E293B',
    padding: 18,
    borderRadius: 14,
    marginBottom: 22,
  },

  infoTitle: {
    color: '#FACC15',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  infoText: {
    color: '#FFFFFF',
    fontSize: 15,
    marginBottom: 7,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 15,
  },

  row: {
    justifyContent: 'space-between',
  },

  itemWrapper: {
    padding: 5,
  },

  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    marginTop: 15,
    fontSize: 12,
  },
});
