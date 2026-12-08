
import React, { useEffect, useState } from 'react';
import {
  Modal, View, Text, TextInput, Pressable,
  StyleSheet, ScrollView,
} from 'react-native';

const CATEGORIES = ['Công việc', 'Học tập', 'Cá nhân', 'Ý tưởng'];

export default function NoteForm({ visible, note, onSave, onClose }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Công việc');

  useEffect(() => {
    if (visible) {
      setTitle(note?.title || '');
      setContent(note?.content || '');
      setCategory(note?.category || 'Công việc');
    }
  }, [visible, note]);

  const submit = () => {
    if (!title.trim() || !content.trim()) {
      alert('Vui lòng nhập tiêu đề và nội dung!');
      return;
    }

    onSave({
      title: title.trim(),
      content: content.trim(),
      category,
    });
  };

  return (
    <Modal visible={visible} transparent animationType="slide"
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.form}>
          <ScrollView keyboardShouldPersistTaps="handled">
            <Text style={styles.heading}>
              {note ? 'CHỈNH SỬA GHI CHÚ' : 'THÊM GHI CHÚ MỚI'}
            </Text>

            <Text style={styles.label}>Tiêu đề</Text>
            <TextInput
              style={styles.input}
              placeholder="Nhập tiêu đề..."
              placeholderTextColor="#888"
              value={title}
              onChangeText={setTitle}
            />

            <Text style={styles.label}>Nội dung</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Nhập nội dung ghi chú..."
              placeholderTextColor="#888"
              multiline
              textAlignVertical="top"
              value={content}
              onChangeText={setContent}
            />

            <Text style={styles.label}>Danh mục</Text>
            <View style={styles.categories}>
              {CATEGORIES.map((item) => (
                <Pressable
                  key={item}
                  onPress={() => setCategory(item)}
                  style={[
                    styles.category,
                    category === item && styles.selected,
                  ]}
                >
                  <Text style={styles.categoryText}>{item}</Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.actions}>
              <Pressable style={styles.cancel} onPress={onClose}>
                <Text style={styles.buttonText}>Hủy</Text>
              </Pressable>
              <Pressable style={styles.save} onPress={submit}>
                <Text style={styles.buttonText}>Lưu ghi chú</Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    padding: 18,
  },
  form: {
    backgroundColor: '#242424',
    borderRadius: 18,
    padding: 20,
    maxHeight: '90%',
  },
  heading: {
    color: '#F5C542',
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    color: '#FFFFFF',
    marginBottom: 8,
    marginTop: 12,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#333333',
    color: '#FFFFFF',
    padding: 13,
    borderRadius: 10,
  },
  textArea: {
    height: 110,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  category: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#383838',
  },
  selected: {
    backgroundColor: '#A67C16',
  },
  categoryText: {
    color: '#FFFFFF',
    fontSize: 11,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 25,
  },
  cancel: {
    flex: 1,
    backgroundColor: '#555555',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  save: {
    flex: 1,
    backgroundColor: '#A67C16',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
