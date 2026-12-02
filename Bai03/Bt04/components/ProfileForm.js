
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

const emptyProfile = {
  maSV: '',
  hoTen: '',
  lop: '',
  email: '',
  soThich: '',
};

export default function ProfileForm({ initialData, onSave, isEditing }) {
  const [form, setForm] = useState(emptyProfile);

  useEffect(() => {
    setForm(initialData || emptyProfile);
  }, [initialData]);

  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (
      !form.maSV.trim() ||
      !form.hoTen.trim() ||
      !form.lop.trim() ||
      !form.email.trim() ||
      !form.soThich.trim()
    ) {
      onSave(null, 'Vui lòng nhập đầy đủ tất cả thông tin!');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email.trim())) {
      onSave(null, 'Địa chỉ email không hợp lệ!');
      return;
    }

    onSave({
      maSV: form.maSV.trim(),
      hoTen: form.hoTen.trim(),
      lop: form.lop.trim(),
      email: form.email.trim(),
      soThich: form.soThich.trim(),
    });
  };

  const fields = [
    { key: 'maSV', label: 'Mã sinh viên', placeholder: 'Nhập mã sinh viên' },
    { key: 'hoTen', label: 'Họ và tên', placeholder: 'Nhập họ và tên' },
    { key: 'lop', label: 'Lớp', placeholder: 'Ví dụ: CNTT18A' },
    { key: 'email', label: 'Email', placeholder: 'example@gmail.com' },
    { key: 'soThich', label: 'Sở thích', placeholder: 'Ví dụ: Lập trình, thể thao...' },
  ];

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.form}>
        <Text style={styles.heading}>
          {isEditing ? 'CẬP NHẬT HỒ SƠ' : 'TẠO HỒ SƠ SINH VIÊN'}
        </Text>

        {fields.map(item => (
          <View key={item.key} style={styles.field}>
            <Text style={styles.label}>{item.label}</Text>
            <TextInput
              style={[
                styles.input,
                item.key === 'soThich' && styles.multiline,
              ]}
              placeholder={item.placeholder}
              value={form[item.key]}
              onChangeText={value => updateField(item.key, value)}
              keyboardType={item.key === 'email' ? 'email-address' : 'default'}
              autoCapitalize={item.key === 'email' ? 'none' : 'sentences'}
              multiline={item.key === 'soThich'}
            />
          </View>
        ))}

        <TouchableOpacity style={styles.saveButton} onPress={handleSubmit}>
          <Text style={styles.buttonText}>
            {isEditing ? 'CẬP NHẬT HỒ SƠ' : 'LƯU HỒ SƠ'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  form: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#1D4ED8',
    textAlign: 'center',
    marginBottom: 20,
  },
  field: {
    marginBottom: 14,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 7,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 9,
    padding: 12,
    fontSize: 15,
  },
  multiline: {
    minHeight: 75,
    textAlignVertical: 'top',
  },
  saveButton: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
