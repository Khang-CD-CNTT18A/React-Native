
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function HistoryCard({ trip, onCopy }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>🚗 Hành trình GPS</Text>

      <Text style={styles.info}>
        Bắt đầu: {new Date(trip.startTime).toLocaleString('vi-VN')}
      </Text>

      <Text style={styles.info}>
        Kết thúc: {new Date(trip.endTime).toLocaleString('vi-VN')}
      </Text>

      <Text style={styles.distance}>
        Quãng đường: {trip.distance >= 1000
          ? `${(trip.distance / 1000).toFixed(2)} km`
          : `${trip.distance.toFixed(1)} m`}
      </Text>

      <Text style={styles.info}>
        Số vị trí: {trip.pointCount}
      </Text>

      <TouchableOpacity
        style={styles.copyButton}
        onPress={onCopy}
      >
        <Text style={styles.copyText}>📋 Sao chép hành trình</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#242424',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#444444'
  },
  title: {
    color: '#D4AF37',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10
  },
  info: {
    color: '#BBBBBB',
    marginBottom: 7,
    fontSize: 13
  },
  distance: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 8
  },
  copyButton: {
    backgroundColor: '#A88625',
    padding: 11,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 7
  },
  copyText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  }
});
