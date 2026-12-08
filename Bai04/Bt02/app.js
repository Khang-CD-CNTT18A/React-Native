
import React, { useEffect, useMemo, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
  Platform,
} from 'react-native';

import * as FileSystem from 'expo-file-system/legacy';

import Header from './components/Header';
import SearchBar from './components/SearchBar';
import NoteCard from './components/NoteCard';
import NoteForm from './components/NoteForm';
import CategoryFilter from './components/CategoryFilter';
import CategoryStats from './components/CategoryStats';
import BackupControls from './components/BackupControls';
import AppDialog from './components/AppDialog';

// Đường dẫn lưu file trên Android
const NOTES_FILE =
  FileSystem.documentDirectory + 'notes.json';

const BACKUP_FILE =
  FileSystem.documentDirectory + 'notes_backup.json';

// Khóa lưu dữ liệu trên Web
const NOTES_KEY = 'LMK_NOTEBOOK_NOTES';
const BACKUP_KEY = 'LMK_NOTEBOOK_BACKUP';

// Kiểm tra dữ liệu
const isValidNotes = (data) => {
  return (
    Array.isArray(data) &&
    data.every(
      (note) =>
        note &&
        typeof note.id === 'string' &&
        typeof note.title === 'string' &&
        typeof note.content === 'string' &&
        typeof note.category === 'string' &&
        typeof note.updatedAt === 'string'
    )
  );
};

// Ngày hiện tại
const getDate = () => {
  return new Date().toLocaleDateString('vi-VN');
};

// Đọc dữ liệu
const readStoredData = async (key, filePath) => {
  if (Platform.OS === 'web') {
    const content = globalThis.localStorage.getItem(key);

    if (content === null) {
      return null;
    }

    return JSON.parse(content);
  }

  const info = await FileSystem.getInfoAsync(filePath);

  if (!info.exists) {
    return null;
  }

  const content = await FileSystem.readAsStringAsync(filePath);

  return JSON.parse(content);
};

// Ghi dữ liệu
const writeStoredData = async (data, key, filePath) => {
  const content = JSON.stringify(data, null, 2);

  if (Platform.OS === 'web') {
    globalThis.localStorage.setItem(key, content);
    return;
  }

  await FileSystem.writeAsStringAsync(filePath, content);
};

