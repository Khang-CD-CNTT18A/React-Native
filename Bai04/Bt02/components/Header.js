
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header({ total }) {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>LMK NOTEBOOK</Text>
      <Text style={styles.title}>Sổ tay ghi chú</Text>
      <Text style={styles.subtitle}>
        Quản lý ý tưởng và công việc của bạn
      </Text>
      <View style={styles.totalBox}>
        <Text style={styles.totalNumber}>{total}</Text>
        <Text style={styles.totalLabel}>GHI CHÚ</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    color: '#F5C542',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 3,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 10,
  },
  subtitle: {
    color: '#AAAAAA',
    fontSize: 13,
    marginTop: 5,
  },
  totalBox: {
    backgroundColor: '#292929',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 14,
    marginTop: 16,
    alignItems: 'center',
  },
  totalNumber: {
    color: '#F5C542',
    fontSize: 25,
    fontWeight: 'bold',
  },
  totalLabel: {
    color: '#AAAAAA',
    fontSize: 10,
    letterSpacing: 2,
  },
});
