
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Keyboard,
  ScrollView,
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

export default function App() {
  const [content, setContent] = useState('');
  const [pastedContent, setPastedContent] = useState('');
  const [copiedText, setCopiedText] = useState('');
  const [message, setMessage] = useState(
    'Hãy nhập nội dung văn bản.'
  );

 
  const handleCopy = async () => {
    if (!content.trim()) {
      setMessage('Vui lòng nhập nội dung trước khi sao chép!');
      return;
    }


    setCopiedText(content);

    try {

      await Clipboard.setStringAsync(content);
      setMessage('Đã sao chép nội dung thành công!');
    } catch (error) {

      setMessage('Đã lưu nội dung sao chép trong ứng dụng!');
    }

    Keyboard.dismiss();
  };

 
  const handlePaste = async () => {
    let text = '';

    try {

      text = await Clipboard.getStringAsync();
    } catch (error) {
      text = '';
    }


    if (!text || !text.trim()) {
      text = copiedText;
    }

    if (!text || !text.trim()) {
      setMessage(
        'Clipboard đang trống! Hãy sao chép nội dung trước.'
      );
      return;
    }

    setPastedContent(text);
    setMessage('Đã dán nội dung thành công!');

    Keyboard.dismiss();
  };


  const handleClear = () => {
    setContent('');
    setPastedContent('');

   

    setMessage('Đã xóa nội dung trên giao diện!');
    Keyboard.dismiss();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* TIÊU ĐỀ */}
        <Text style={styles.title}>
          CLIPBOARD APP
        </Text>

        <Text style={styles.subtitle}>
          Sao chép và dán văn bản
        </Text>

        {/* KHU VỰC NHẬP VĂN BẢN */}
        <View style={styles.card}>
          <Text style={styles.label}>
            Nội dung văn bản
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Nhập nội dung tại đây..."
            placeholderTextColor="#94A3B8"
            value={content}
            onChangeText={setContent}
            multiline={true}
            textAlignVertical="top"
          />

          {/* ĐẾM KÝ TỰ */}
          <Text style={styles.counter}>
            Số ký tự: {content.length}
          </Text>

          {/* CÁC NÚT CHỨC NĂNG */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.copyButton]}
              onPress={handleCopy}
              activeOpacity={0.7}
            >
              <Text style={styles.buttonText}>
                Sao chép
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.pasteButton]}
              onPress={handlePaste}
              activeOpacity={0.7}
            >
              <Text style={styles.buttonText}>
                Dán
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.clearButton]}
              onPress={handleClear}
              activeOpacity={0.7}
            >
              <Text style={styles.buttonText}>
                Xóa
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* KHU VỰC HIỂN THỊ NỘI DUNG ĐÃ DÁN */}
        <View style={styles.card}>
          <Text style={styles.label}>
            Nội dung được dán
          </Text>

          <View style={styles.resultBox}>
            <Text style={styles.resultText}>
              {pastedContent ||
                'Chưa có nội dung được dán.'}
            </Text>
          </View>
        </View>

        {/* THÔNG BÁO */}
        <View style={styles.messageBox}>
          <Text style={styles.messageText}>
            {message}
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

// =========================
// STYLE GIAO DIỆN
// =========================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  content: {
    padding: 20,
    paddingTop: 35,
    paddingBottom: 30,
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#2563EB',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 25,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 14,
    marginBottom: 18,
    elevation: 3,
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 12,
  },

  input: {
    minHeight: 130,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: '#1E293B',
    backgroundColor: '#F8FAFC',
  },

  counter: {
    textAlign: 'right',
    color: '#64748B',
    marginTop: 8,
    marginBottom: 15,
    fontSize: 13,
  },

  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },

  button: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },

  copyButton: {
    backgroundColor: '#2563EB',
  },

  pasteButton: {
    backgroundColor: '#16A34A',
  },

  clearButton: {
    backgroundColor: '#DC2626',
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },

  resultBox: {
    minHeight: 90,
    padding: 12,
    backgroundColor: '#F1F5F9',
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  resultText: {
    fontSize: 15,
    color: '#334155',
  },

  messageBox: {
    backgroundColor: '#DBEAFE',
    padding: 15,
    borderRadius: 10,
  },

  messageText: {
    color: '#1D4ED8',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 14,
  },
});
