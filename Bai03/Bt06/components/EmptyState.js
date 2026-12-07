import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function EmptyState() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>📝</Text>
      <Text style={styles.title}>Chưa có ghi chú nào</Text>
      <Text style={styles.subtitle}>
        Hãy tạo ghi chú đầu tiên của bạn!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 35,
  },
  icon: {
    fontSize: 45,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 12,
  },
  subtitle: {
    color: '#888888',
    marginTop: 7,
  },
});