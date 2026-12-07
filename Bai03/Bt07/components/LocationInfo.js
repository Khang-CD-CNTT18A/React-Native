
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function LocationInfo({ location }) {
  const rows = [
    {
      label: 'Vĩ độ',
      value: location ? location.latitude.toFixed(6) : '--'
    },
    {
      label: 'Kinh độ',
      value: location ? location.longitude.toFixed(6) : '--'
    },
    {
      label: 'Độ chính xác',
      value: location ? `${Math.round(location.accuracy)} mét` : '--'
    },
    {
      label: 'Thời gian ghi nhận',
      value: location
        ? new Date(location.timestamp).toLocaleString('vi-VN')
        : '--'
    }
  ];

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>📍 VỊ TRÍ HIỆN TẠI</Text>

      {rows.map((item, index) => (
        <View style={styles.row} key={index}>
          <Text style={styles.label}>{item.label}</Text>
          <Text style={styles.value}>{item.value}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#242424',
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#444444'
  },
  heading: {
    color: '#D4AF37',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 15
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: '#383838'
  },
  label: {
    color: '#AAAAAA',
    fontSize: 13
  },
  value: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
    maxWidth: '58%',
    textAlign: 'right'
  }
});
