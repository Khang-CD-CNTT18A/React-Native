
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function EventHistory({ events }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📋 LỊCH SỬ HOẠT ĐỘNG</Text>

      {events.length === 0 ? (
        <Text style={styles.empty}>Chưa có sự kiện nào.</Text>
      ) : (
        events.map((event, index) => (
          <View key={event.id} style={styles.event}>
            <View style={styles.number}>
              <Text style={styles.numberText}>{index + 1}</Text>
            </View>

            <View style={styles.content}>
              <Text style={styles.message}>{event.message}</Text>
              <Text style={styles.time}>{event.time}</Text>
            </View>
          </View>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 17,
    marginTop: 5,
    marginBottom: 20,
    elevation: 3,
  },
  heading: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E40AF',
    marginBottom: 15,
  },
  event: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  number: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  numberText: {
    color: '#1D4ED8',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  message: {
    fontSize: 14,
    color: '#334155',
    fontWeight: '600',
  },
  time: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 4,
  },
  empty: {
    color: '#94A3B8',
    textAlign: 'center',
    padding: 15,
  },
});