export default function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');

  const [formVisible, setFormVisible] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  // Trạng thái hộp thoại
  const [dialog, setDialog] = useState({
    visible: false,
    title: '',
    message: '',
    confirmText: 'Đóng',
    cancelText: 'Hủy',
    showCancel: false,
    type: 'success',
    onConfirm: null,
  });

  // Hiển thị thông báo trong ứng dụng
  const showMessage = (title, message, type = 'success') => {
    setDialog({
      visible: true,
      title,
      message,
      confirmText: 'Đóng',
      cancelText: 'Hủy',
      showCancel: false,
      type,
      onConfirm: () => {
        setDialog((old) => ({
          ...old,
          visible: false,
        }));
      },
    });
  };

  // Hiển thị hộp thoại xác nhận
  const confirmAction = (
    title,
    message,
    onConfirm,
    confirmText = 'Xác nhận',
    type = 'danger'
  ) => {
    setDialog({
      visible: true,
      title,
      message,
      confirmText,
      cancelText: 'Hủy',
      showCancel: true,
      type,
      onConfirm: async () => {
        setDialog((old) => ({
          ...old,
          visible: false,
        }));

        await onConfirm();
      },
    });
  };

  // Đóng hộp thoại
  const closeDialog = () => {
    setDialog((old) => ({
      ...old,
      visible: false,
    }));
  };

  // Đọc dữ liệu khi mở ứng dụng
  const loadNotes = async () => {
    try {
      const data = await readStoredData(
        NOTES_KEY,
        NOTES_FILE
      );

      // Lần đầu sử dụng: danh sách trống
      if (data === null) {
        await writeStoredData(
          [],
          NOTES_KEY,
          NOTES_FILE
        );

        setNotes([]);
        return;
      }

      if (!isValidNotes(data)) {
        showMessage(
          'Dữ liệu không hợp lệ',
          'Dữ liệu ghi chú không đúng định dạng.',
          'danger'
        );

        setNotes([]);
        return;
      }

      setNotes(data);
    } catch (error) {
      console.log('Lỗi đọc dữ liệu:', error);

      showMessage(
        'Lỗi đọc dữ liệu',
        'Không thể đọc danh sách ghi chú.',
        'danger'
      );

      setNotes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  // Lưu danh sách ghi chú
  const saveNotes = async (data) => {
    await writeStoredData(
      data,
      NOTES_KEY,
      NOTES_FILE
    );

    setNotes(data);
  };

  // Thêm hoặc sửa ghi chú
  const handleSaveNote = async (formData) => {
    try {
      let updatedNotes;

      if (editingNote) {
        updatedNotes = notes.map((item) =>
          item.id === editingNote.id
            ? {
                ...item,
                ...formData,
                updatedAt: getDate(),
              }
            : item
        );
      } else {
        const newNote = {
          id: 'NOTE' + Date.now().toString(),
          ...formData,
          updatedAt: getDate(),
        };

        updatedNotes = [newNote, ...notes];
      }

      await saveNotes(updatedNotes);

      setFormVisible(false);
      setEditingNote(null);

      showMessage(
        'Lưu thành công',
        'Ghi chú của bạn đã được lưu.'
      );
    } catch (error) {
      console.log('Lỗi lưu ghi chú:', error);

      showMessage(
        'Lỗi',
        'Không thể lưu ghi chú. Vui lòng thử lại.',
        'danger'
      );
    }
  };

  // Xóa một ghi chú
  const handleDelete = (note) => {
    confirmAction(
      'Xác nhận xóa',
      `Bạn có chắc muốn xóa ghi chú "${note.title}" không?`,
      async () => {
        try {
          const updatedNotes = notes.filter(
            (item) => item.id !== note.id
          );

          await saveNotes(updatedNotes);

          showMessage(
            'Đã xóa',
            'Ghi chú đã được xóa thành công.'
          );
        } catch (error) {
          console.log('Lỗi xóa:', error);

          showMessage(
            'Lỗi',
            'Không thể xóa ghi chú.',
            'danger'
          );
        }
      },
      'Xóa'
    );
  };

  // Mở form chỉnh sửa
  const handleEdit = (note) => {
    setEditingNote(note);
    setFormVisible(true);
  };

  // Mở form thêm ghi chú
  const handleAdd = () => {
    setEditingNote(null);
    setFormVisible(true);
  };

  // Sao lưu dữ liệu
  const handleBackup = async () => {
    try {
      setBusy(true);

      await writeStoredData(
        notes,
        BACKUP_KEY,
        BACKUP_FILE
      );

      showMessage(
        'Sao lưu thành công',
        `Đã sao lưu ${notes.length} ghi chú.`
      );
    } catch (error) {
      console.log('Lỗi sao lưu:', error);

      showMessage(
        'Sao lưu thất bại',
        'Không thể sao lưu dữ liệu.',
        'danger'
      );
    } finally {
      setBusy(false);
    }
  };

  // Xóa dữ liệu chính
  const handleClear = () => {
    confirmAction(
      'Xóa toàn bộ dữ liệu',
      'Bạn có chắc muốn xóa tất cả ghi chú? Bản sao lưu vẫn được giữ lại.',
      async () => {
        try {
          setBusy(true);

          await saveNotes([]);

          showMessage(
            'Đã xóa dữ liệu',
            'Danh sách ghi chú đã được xóa. Bản sao lưu vẫn được giữ lại.'
          );
        } catch (error) {
          console.log('Lỗi xóa dữ liệu:', error);

          showMessage(
            'Lỗi',
            'Không thể xóa dữ liệu.',
            'danger'
          );
        } finally {
          setBusy(false);
        }
      },
      'Xóa dữ liệu'
    );
  };

  // Khôi phục dữ liệu
  const handleRestore = () => {
    confirmAction(
      'Khôi phục dữ liệu',
      'Bạn có muốn khôi phục ghi chú từ bản sao lưu không?',
      async () => {
        try {
          setBusy(true);

          const backupNotes = await readStoredData(
            BACKUP_KEY,
            BACKUP_FILE
          );

          if (backupNotes === null) {
            showMessage(
              'Chưa có bản sao lưu',
              'Bạn cần sao lưu dữ liệu trước khi khôi phục.',
              'danger'
            );

            return;
          }

          if (!isValidNotes(backupNotes)) {
            throw new Error('Dữ liệu sao lưu không hợp lệ');
          }

          await saveNotes(backupNotes);

          showMessage(
            'Khôi phục thành công',
            `Đã khôi phục ${backupNotes.length} ghi chú.`
          );
        } catch (error) {
          console.log('Lỗi khôi phục:', error);

          showMessage(
            'Khôi phục thất bại',
            'Không thể đọc dữ liệu sao lưu.',
            'danger'
          );
        } finally {
          setBusy(false);
        }
      },
      'Khôi phục',
      'success'
    );
  };

  // Tìm kiếm và lọc danh mục
  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const keyword = search.trim().toLowerCase();

      const matchesSearch =
        note.title.toLowerCase().includes(keyword) ||
        note.content.toLowerCase().includes(keyword);

      const matchesCategory =
        category === 'Tất cả' ||
        note.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [notes, search, category]);

  // Phần đầu danh sách
  const listHeader = (
    <View>
      <Header total={notes.length} />

      <CategoryStats notes={notes} />

      <SearchBar
        value={search}
        onChange={setSearch}
      />

      <CategoryFilter
        selected={category}
        onSelect={setCategory}
      />

      <Text style={styles.sectionTitle}>
        DANH SÁCH GHI CHÚ ({filteredNotes.length})
      </Text>
    </View>
  );

  // Phần cuối danh sách
  const listFooter = (
    <View>
      <Pressable
        style={styles.addButton}
        onPress={handleAdd}
      >
        <Text style={styles.addText}>
          + THÊM GHI CHÚ MỚI
        </Text>
      </Pressable>

      <BackupControls
        onBackup={handleBackup}
        onClear={handleClear}
        onRestore={handleRestore}
        busy={busy}
      />

      <Text style={styles.footer}>
        LMK NOTEBOOK APP
      </Text>
    </View>
  );

  // Màn hình tải dữ liệu
  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          size="large"
          color="#F5C542"
        />

        <Text style={styles.loadingText}>
          Đang tải dữ liệu...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#171717"
      />

      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onEdit={() => handleEdit(item)}
            onDelete={() => handleDelete(item)}
          />
        )}
        ListHeaderComponent={listHeader}
        ListFooterComponent={listFooter}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Chưa có ghi chú nào. Hãy thêm ghi chú mới!
          </Text>
        }
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      />

      <NoteForm
        visible={formVisible}
        note={editingNote}
        onSave={handleSaveNote}
        onClose={() => {
          setFormVisible(false);
          setEditingNote(null);
        }}
      />

      {/* Hộp thoại hiển thị bên trong ứng dụng */}
      <AppDialog
        visible={dialog.visible}
        title={dialog.title}
        message={dialog.message}
        confirmText={dialog.confirmText}
        cancelText={dialog.cancelText}
        showCancel={dialog.showCancel}
        type={dialog.type}
        onConfirm={dialog.onConfirm}
        onCancel={closeDialog}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#171717',
  },

  content: {
    padding: 18,
    paddingTop: 45,
    paddingBottom: 30,
  },

  sectionTitle: {
    color: '#F5C542',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 12,
    letterSpacing: 1,
  },

  addButton: {
    backgroundColor: '#F5C542',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 15,
  },

  addText: {
    color: '#171717',
    fontWeight: 'bold',
    fontSize: 14,
  },

  empty: {
    color: '#AAAAAA',
    textAlign: 'center',
    padding: 25,
    lineHeight: 22,
  },

  footer: {
    color: '#777777',
    textAlign: 'center',
    fontSize: 11,
    letterSpacing: 2,
    marginTop: 10,
  },

  loading: {
    flex: 1,
    backgroundColor: '#171717',
    alignItems: 'center',
    justifyContent: 'center',
  },

  loadingText: {
    color: '#FFFFFF',
    marginTop: 12,
  },
});
