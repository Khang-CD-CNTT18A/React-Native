
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function ProductCard({ item }) {
  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Text style={styles.carEmoji}>
          {item.image}
        </Text>
      </View>

      <Text style={styles.name}>
        {item.name}
      </Text>

      <Text style={styles.description}>
        {item.description}
      </Text>

      <Text style={styles.price}>
        {item.price}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    padding: 12,
    marginBottom: 12,
    elevation: 3,
    height: 215,
  },

  imageContainer: {
    height: 90,
    backgroundColor: '#E2E8F0',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  carEmoji: {
    fontSize: 48,
  },

  name: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 5,
  },

  description: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 7,
  },

  price: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#DC2626',
  },
});
