
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
  Modal,
  Pressable,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import Header from './components/Header';
import ProfileSettings from './components/ProfileSettings';
import AppearanceSettings from './components/AppearanceSettings';
import NotificationSettings from './components/NotificationSettings';
import ResetButton from './components/ResetButton';

const STORAGE_KEY = 'LMK_SETTINGS';

const DEFAULT_SETTINGS = {
  name: '',
  email: '',
  language: 'Tiếng Việt',
  fontSize: 'medium',
  dark: true,
  notifications: true,
};

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);

  const [showResetModal, setShowResetModal] = useState(false);
  const [resetStatus, setResetStatus] = useState('confirm');

  // Đọc cài đặt đã lưu
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const savedSettings = await AsyncStorage.getItem(STORAGE_KEY);

        if (savedSettings) {
          const parsedSettings = JSON.parse(savedSettings);

          setSettings({
            ...DEFAULT_SETTINGS,
            ...parsedSettings,
          });
        }
      } catch (error) {
        console.log('Lỗi đọc cài đặt:', error);
      } finally {
        setLoaded(true);
      }
    };

    loadSettings();
  }, []);

  // Tự động lưu cài đặt
  useEffect(() => {
    if (!loaded) return;

    const saveSettings = async () => {
      try {
        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(settings)
        );
      } catch (error) {
        console.log('Lỗi lưu cài đặt:', error);
      }
    };

    saveSettings();
  }, [settings, loaded]);

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  // Mở hộp thoại xác nhận
  const resetSettings = () => {
    setResetStatus('confirm');
    setShowResetModal(true);
  };

  // Thực hiện khôi phục
  const confirmReset = async () => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(DEFAULT_SETTINGS)
      );

      setSettings({ ...DEFAULT_SETTINGS });
      setResetStatus('success');
    } catch (error) {
      console.log('Lỗi khôi phục:', error);
      setResetStatus('error');
    }
  };

  if (!loaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#F5C542" />
        <Text style={{ color: '#FFFFFF', marginTop: 10 }}>
          Đang tải cài đặt...
        </Text>
      </View>
    );
  }

  const backgroundColor = settings.dark ? '#171717' : '#F5F5F5';
  const cardColor = settings.dark ? '#242424' : '#FFFFFF';
  const textColor = settings.dark ? '#FFFFFF' : '#222222';

  const previewFontSize = {
    small: 13,
    medium: 16,
    large: 20,
  }[settings.fontSize] || 16;

  return (
    <View style={[styles.screen, { backgroundColor }]}>
      <StatusBar
        barStyle={settings.dark ? 'light-content' : 'dark-content'}
        backgroundColor={backgroundColor}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Header dark={settings.dark} />

        <View style={[styles.card, { backgroundColor: cardColor }]}>
          <ProfileSettings
            settings={settings}
            onChange={updateSetting}
            dark={settings.dark}
          />
        </View>

        <View style={[styles.card, { backgroundColor: cardColor }]}>
          <AppearanceSettings
            dark={settings.dark}
            onToggle={(value) => updateSetting('dark', value)}
          />
        </View>

        <View style={[styles.card, { backgroundColor: cardColor }]}>
          <NotificationSettings
            enabled={settings.notifications}
            dark={settings.dark}
            onToggle={(value) => updateSetting('notifications', value)}
          />
        </View>

        <View style={[styles.preview, { backgroundColor: cardColor }]}>
          <Text style={[styles.previewTitle, { color: textColor }]}>
            Xem trước cỡ chữ
          </Text>

          <Text style={{ color: textColor, fontSize: previewFontSize }}>
            Đây là nội dung mẫu với cỡ chữ bạn đã chọn.
          </Text>
        </View>

        <Text style={[
          styles.savedText,
          { color: settings.dark ? '#AAAAAA' : '#777777' },
        ]}>
          <Text style={{ color: '#F5C542' }}>● </Text>
          Cài đặt được tự động lưu trên thiết bị
        </Text>

        <ResetButton onPress={resetSettings} />

        <Text style={styles.footer}>LMK SETTINGS APP</Text>
      </ScrollView>

      {/* Hộp thoại khôi phục */}
      <Modal
        visible={showResetModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowResetModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            {resetStatus === 'confirm' ? (
              <>
                <Text style={styles.modalTitle}>
                  Khôi phục cài đặt
                </Text>

                <Text style={styles.modalMessage}>
                  Bạn có chắc chắn muốn đưa tất cả cài đặt về mặc định không?
                </Text>

                <View style={styles.modalActions}>
                  <Pressable
                    style={[styles.modalButton, styles.cancelButton]}
                    onPress={() => setShowResetModal(false)}
                  >
                    <Text style={styles.buttonText}>Hủy</Text>
                  </Pressable>

                  <Pressable
                    style={[styles.modalButton, styles.confirmButton]}
                    onPress={confirmReset}
                  >
                    <Text style={styles.buttonText}>Đồng ý</Text>
                  </Pressable>
                </View>
              </>
            ) : (
              <>
                <Text style={styles.modalTitle}>
                  {resetStatus === 'success'
                    ? 'Thành công!'
                    : 'Có lỗi xảy ra'}
                </Text>

                <Text style={styles.modalMessage}>
                  {resetStatus === 'success'
                    ? 'Đã khôi phục tất cả cài đặt mặc định.'
                    : 'Không thể lưu cài đặt mặc định. Vui lòng thử lại.'}
                </Text>

                <Pressable
                  style={[styles.modalButton, styles.confirmButton]}
                  onPress={() => setShowResetModal(false)}
                >
                  <Text style={styles.buttonText}>Đóng</Text>
                </Pressable>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 45,
  },
  card: {
    borderRadius: 16,
    marginBottom: 14,
    padding: 2,
  },
  preview: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,
  },
  previewTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  savedText: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 5,
  },
  footer: {
    color: '#F5C542',
    textAlign: 'center',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 20,
  },
  loading: {
    flex: 1,
    backgroundColor: '#171717',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  modalBox: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#242424',
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
  },
  modalTitle: {
    color: '#F5C542',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  modalMessage: {
    color: '#FFFFFF',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 22,
  },
  modalActions: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
  },
  modalButton: {
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  cancelButton: {
    backgroundColor: '#555555',
  },
  confirmButton: {
    backgroundColor: '#D94A4A',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
