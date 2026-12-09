
import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
  Modal,
  Alert,
} from 'react-native';

import {
  initDatabase,
  getClasses,
  addClass,
  updateClass,
  deleteClass,
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  getClassStatistics,
} from './database/database';

const EMPTY_STUDENT = {
  class_id: '',
  code: '',
  fullname: '',
  email: '',
  phone: '',
  score: '8',
};

export default function App() {
  const [loading, setLoading] = useState(true);

  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [statistics, setStatistics] = useState([]);

  const [keyword, setKeyword] = useState('');
  const [classFilter, setClassFilter] = useState('all');
  const [sortBy, setSortBy] = useState('fullname');
  const [sortOrder, setSortOrder] = useState('ASC');

  const [modalType, setModalType] = useState('');
  const [editingId, setEditingId] = useState(null);

  const [className, setClassName] = useState('');
  const [studentForm, setStudentForm] = useState(EMPTY_STUDENT);

  // Trạng thái hộp thoại xác nhận xóa
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Tải dữ liệu
  const loadData = useCallback(async () => {
    try {
      const [classData, studentData, statisticData] =
        await Promise.all([
          getClasses(),
          getStudents({
            keyword,
            classId: classFilter,
            sortBy,
            order: sortOrder,
          }),
          getClassStatistics(),
        ]);

      setClasses(classData);
      setStudents(studentData);
      setStatistics(statisticData);
    } catch (error) {
      console.log('Lỗi tải dữ liệu:', error);
      Alert.alert('Lỗi', 'Không thể tải dữ liệu.');
    }
  }, [keyword, classFilter, sortBy, sortOrder]);

  // Khởi tạo cơ sở dữ liệu
  useEffect(() => {
    let mounted = true;

    const startApp = async () => {
      try {
        await initDatabase();
      } catch (error) {
        console.log('Lỗi khởi tạo database:', error);
        Alert.alert(
          'Lỗi cơ sở dữ liệu',
          error.message || 'Không thể khởi tạo cơ sở dữ liệu.'
        );
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    startApp();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!loading) {
      loadData();
    }
  }, [loading, loadData]);

  // Đóng form
  const closeModal = () => {
    setModalType('');
    setEditingId(null);
    setClassName('');
    setStudentForm(EMPTY_STUDENT);
  };

  // ================= LỚP HỌC =================

  const openAddClass = () => {
    setEditingId(null);
    setClassName('');
    setModalType('class');
  };

  const openEditClass = (item) => {
    setEditingId(item.id);
    setClassName(item.name);
    setModalType('class');
  };

  const saveClass = async () => {
    const name = className.trim();

    if (!name) {
      Alert.alert('Thông báo', 'Vui lòng nhập tên lớp.');
      return;
    }

    try {
      if (editingId !== null) {
        await updateClass(editingId, name);
      } else {
        await addClass(name);
      }

      closeModal();
      await loadData();

      Alert.alert('Thành công', 'Đã lưu thông tin lớp học.');
    } catch (error) {
      console.log('Lỗi lưu lớp:', error);
      Alert.alert(
        'Không thể lưu',
        'Tên lớp có thể đã tồn tại. Vui lòng kiểm tra lại.'
      );
    }
  };

  // Mở hộp thoại xác nhận xóa lớp
  const confirmDeleteClass = (item) => {
    setDeleteTarget({
      type: 'class',
      item,
    });
  };

  // ================= SINH VIÊN =================

  const openAddStudent = () => {
    if (classes.length === 0) {
      Alert.alert('Thông báo', 'Bạn cần tạo lớp học trước.');
      return;
    }

    setEditingId(null);

    setStudentForm({
      ...EMPTY_STUDENT,
      class_id: String(classes[0].id),
    });

    setModalType('student');
  };

  const openEditStudent = (item) => {
    setEditingId(item.id);

    setStudentForm({
      class_id: String(item.class_id),
      code: item.code,
      fullname: item.fullname,
      email: item.email,
      phone: item.phone,
      score: String(item.score),
    });

    setModalType('student');
  };

  const changeStudentField = (field, value) => {
    setStudentForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const saveStudent = async () => {
    const {
      class_id,
      code,
      fullname,
      email,
      phone,
      score,
    } = studentForm;

    if (
      !class_id ||
      !code.trim() ||
      !fullname.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !score.trim()
    ) {
      Alert.alert('Thông báo', 'Vui lòng nhập đầy đủ thông tin.');
      return;
    }

    const numericScore = Number(score);

    if (
      !Number.isFinite(numericScore) ||
      numericScore < 0 ||
      numericScore > 10
    ) {
      Alert.alert(
        'Thông báo',
        'Điểm phải nằm trong khoảng từ 0 đến 10.'
      );
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      Alert.alert('Thông báo', 'Email không hợp lệ.');
      return;
    }

    const student = {
      class_id: Number(class_id),
      code: code.trim(),
      fullname: fullname.trim(),
      email: email.trim(),
      phone: phone.trim(),
      score: numericScore,
    };

    try {
      if (editingId !== null) {
        await updateStudent(editingId, student);
      } else {
        await addStudent(student);
      }

      closeModal();
      await loadData();

      Alert.alert('Thành công', 'Đã lưu thông tin sinh viên.');
    } catch (error) {
      console.log('Lỗi lưu sinh viên:', error);

      Alert.alert(
        'Không thể lưu',
        'Mã sinh viên có thể đã tồn tại hoặc dữ liệu không hợp lệ.'
      );
    }
  };

  // Mở hộp thoại xác nhận xóa sinh viên
  const confirmDeleteStudent = (item) => {
    setDeleteTarget({
      type: 'student',
      item,
    });
  };

  // ================= XÁC NHẬN XÓA =================

  const cancelDelete = () => {
    if (deleting) return;
    setDeleteTarget(null);
  };

  const executeDelete = async () => {
    if (!deleteTarget || deleting) return;

    setDeleting(true);

    try {
      const { type, item } = deleteTarget;

      if (type === 'class') {
        await deleteClass(item.id);

        if (String(classFilter) === String(item.id)) {
          setClassFilter('all');
        }
      } else {
        await deleteStudent(item.id);
      }

      setDeleteTarget(null);
      await loadData();

      Alert.alert(
        'Thành công',
        type === 'class'
          ? 'Đã xóa lớp học.'
          : 'Đã xóa sinh viên.'
      );
    } catch (error) {
      console.log('Lỗi xóa dữ liệu:', error);
      setDeleteTarget(null);
      Alert.alert('Lỗi', error.message || 'Không thể xóa dữ liệu.');
    } finally {
      setDeleting(false);
    }
  };

  // ================= TÌM KIẾM VÀ SẮP XẾP =================

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortOrder((previous) =>
        previous === 'ASC' ? 'DESC' : 'ASC'
      );
    } else {
      setSortBy(field);
      setSortOrder('ASC');
    }
  };

  // ================= MÀN HÌNH TẢI =================

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#F5C542" />
        <Text style={styles.loadingText}>
          Đang khởi tạo cơ sở dữ liệu...
        </Text>
      </View>
    );
  }

  // ================= GIAO DIỆN CHÍNH =================

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.logo}>STUDENT APP</Text>
          <Text style={styles.subtitle}>
            QUẢN LÝ LỚP HỌC VÀ SINH VIÊN
          </Text>
        </View>

        {/* THỐNG KÊ TỔNG QUAN */}
        <View style={styles.overview}>
          <View style={styles.overviewCard}>
            <Text style={styles.overviewNumber}>
              {classes.length}
            </Text>
            <Text style={styles.overviewLabel}>Lớp học</Text>
          </View>

          <View style={styles.overviewCard}>
            <Text style={styles.overviewNumber}>
              {students.length}
            </Text>
            <Text style={styles.overviewLabel}>
              Sinh viên đang hiển thị
            </Text>
          </View>
        </View>

        {/* QUẢN LÝ LỚP HỌC */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              QUẢN LÝ LỚP HỌC
            </Text>

            <TouchableOpacity
              style={styles.smallButton}
              onPress={openAddClass}
            >
              <Text style={styles.smallButtonText}>
                + Thêm lớp
              </Text>
            </TouchableOpacity>
          </View>

          {classes.length === 0 ? (
            <Text style={styles.emptyText}>
              Chưa có lớp học.
            </Text>
          ) : (
            classes.map((item) => (
              <View key={item.id} style={styles.classRow}>
                <Text style={styles.className}>
                  {item.name}
                </Text>

                <View style={styles.actionRow}>
                  <TouchableOpacity
                    onPress={() => openEditClass(item)}
                  >
                    <Text style={styles.editText}>Sửa</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => confirmDeleteClass(item)}
                  >
                    <Text style={styles.deleteText}>Xóa</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>

        {/* TÌM KIẾM VÀ LỌC */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            TÌM KIẾM SINH VIÊN
          </Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Nhập mã hoặc họ tên sinh viên..."
            placeholderTextColor="#888"
            value={keyword}
            onChangeText={setKeyword}
          />

          <Text style={styles.filterTitle}>
            Lọc theo lớp:
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            <TouchableOpacity
              style={[
                styles.filterButton,
                classFilter === 'all' && styles.filterActive,
              ]}
              onPress={() => setClassFilter('all')}
            >
              <Text style={styles.filterText}>Tất cả</Text>
            </TouchableOpacity>

            {classes.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.filterButton,
                  String(classFilter) === String(item.id) &&
                    styles.filterActive,
                ]}
                onPress={() => setClassFilter(String(item.id))}
              >
                <Text style={styles.filterText}>
                  {item.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.sortRow}>
            <TouchableOpacity
              onPress={() => toggleSort('fullname')}
            >
              <Text style={styles.sortText}>
                Sắp xếp tên{' '}
                {sortBy === 'fullname'
                  ? sortOrder === 'ASC' ? '↑' : '↓'
                  : ''}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => toggleSort('score')}
            >
              <Text style={styles.sortText}>
                Sắp xếp điểm{' '}
                {sortBy === 'score'
                  ? sortOrder === 'ASC' ? '↑' : '↓'
                  : ''}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* DANH SÁCH SINH VIÊN */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              DANH SÁCH SINH VIÊN ({students.length})
            </Text>

            <TouchableOpacity
              style={styles.smallButton}
              onPress={openAddStudent}
            >
              <Text style={styles.smallButtonText}>
                + Thêm SV
              </Text>
            </TouchableOpacity>
          </View>

          {students.length === 0 ? (
            <Text style={styles.emptyText}>
              Không tìm thấy sinh viên.
            </Text>
          ) : (
            students.map((item) => (
              <View key={item.id} style={styles.studentCard}>
                <View style={styles.studentInfo}>
                  <Text style={styles.studentName}>
                    {item.fullname}
                  </Text>

                  <Text style={styles.studentDetail}>
                    Mã SV: {item.code}
                  </Text>

                  <Text style={styles.studentDetail}>
                    Lớp: {item.class_name}
                  </Text>

                  <Text style={styles.studentDetail}>
                    Email: {item.email}
                  </Text>

                  <Text style={styles.studentDetail}>
                    Điện thoại: {item.phone}
                  </Text>

                  <Text style={styles.score}>
                    Điểm: {Number(item.score).toFixed(1)}
                  </Text>
                </View>

                <View style={styles.studentActions}>
                  <TouchableOpacity
                    onPress={() => openEditStudent(item)}
                  >
                    <Text style={styles.editText}>Sửa</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => confirmDeleteStudent(item)}
                  >
                    <Text style={styles.deleteText}>Xóa</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>

        {/* THỐNG KÊ THEO LỚP */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            THỐNG KÊ THEO LỚP
          </Text>

          {statistics.map((item) => (
            <View key={item.id} style={styles.statCard}>
              <Text style={styles.className}>
                {item.name}
              </Text>

              <Text style={styles.studentDetail}>
                Số sinh viên: {item.student_count}
              </Text>

              <Text style={styles.score}>
                Điểm trung bình:{' '}
                {item.average_score == null
                  ? 'Chưa có'
                  : Number(item.average_score).toFixed(2)}
              </Text>
            </View>
          ))}
        </View>

        <Text style={styles.footer}>
          STUDENT APP • SQLITE
        </Text>
      </ScrollView>

      {/* FORM LỚP HỌC */}
      <Modal
        visible={modalType === 'class'}
        transparent
        animationType="slide"
        onRequestClose={closeModal}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {editingId !== null
                ? 'SỬA LỚP HỌC'
                : 'THÊM LỚP HỌC'}
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Tên lớp học"
              placeholderTextColor="#888"
              value={className}
              onChangeText={setClassName}
            />

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={closeModal}
              >
                <Text style={styles.buttonText}>Hủy</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.saveButton}
                onPress={saveClass}
              >
                <Text style={styles.buttonText}>Lưu</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* FORM SINH VIÊN */}
      <Modal
        visible={modalType === 'student'}
        transparent
        animationType="slide"
        onRequestClose={closeModal}
      >
        <View style={styles.modalBackground}>
          <View style={styles.studentModal}>
            <ScrollView keyboardShouldPersistTaps="handled">
              <Text style={styles.modalTitle}>
                {editingId !== null
                  ? 'SỬA SINH VIÊN'
                  : 'THÊM SINH VIÊN'}
              </Text>

              <Text style={styles.fieldLabel}>
                Mã sinh viên
              </Text>
              <TextInput
                style={styles.input}
                placeholder="Ví dụ: SV022"
                placeholderTextColor="#888"
                value={studentForm.code}
                onChangeText={(v) =>
                  changeStudentField('code', v)
                }
              />

              <Text style={styles.fieldLabel}>Họ và tên</Text>
              <TextInput
                style={styles.input}
                placeholder="Nhập họ và tên"
                placeholderTextColor="#888"
                value={studentForm.fullname}
                onChangeText={(v) =>
                  changeStudentField('fullname', v)
                }
              />

              <Text style={styles.fieldLabel}>Email</Text>
              <TextInput
                style={styles.input}
                placeholder="example@gmail.com"
                placeholderTextColor="#888"
                keyboardType="email-address"
                autoCapitalize="none"
                value={studentForm.email}
                onChangeText={(v) =>
                  changeStudentField('email', v)
                }
              />

              <Text style={styles.fieldLabel}>
                Số điện thoại
              </Text>
              <TextInput
                style={styles.input}
                placeholder="Nhập số điện thoại"
                placeholderTextColor="#888"
                keyboardType="phone-pad"
                value={studentForm.phone}
                onChangeText={(v) =>
                  changeStudentField('phone', v)
                }
              />

              <Text style={styles.fieldLabel}>Điểm</Text>
              <TextInput
                style={styles.input}
                placeholder="0 - 10"
                placeholderTextColor="#888"
                keyboardType="decimal-pad"
                value={studentForm.score}
                onChangeText={(v) =>
                  changeStudentField('score', v)
                }
              />

              <Text style={styles.fieldLabel}>Chọn lớp</Text>

              <View style={styles.classChoices}>
                {classes.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={[
                      styles.filterButton,
                      String(studentForm.class_id) ===
                        String(item.id) && styles.filterActive,
                    ]}
                    onPress={() =>
                      changeStudentField(
                        'class_id',
                        String(item.id)
                      )
                    }
                  >
                    <Text style={styles.filterText}>
                      {item.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={closeModal}
                >
                  <Text style={styles.buttonText}>Hủy</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.saveButton}
                  onPress={saveStudent}
                >
                  <Text style={styles.buttonText}>Lưu</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* HỘP THOẠI XÁC NHẬN XÓA */}
      <Modal
        visible={deleteTarget !== null}
        transparent
        animationType="fade"
        onRequestClose={cancelDelete}
      >
        <View style={styles.modalBackground}>
          <View style={styles.confirmBox}>
            <Text style={styles.confirmTitle}>
              XÁC NHẬN XÓA
            </Text>

            <Text style={styles.confirmMessage}>
              {deleteTarget?.type === 'class'
                ? `Bạn có chắc chắn muốn xóa lớp "${deleteTarget?.item?.name}" không? Các sinh viên thuộc lớp này cũng sẽ bị xóa.`
                : `Bạn có chắc chắn muốn xóa sinh viên "${deleteTarget?.item?.fullname}" không?`}
            </Text>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelDeleteButton}
                onPress={cancelDelete}
                disabled={deleting}
              >
                <Text style={styles.cancelDeleteText}>
                  HỦY
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.confirmDeleteButton}
                onPress={executeDelete}
                disabled={deleting}
              >
                {deleting ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.confirmDeleteText}>
                    XÓA
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// ================= STYLE =================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#171717',
  },
  loading: {
    flex: 1,
    backgroundColor: '#171717',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#fff',
    marginTop: 15,
  },
  header: {
    paddingTop: 55,
    paddingBottom: 25,
    alignItems: 'center',
    backgroundColor: '#202020',
  },
  logo: {
    color: '#F5C542',
    fontSize: 27,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#aaa',
    fontSize: 11,
    marginTop: 7,
    letterSpacing: 1,
  },
  overview: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    marginTop: 15,
  },
  overviewCard: {
    flex: 1,
    backgroundColor: '#292929',
    padding: 18,
    borderRadius: 12,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  overviewNumber: {
    color: '#F5C542',
    fontSize: 27,
    fontWeight: 'bold',
  },
  overviewLabel: {
    color: '#ddd',
    fontSize: 12,
    marginTop: 5,
    textAlign: 'center',
  },
  section: {
    margin: 15,
    padding: 15,
    backgroundColor: '#242424',
    borderRadius: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#F5C542',
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 12,
  },
  smallButton: {
    backgroundColor: '#F5C542',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 7,
  },
  smallButtonText: {
    color: '#171717',
    fontWeight: 'bold',
    fontSize: 12,
  },
  classRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#3c3c3c',
  },
  className: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 18,
  },
  editText: {
    color: '#F5C542',
    fontWeight: 'bold',
    padding: 5,
  },
  deleteText: {
    color: '#ff6868',
    fontWeight: 'bold',
    padding: 5,
  },
  searchInput: {
    backgroundColor: '#333',
    color: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  filterTitle: {
    color: '#ddd',
    marginBottom: 8,
  },
  filterButton: {
    backgroundColor: '#3a3a3a',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  filterActive: {
    backgroundColor: '#B58B13',
  },
  filterText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  sortRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
  },
  sortText: {
    color: '#F5C542',
    fontWeight: 'bold',
    padding: 5,
  },
  studentCard: {
    backgroundColor: '#303030',
    borderRadius: 10,
    padding: 13,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    color: '#F5C542',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 7,
  },
  studentDetail: {
    color: '#ccc',
    fontSize: 12,
    marginTop: 4,
  },
  score: {
    color: '#F5C542',
    fontWeight: 'bold',
    marginTop: 8,
  },
  studentActions: {
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  statCard: {
    backgroundColor: '#303030',
    padding: 13,
    borderRadius: 9,
    marginBottom: 9,
  },
  emptyText: {
    color: '#aaa',
    textAlign: 'center',
    padding: 15,
  },
  footer: {
    color: '#777',
    textAlign: 'center',
    padding: 25,
    fontSize: 11,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#252525',
    borderRadius: 14,
    padding: 20,
  },
  studentModal: {
    backgroundColor: '#252525',
    borderRadius: 14,
    padding: 20,
    maxHeight: '90%',
  },
  modalTitle: {
    color: '#F5C542',
    fontSize: 19,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#383838',
    color: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 13,
  },
  fieldLabel: {
    color: '#ddd',
    marginBottom: 6,
    fontSize: 13,
  },
  classChoices: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
    gap: 10,
  },
  cancelButton: {
    backgroundColor: '#555',
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: 8,
  },
  saveButton: {
    backgroundColor: '#D9A91E',
    paddingHorizontal: 25,
    paddingVertical: 11,
    borderRadius: 8,
  },
  buttonText: {
    color: '#171717',
    fontWeight: 'bold',
  },

  // Style hộp thoại xác nhận xóa
  confirmBox: {
    backgroundColor: '#252525',
    borderRadius: 15,
    padding: 22,
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: '#444',
  },
  confirmTitle: {
    color: '#F5C542',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  confirmMessage: {
    color: '#eee',
    fontSize: 15,
    lineHeight: 23,
    textAlign: 'center',
    marginBottom: 22,
  },
  cancelDeleteButton: {
    flex: 1,
    backgroundColor: '#555',
    paddingVertical: 13,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelDeleteText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  confirmDeleteButton: {
    flex: 1,
    backgroundColor: '#D93636',
    paddingVertical: 13,
    borderRadius: 8,
    alignItems: 'center',
  },
  confirmDeleteText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
