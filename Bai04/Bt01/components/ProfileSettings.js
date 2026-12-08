
import React from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';

export default function ProfileSettings({
  settings,
  onChange,
  dark,
}) {
  const textColor = dark ? '#FFFFFF' : '#222222';
  const inputBackground = dark ? '#292929' : '#F2F2F2';

  const languages = ['Tiếng Việt', 'English'];
  const fontSizes = [
    { label: 'Nhỏ', value: 'small' },
    { label: 'Vừa', value: 'medium' },
    { label: 'Lớn', value: 'large' },
  ];

  return (
    <View style={styles.container}>
      <Text style={[styles.heading, { color: textColor }]}>
        Thông tin cá nhân
      </Text>

      <Text style={[styles.label, { color: textColor }]}>Họ và tên</Text>
      <TextInput
        value={settings.name}
        onChangeText={(value) => onChange('name', value)}
        placeholder="Nhập họ và tên"
        placeholderTextColor="#999999"
        style={[styles.input, { backgroundColor: inputBackground, color: textColor }]}
      />

      <Text style={[styles.label, { color: textColor }]}>Email</Text>
      <TextInput
        value={settings.email}
        onChangeText={(value) => onChange('email', value)}
        placeholder="Nhập email"
        placeholderTextColor="#999999"
        keyboardType="email-address"
        autoCapitalize="none"
        style={[styles.input, { backgroundColor: inputBackground, color: textColor }]}
      />

      <Text style={[styles.label, { color: textColor }]}>Ngôn ngữ</Text>
      <View style={styles.options}>
        {languages.map((language) => (
          <Pressable
            key={language}
            onPress={() => onChange('language', language)}
            style={[
              styles.option,
              settings.language === language && styles.selected,
            ]}
          >
            <Text style={{
              color: settings.language === language ? '#171717' : textColor,
              fontWeight: '600',
            }}>
              {language}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={[styles.label, { color: textColor }]}>Cỡ chữ</Text>
      <View style={styles.options}>
        {fontSizes.map((item) => (
          <Pressable
            key={item.value}
            onPress={() => onChange('fontSize', item.value)}
            style={[
              styles.option,
              settings.fontSize === item.value && styles.selected,
            ]}
          >
            <Text style={{
              color: settings.fontSize === item.value ? '#171717' : textColor,
              fontWeight: '600',
            }}>
              {item.label}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
    padding: 16,
    borderRadius: 16,
  },
  heading: { fontSize: 17, fontWeight: 'bold', marginBottom: 14 },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 8, marginTop: 10 },
  input: {
    height: 46,
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 14,
  },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  option: {
    borderWidth: 1,
    borderColor: '#88888855',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  selected: {
    backgroundColor: '#F5C542',
    borderColor: '#F5C542',
  },
});
