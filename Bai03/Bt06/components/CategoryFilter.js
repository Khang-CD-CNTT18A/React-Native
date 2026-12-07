import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const categories = ['Tất cả', 'Cá nhân', 'Học tập', 'Công việc', 'Quan trọng'];

export default function CategoryFilter({ selected, onSelect }) {
  return (
    <View style={styles.container}>
      {categories.map(item => (
        <TouchableOpacity
          key={item}
          style={[
            styles.item,
            selected === item && styles.active
          ]}
          onPress={() => onSelect(item)}
        >
          <Text style={[
            styles.text,
            selected === item && styles.activeText
          ]}>
            {item}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  item: {
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#292929',
    marginRight: 7,
    marginBottom: 7,
  },
  active: {
    backgroundColor: '#D6AA45',
  },
  text: {
    color: '#CCCCCC',
    fontSize: 12,
  },
  activeText: {
    color: '#171717',
    fontWeight: 'bold',
  },
});