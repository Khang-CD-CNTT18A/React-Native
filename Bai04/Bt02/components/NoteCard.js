
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <Text style={styles.category}>{note.category}</Text>
        <Text style={styles.date}>{note.updatedAt}</Text>
      </View>

      <Text style={styles.title}>{note.title}</Text>
      <Text style={styles.content} numberOfLines={3}>
        {note.content}
      </Text>

      <Text style={styles.code}>Mã: {note.id}</Text>

      <View style={styles.actions}>
        <Pressable style={styles.edit} onPress={onEdit}>
          <Text style={styles.actionText}>Sửa</Text>
        </Pressable>

        <Pressable style={styles.delete} onPress={onDelete}>
          <Text style={styles.actionText}>Xóa</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#292929',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#F5C542',
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  category: {
    color: '#F5C542',
    fontSize: 12,
    fontWeight: 'bold',
  },
  date: {
    color: '#888888',
    fontSize: 11,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 12,
  },
  content: {
    color: '#CCCCCC',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 7,
  },
  code: {
    color: '#888888',
    fontSize: 10,
    marginTop: 10,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
    gap: 10,
  },
  edit: {
    backgroundColor: '#A67C16',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 8,
  },
  delete: {
    backgroundColor: '#B83B3B',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 8,
  },
  actionText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
});
