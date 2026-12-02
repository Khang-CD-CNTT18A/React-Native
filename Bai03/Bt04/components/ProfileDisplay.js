
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProfileDisplay({ profile, onEdit, onDelete }) {
  const items = [
    { label: 'Mã sinh viên', value: profile.maSV },
    { label: 'Họ và tên', value: profile.hoTen },
    { label: 'Lớp', value: profile.lop },
    { label: 'Email', value: profile.email },
    { label: 'Sở thích', value: profile.soThich },
  ];

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>HỒ SƠ SINH VIÊN</Text>

      <View style={styles.avatar}>
        <Text style={styles.avatarText}>🎓</Text>
      </View>

      {items.map((item, index) => (
        <View key={index} style={styles.infoRow}>
          <Text style={styles.label}>{item.label}</Text>
          <Text style={styles.value}>{item.value}</Text>
        </View>
      ))}

      <TouchableOpacity style={styles.editButton} onPress={onEdit}>
        <Text style={styles.buttonText}>✏️ CẬP NHẬT</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
        <Text style={styles.buttonText}>🗑️ XÓA HỒ SƠ</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1D4ED8',
    marginBottom: 15,
  },
  avatar: {
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: '#DBEAFE',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarText: {
    fontSize: 38,
  },
  infoRow: {
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    paddingVertical: 12,
  },
  label: {
    color: '#64748B',
    fontSize: 13,
    marginBottom: 5,
  },
  value: {
    color: '#1E293B',
    fontSize: 16,
    fontWeight: '600',
  },
  editButton: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 20,
  },
  deleteButton: {
    backgroundColor: '#DC2626',
    padding: 14,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
