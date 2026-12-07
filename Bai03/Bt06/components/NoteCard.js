import React from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, PanResponder
} from 'react-native';

export default function NoteCard({
  note, onEdit, onDelete, onImportant, onCopy
}) {
  const panResponder = React.useMemo(() =>
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 15 &&
        Math.abs(gesture.dx) > Math.abs(gesture.dy),

      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx < -70) {
          onDelete(note.id);
        } else if (gesture.dx > 70) {
          onImportant(note.id);
        }
      },
    }), [note.id, onDelete, onImportant]);

  return (
    <View style={styles.card} {...panResponder.panHandlers}>
      <TouchableOpacity onPress={() => onEdit(note)}>
        <View style={styles.top}>
          <Text style={styles.title}>
            {note.important ? '⭐ ' : ''}{note.title}
          </Text>
          <Text style={styles.category}>{note.category}</Text>
        </View>

        <Text style={styles.content} numberOfLines={3}>
          {note.content}
        </Text>

        <Text style={styles.date}>{note.date}</Text>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onCopy(note.content)}>
          <Text style={styles.action}>Sao chép</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => onImportant(note.id)}>
          <Text style={styles.action}>⭐ Quan trọng</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => onDelete(note.id)}>
          <Text style={styles.delete}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#242424',
    padding: 15,
    borderRadius: 13,
    marginBottom: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#D6AA45',
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    flex: 1,
  },
  category: {
    color: '#D6AA45',
    fontSize: 12,
  },
  content: {
    color: '#BBBBBB',
    marginTop: 10,
    lineHeight: 21,
  },
  date: {
    color: '#777777',
    fontSize: 11,
    marginTop: 10,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    flexWrap: 'wrap',
  },
  action: {
    color: '#D6AA45',
    fontSize: 12,
  },
  delete: {
    color: '#FF6666',
    fontSize: 12,
  },
});