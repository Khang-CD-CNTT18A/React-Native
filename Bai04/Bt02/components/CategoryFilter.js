
import React from 'react';
import { ScrollView, Pressable, Text, StyleSheet } from 'react-native';

const CATEGORIES = ['Tất cả', 'Công việc', 'Học tập', 'Cá nhân', 'Ý tưởng'];

export default function CategoryFilter({ selected, onSelect }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}
      style={styles.container}>
      {CATEGORIES.map((item) => (
        <Pressable
          key={item}
          onPress={() => onSelect(item)}
          style={[
            styles.item,
            selected === item && styles.active,
          ]}
        >
          <Text style={[
            styles.text,
            selected === item && styles.activeText,
          ]}>
            {item}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
    maxHeight: 42,
  },
  item: {
    backgroundColor: '#292929',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
  },
  active: {
    backgroundColor: '#F5C542',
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
