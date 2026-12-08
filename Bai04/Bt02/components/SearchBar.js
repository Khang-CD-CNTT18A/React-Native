
import React from 'react';

import {
  View,
  TextInput,
  StyleSheet,
  Pressable,
  Text,
} from 'react-native';

export default function SearchBar({ value, onChange }) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>⌕</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập nội dung cần tìm..."
        placeholderTextColor="#999999"
        value={value}
        onChangeText={onChange}
        editable={true}
        autoCorrect={false}
        returnKeyType="search"
      />

      {value.length > 0 && (
        <Pressable
          onPress={() => onChange('')}
          style={styles.clearButton}
        >
          <Text style={styles.clearText}>✕</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#292929',
    borderWidth: 1,
    borderColor: '#F5C542',
    borderRadius: 12,
    paddingHorizontal: 14,
    marginVertical: 15,
    minHeight: 52,
  },

  icon: {
    color: '#F5C542',
    fontSize: 25,
    marginRight: 10,
  },

  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
    paddingVertical: 12,
    outlineStyle: 'none',
  },

  clearButton: {
    padding: 8,
  },

  clearText: {
    color: '#F5C542',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
