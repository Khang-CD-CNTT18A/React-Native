import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Header({ onAdd, total }) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.logo}>OFFLINE NOTES</Text>
        <Text style={styles.subtitle}>{total} ghi chú của bạn</Text>
      </View>

      <TouchableOpacity style={styles.addButton} onPress={onAdd}>
        <Text style={styles.addText}>+ Tạo mới</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#D6AA45',
  },
  subtitle: {
    color: '#AAAAAA',
    marginTop: 5,
  },
  addButton: {
    backgroundColor: '#D6AA45',
    padding: 12,
    borderRadius: 10,
  },
  addText: {
    color: '#171717',
    fontWeight: 'bold',
  },
});