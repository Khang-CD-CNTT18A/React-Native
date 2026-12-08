
import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

export default function NotificationSettings({ enabled, onToggle, dark }) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.title, { color: dark ? '#FFFFFF' : '#222222' }]}>
            Thông báo
          </Text>
          <Text style={[styles.subtitle, { color: dark ? '#AAAAAA' : '#666666' }]}>
            {enabled ? 'Đã bật thông báo' : 'Đã tắt thông báo'}
          </Text>
        </View>

        <Switch
          value={enabled}
          onValueChange={onToggle}
          trackColor={{ false: '#BBBBBB', true: '#F5C542' }}
          thumbColor={enabled ? '#FFFFFF' : '#F5F5F5'}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: 'bold' },
  subtitle: { fontSize: 13, marginTop: 5 },
});
