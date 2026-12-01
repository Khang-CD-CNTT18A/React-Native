
import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Modal,
  StatusBar,
} from 'react-native';

export default function App() {
  const [result, setResult] = useState(
    'Chưa có thao tác nào được thực hiện.'
  );

  const [modalVisible, setModalVisible] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalMessage, setModalMessage] = useState('');
  const [modalType, setModalType] = useState('');

  // Hiển thị hộp thoại
  const showDialog = (title, message, type) => {
    setModalTitle(title);
    setModalMessage(message);
    setModalType(type);
    setModalVisible(true);
  };

  // Lưu thông tin
  const handleSave = () => {
    setResult('Bạn đã lưu thông tin thành công!');

    showDialog(
      'Thông báo',
      'Lưu thông tin thành công!',
      'save'
    );
  };

  // Xóa dữ liệu
  const handleDelete = () => {
    showDialog(
      'Xác nhận xóa',
      'Bạn có chắc chắn muốn xóa dữ liệu không?',
      'delete'
    );
  };

  // Thoát ứng dụng
  const handleExit = () => {
    showDialog(
      'Xác nhận thoát',
      'Bạn có muốn kết thúc phiên làm việc không?',
      'exit'
    );
  };

  // Xử lý khi nhấn Đồng ý
  const handleConfirm = () => {
    if (modalType === 'delete') {
      setResult('Bạn đã xác nhận xóa dữ liệu thành công.');
    } else if (modalType === 'exit') {
      setResult('Bạn đã xác nhận kết thúc phiên làm việc.');
    }

    setModalVisible(false);
  };

  // Xử lý khi nhấn Hủy bỏ
  const handleCancel = () => {
    if (modalType === 'delete') {
      setResult('Bạn đã hủy thao tác xóa dữ liệu.');
    } else if (modalType === 'exit') {
      setResult('Bạn đã hủy thao tác thoát.');
    }

    setModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="#172554"
        barStyle="light-content"
      />

      {/* Tiêu đề */}
      <View style={styles.header}>
        <Text style={styles.title}>ALLERT APP</Text>
        <Text style={styles.subtitle}>
          Ứng dụng quản lý thông tin
        </Text>
      </View>

      {/* Nội dung chính */}
      <View style={styles.content}>
        <Text style={styles.heading}>
          CHỌN CHỨC NĂNG
        </Text>

        {/* Nút lưu */}
        <TouchableOpacity
          style={[styles.button, styles.saveButton]}
          onPress={handleSave}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>
            💾 Lưu thông tin
          </Text>
        </TouchableOpacity>

        {/* Nút xóa */}
        <TouchableOpacity
          style={[styles.button, styles.deleteButton]}
          onPress={handleDelete}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>
            🗑 Xóa dữ liệu
          </Text>
        </TouchableOpacity>

        {/* Nút thoát */}
        <TouchableOpacity
          style={[styles.button, styles.exitButton]}
          onPress={handleExit}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>
            🚪 Thoát
          </Text>
        </TouchableOpacity>

        {/* Kết quả */}
        <View style={styles.resultBox}>
          <Text style={styles.resultTitle}>
            KẾT QUẢ THAO TÁC
          </Text>

          <Text style={styles.resultText}>
            {result}
          </Text>
        </View>
      </View>

      {/* Chân trang */}
      <Text style={styles.footer}>
        React Native - Bài 03 - Bt01
      </Text>

      {/* Hộp thoại xác nhận */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCancel}
      >
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>
              {modalTitle}
            </Text>

            <Text style={styles.dialogMessage}>
              {modalMessage}
            </Text>

            <View style={styles.dialogButtons}>
              {modalType !== 'save' && (
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={handleCancel}
                >
                  <Text style={styles.cancelText}>
                    Hủy bỏ
                  </Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={styles.confirmButton}
                onPress={
                  modalType === 'save'
                    ? () => setModalVisible(false)
                    : handleConfirm
                }
              >
                <Text style={styles.confirmText}>
                  Đồng ý
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },

  header: {
    backgroundColor: '#172554',
    paddingVertical: 35,
    alignItems: 'center',
  },

  title: {
    color: '#ffffff',
    fontSize: 27,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#dbeafe',
    fontSize: 15,
    marginTop: 8,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 25,
  },

  heading: {
    textAlign: 'center',
    fontSize: 21,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 25,
  },

  button: {
    padding: 18,
    borderRadius: 12,
    marginBottom: 17,
    alignItems: 'center',
    elevation: 3,
  },

  saveButton: {
    backgroundColor: '#16a34a',
  },

  deleteButton: {
    backgroundColor: '#dc2626',
  },

  exitButton: {
    backgroundColor: '#475569',
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
  },

  resultBox: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 12,
    marginTop: 15,
    borderLeftWidth: 5,
    borderLeftColor: '#2563eb',
    elevation: 2,
  },

  resultTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 10,
  },

  resultText: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 23,
  },

  footer: {
    textAlign: 'center',
    color: '#64748b',
    padding: 15,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  dialog: {
    backgroundColor: '#ffffff',
    width: '100%',
    borderRadius: 16,
    padding: 22,
    elevation: 8,
  },

  dialogTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#172554',
    marginBottom: 14,
  },

  dialogMessage: {
    fontSize: 16,
    color: '#475569',
    lineHeight: 24,
    marginBottom: 25,
  },

  dialogButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },

  cancelButton: {
    paddingVertical: 11,
    paddingHorizontal: 17,
    borderRadius: 8,
    backgroundColor: '#e2e8f0',
  },

  cancelText: {
    color: '#334155',
    fontWeight: 'bold',
  },

  confirmButton: {
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 8,
    backgroundColor: '#2563eb',
  },

  confirmText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
});
