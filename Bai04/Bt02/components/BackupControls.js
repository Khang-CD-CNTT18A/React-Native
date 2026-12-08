
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

export default function BackupControls({
  onBackup,
  onClear,
  onRestore,
  busy,
}) {
  const Button = ({ title, color, onPress }) => (
    <Pressable
      disabled={busy}
      onPress={onPress}
      style={[
        styles.button,
        { backgroundColor: color },
        busy && { opacity: 0.5 },
      ]}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        SAO LƯU & KHÔI PHỤC
      </Text>

      <Button
        title="Sao lưu dữ liệu"
        color="#A67C16"
        onPress={onBackup}
      />

      <Button
        title="Xóa dữ liệu chính"
        color="#B83B3B"
        onPress={onClear}
      />

      <Button
        title="Khôi phục dữ liệu"
        color="#287A55"
        onPress={onRestore}
      />

      <Text style={styles.help}>
        Bản sao lưu được lưu riêng để sử dụng khi cần khôi phục.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#242424',
    padding: 15,
    borderRadius: 14,
    marginTop: 5,
    marginBottom: 20,
  },

  heading: {
    color: '#F5C542',
    fontWeight: 'bold',
    fontSize: 12,
    marginBottom: 12,
  },

  button: {
    padding: 13,
    borderRadius: 9,
    alignItems: 'center',
    marginBottom: 9,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },

  help: {
    color: '#AAAAAA',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 3,
  },
});
