
import React from 'react';
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

export default function AppDialog({
  visible,
  title,
  message,
  confirmText = 'Đồng ý',
  cancelText = 'Hủy',
  onConfirm,
  onCancel,
  showCancel = false,
  type = 'success',
}) {
  const buttonColor =
    type === 'danger' ? '#B83B3B' : '#C49A28';

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.dialog}>
          <View style={styles.iconCircle}>
            <Text style={styles.icon}>
              {type === 'danger' ? '!' : '✓'}
            </Text>
          </View>

          <Text style={styles.title}>{title}</Text>

          <Text style={styles.message}>{message}</Text>

          <View style={styles.buttons}>
            {showCancel && (
              <Pressable
                style={[styles.button, styles.cancelButton]}
                onPress={onCancel}
              >
                <Text style={styles.cancelText}>
                  {cancelText}
                </Text>
              </Pressable>
            )}

            <Pressable
              style={[
                styles.button,
                { backgroundColor: buttonColor },
                !showCancel && { flex: 1 },
              ]}
              onPress={onConfirm}
            >
              <Text style={styles.confirmText}>
                {confirmText}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  dialog: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#242424',
    borderRadius: 18,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#5B4A20',
  },

  iconCircle: {
    width: 55,
    height: 55,
    borderRadius: 30,
    backgroundColor: '#3D3520',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  icon: {
    color: '#F5C542',
    fontSize: 30,
    fontWeight: 'bold',
  },

  title: {
    color: '#F5C542',
    fontSize: 19,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },

  message: {
    color: '#EEEEEE',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },

  buttons: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
  },

  button: {
    flex: 1,
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
  },

  cancelButton: {
    backgroundColor: '#444444',
  },

  cancelText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  confirmText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
