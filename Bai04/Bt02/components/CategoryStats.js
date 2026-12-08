
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CATEGORIES = ['Công việc', 'Học tập', 'Cá nhân', 'Ý tưởng'];

export default function CategoryStats({ notes }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>THỐNG KÊ DANH MỤC</Text>

      <View style={styles.grid}>
        {CATEGORIES.map((category) => {
          const count = notes.filter(
            (note) => note.category === category
          ).length;

          return (
            <View key={category} style={styles.item}>
              <Text style={styles.count}>{count}</Text>
              <Text style={styles.name}>{category}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#242424',
    padding: 15,
    borderRadius: 14,
    marginBottom: 16,
  },
  heading: {
    color: '#F5C542',
    fontWeight: 'bold',
    fontSize: 12,
    marginBottom: 13,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  item: {
    width: '47%',
    backgroundColor: '#333333',
    padding: 12,
    borderRadius: 10,
  },
  count: {
    color: '#F5C542',
    fontSize: 22,
    fontWeight: 'bold',
  },
  name: {
    color: '#CCCCCC',
    fontSize: 12,
    marginTop: 4,
  },
});
