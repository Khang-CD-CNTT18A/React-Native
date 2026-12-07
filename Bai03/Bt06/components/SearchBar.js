import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

export default function SearchBar({ value, onChange }) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Tìm kiếm ghi chú..."
        placeholderTextColor="#888"
        value={value}
        onChangeText={onChange}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#242424',
    borderRadius: 12,
    marginBottom: 15,
  },
  input: {
    padding: 14,
    color: '#FFFFFF',
    fontSize: 15,
  },
});
