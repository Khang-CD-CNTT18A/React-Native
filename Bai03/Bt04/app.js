
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Modal,
  TouchableOpacity,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import ProfileForm from './components/ProfileForm';
import ProfileDisplay from './components/ProfileDisplay';

const STORAGE_KEY = '@ProfileApp:student';

export default function App() {
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalMessage, setModalMessage] = useState('');
  const [isConfirm, setIsConfirm] = useState(false);

  const showMessage = (title, message) => {
    setModalTitle(title);
    setModalMessage(message);
    setIsConfirm(false);
    setModalVisible(true);
  };

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const savedData = await AsyncStorage.getItem(STORAGE_KEY);

        if (savedData !== null) {
          setProfile(JSON.parse(savedData));
        }
      } catch (error) {
        showMessage('Lỗi', 'Không thể đọc dữ liệu đã lưu.');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleSave = async (data, errorMessage) => {
    if (!data) {
      showMessage('Thông báo', errorMessage);
      return;
    }

    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));

      setProfile(data);
      setIsEditing(false);

      showMessage(
        'Thành công',
        isEditing
          ? 'Cập nhật hồ sơ thành công!'
          : 'Lưu hồ sơ sinh viên thành công!'
      );
    } catch (error) {
      showMessage('Lỗi', 'Không thể lưu hồ sơ. Vui lòng thử lại.');
    }
  };

  const confirmDelete = () => {
    setModalTitle('Xác nhận xóa');
    setModalMessage('Bạn có chắc chắn muốn xóa hồ sơ sinh viên không?');
    setIsConfirm(true);
    setModalVisible(true);
  };

  const handleDelete = async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);

      setProfile(null);
      setIsEditing(false);
      setModalVisible(false);

      showMessage('Thành công', 'Đã xóa hồ sơ sinh viên!');
    } catch (error) {
      setModalVisible(false);
      showMessage('Lỗi', 'Không thể xóa hồ sơ.');
    }
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>Đang tải hồ sơ...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>PROFILE APP</Text>
        <Text style={styles.headerSubtitle}>
          QUẢN LÝ HỒ SƠ SINH VIÊN
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {profile && !isEditing ? (
          <ProfileDisplay
            profile={profile}
            onEdit={() => setIsEditing(true)}
            onDelete={confirmDelete}
          />
        ) : (
          <ProfileForm
            initialData={isEditing ? profile : null}
            isEditing={isEditing}
            onSave={handleSave}
          />
        )}

        {isEditing && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => setIsEditing(false)}
          >
            <Text style={styles.cancelText}>HỦY CẬP NHẬT</Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      {/* Hộp thoại thông báo và xác nhận */}
      <Modal
        transparent
        animationType="fade"
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>{modalTitle}</Text>
            <Text style={styles.modalMessage}>{modalMessage}</Text>

            {isConfirm ? (
              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.cancelModalButton]}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.modalButtonText}>Hủy bỏ</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.modalButton, styles.confirmButton]}
                  onPress={handleDelete}
                >
                  <Text style={styles.modalButtonText}>Đồng ý</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.okButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Đóng</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFF6FF',
  },
  header: {
    backgroundColor: '#1D4ED8',
    paddingTop: 55,
    paddingBottom: 22,
    alignItems: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#DBEAFE',
    fontSize: 13,
    marginTop: 5,
  },
  content: {
    padding: 18,
    flexGrow: 1,
    justifyContent: 'center',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    color: '#475569',
  },
  cancelButton: {
    backgroundColor: '#64748B',
    padding: 14,
    borderRadius: 9,
    alignItems: 'center',
    marginBottom: 20,
  },
  cancelText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  modalBox: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 22,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    textAlign: 'center',
  },
  modalMessage: {
    fontSize: 15,
    color: '#475569',
    textAlign: 'center',
    marginTop: 15,
    marginBottom: 22,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  modalButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelModalButton: {
    backgroundColor: '#64748B',
  },
  confirmButton: {
    backgroundColor: '#DC2626',
  },
  okButton: {
    backgroundColor: '#2563EB',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
