
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.logo}>LMK GPS</Text>
      <Text style={styles.title}>GPS TRACKER</Text>
      <Text style={styles.subtitle}>
        Theo dõi hành trình của bạn
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#1C1C1C',
    padding: 22,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#D4AF37'
  },
  logo: {
    color: '#D4AF37',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 3
  },
  title: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 8
  },
  subtitle: {
    color: '#AAAAAA',
    marginTop: 5
  }
});
