
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function TrackingControls({
  tracking,
  onStart,
  onStop
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>ĐIỀU KHIỂN HÀNH TRÌNH</Text>

      <TouchableOpacity
        style={[styles.button, styles.start]}
        onPress={onStart}
        disabled={tracking}
      >
        <Text style={styles.buttonText}>
          ▶ BẮT ĐẦU HÀNH TRÌNH
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.stop]}
        onPress={onStop}
        disabled={!tracking}
      >
        <Text style={styles.buttonText}>
          ■ KẾT THÚC HÀNH TRÌNH
        </Text>
      </TouchableOpacity>

      <Text style={styles.status}>
        Trạng thái: {tracking ? 'Đang theo dõi' : 'Chưa bắt đầu'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#242424',
    padding: 16,
    borderRadius: 12,
    marginBottom: 15
  },
  heading: {
    color: '#D4AF37',
    fontWeight: 'bold',
    marginBottom: 14
  },
  button: {
    padding: 15,
    borderRadius: 9,
    alignItems: 'center',
    marginBottom: 10
  },
  start: {
    backgroundColor: '#287A48'
  },
  stop: {
    backgroundColor: '#A83232'
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },
  status: {
    color: '#D4AF37',
    textAlign: 'center',
    marginTop: 5
  }
});
