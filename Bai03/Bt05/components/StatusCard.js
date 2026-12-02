
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StatusCard({
  title,
  value,
  description,
  color,
  icon,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <Text style={styles.icon}>{icon}</Text>
        <View style={[styles.dot, { backgroundColor: color }]} />
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={[styles.value, { color }]}>{value}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 17,
    marginBottom: 15,
    elevation: 3,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  icon: {
    fontSize: 30,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  title: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 12,
  },
  value: {
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 5,
  },
  description: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 5,
  },
});
