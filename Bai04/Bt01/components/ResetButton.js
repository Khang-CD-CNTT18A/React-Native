
import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';

export default function ResetButton({ onPress }) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.text}>Khôi phục cài đặt mặc định</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#D94A4A',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 25,
  },
  text: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
});
