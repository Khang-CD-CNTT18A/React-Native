
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TripSummary({ distance, pointCount }) {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>📊 THỐNG KÊ HÀNH TRÌNH</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Tổng quãng đường</Text>
        <Text style={styles.distance}>
          {distance >= 1000
            ? `${(distance / 1000).toFixed(2)} km`
            : `${distance.toFixed(1)} m`}
        </Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Số vị trí ghi nhận</Text>
        <Text style={styles.value}>{pointCount}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#242424',
    padding: 16,
    borderRadius: 12,
    marginBottom: 15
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
    marginVertical: 7
  },
  label: {
    color: '#AAAAAA'
  },
  distance: {
    color: '#D4AF37',
    fontSize: 18,
    fontWeight: 'bold'
  },
  value: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  }
});
