import React from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Keyboard
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

const categories = ['Cá nhân', 'Học tập', 'Công việc'];

export default function NoteEditor({
  note, onSave, onCancel, onChange
}) {
  const [title, setTitle] = React.useState(note?.title || '');
  const [content, setContent] = React.useState(note?.content || '');
  const [category, setCategory] = React.useState(
    categories.includes(note?.category) ? note.category : 'Cá nhân'
  );

  React.useEffect(() => {
  onChange({ title, content, category });
}, [title, content, category, onChange]);

  const pasteText = async () => {
    const text = await Clipboard.getStringAsync();
    if (text) setContent(old => old + text);
  };

  const copyText = async () => {
    await Clipboard.setStringAsync(content);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        {note ? 'Chỉnh sửa ghi chú' : 'Ghi chú mới'}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Tiêu đề..."
        placeholderTextColor="#888"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, styles.content]}
        placeholder="Nhập nội dung ghi chú..."
        placeholderTextColor="#888"
        multiline
        value={content}
        onChangeText={setContent}
        textAlignVertical="top"
      />

      <Text style={styles.label}>Phân loại:</Text>

      <View style={styles.categories}>
        {categories.map(item => (
          <TouchableOpacity
            key={item}
            style={[
              styles.category,
              category === item && styles.active
            ]}
            onPress={() => setCategory(item)}
          >
            <Text style={styles.categoryText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.secondary} onPress={pasteText}>
          <Text style={styles.secondaryText}>Dán</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondary} onPress={copyText}>
          <Text style={styles.secondaryText}>Sao chép</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.save}
        onPress={() => {
          if (!title.trim() || !content.trim()) {
            alert('Vui lòng nhập tiêu đề và nội dung!');
            return;
          }
          Keyboard.dismiss();
          onSave({ title: title.trim(), content: content.trim(), category });
        }}
      >
        <Text style={styles.saveText}>Lưu ghi chú</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.cancel} onPress={onCancel}>
        <Text style={styles.cancelText}>Hủy</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#242424',
    padding: 18,
    borderRadius: 15,
    marginBottom: 18,
  },
  heading: {
    color: '#D6AA45',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  input: {
    backgroundColor: '#333333',
    color: '#FFFFFF',
    padding: 13,
    borderRadius: 9,
    marginBottom: 12,
  },
  content: {
    height: 140,
  },
  label: {
    color: '#FFFFFF',
    marginBottom: 10,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  category: {
    backgroundColor: '#444444',
    padding: 10,
    borderRadius: 8,
    marginRight: 7,
    marginBottom: 8,
  },
  active: {
    backgroundColor: '#D6AA45',
  },
  categoryText: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 5,
  },
  secondary: {
    backgroundColor: '#444444',
    padding: 10,
    borderRadius: 8,
    marginRight: 10,
  },
  secondaryText: {
    color: '#FFFFFF',
  },
  save: {
    backgroundColor: '#D6AA45',
    padding: 14,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 12,
  },
  saveText: {
    color: '#171717',
    fontWeight: 'bold',
  },
  cancel: {
    alignItems: 'center',
    padding: 12,
  },
  cancelText: {
    color: '#AAAAAA',
  },
});