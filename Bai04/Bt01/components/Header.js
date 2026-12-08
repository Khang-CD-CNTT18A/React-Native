
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header({ dark }) {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>LMK SETTINGS</Text>
      <Text style={[styles.title, { color: dark ? '#FFFFFF' : '#171717' }]}>
        Cài đặt cá nhân
      </Text>
      <Text style={[styles.subtitle, { color: dark ? '#AAAAAA' : '#666666' }]}>
        Quản lý thông tin và tùy chỉnh ứng dụng
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 22 },
  logo: {
    color: '#F5C542',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 8,
  },
  title: { fontSize: 26, fontWeight: 'bold' },
  subtitle: { fontSize: 13, marginTop: 6 },
});
