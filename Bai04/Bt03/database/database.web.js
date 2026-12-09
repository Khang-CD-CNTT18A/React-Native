
const DB_NAME = 'StudentAppDB';
const DB_VERSION = 1;

let dbPromise = null;

const openDB = () => {
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('Trình duyệt không hỗ trợ IndexedDB.'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains('classes')) {
        const store = db.createObjectStore('classes', {
          keyPath: 'id',
          autoIncrement: true,
        });
        store.createIndex('name', 'name', { unique: true });
      }

      if (!db.objectStoreNames.contains('students')) {
        const store = db.createObjectStore('students', {
          keyPath: 'id',
          autoIncrement: true,
        });
        store.createIndex('code', 'code', { unique: true });
        store.createIndex('class_id', 'class_id');
      }
    };

    request.onsuccess = () => resolve(request.result);

    request.onerror = () => {
      dbPromise = null;
      reject(request.error);
    };
  });

  return dbPromise;
};

const requestResult = (request) =>
  new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

const getAll = async (storeName) => {
  const db = await openDB();
  const tx = db.transaction(storeName, 'readonly');
  return requestResult(tx.objectStore(storeName).getAll());
};

const addRecord = async (storeName, data) => {
  const db = await openDB();
  const tx = db.transaction(storeName, 'readwrite');
  return requestResult(tx.objectStore(storeName).add(data));
};

const putRecord = async (storeName, data) => {
  const db = await openDB();
  const tx = db.transaction(storeName, 'readwrite');
  return requestResult(tx.objectStore(storeName).put(data));
};

const deleteRecord = async (storeName, id) => {
  const db = await openDB();
  const tx = db.transaction(storeName, 'readwrite');
  return requestResult(tx.objectStore(storeName).delete(Number(id)));
};

// Khởi tạo cơ sở dữ liệu và dữ liệu mẫu
export const initDatabase = async () => {
  await openDB();

  const classes = await getAll('classes');

  if (classes.length === 0) {
    const classNames = ['CNTT18A', 'CNTT18B', 'CNTT18C'];

    for (const name of classNames) {
      await addRecord('classes', { name });
    }

    const savedClasses = await getAll('classes');

    const names = [
     'lâm Minh Khang',
        'Trần Quốc Huy',
        'Hà Văn Sâm',
        'Phạm Hoàng Hải',
        'Nguyễn Anh Quân',
        'Võ thành Phúc',
        'Nguyễn Quốc Huy',
    ];

    let number = 1;

    for (const classItem of savedClasses) {
      for (let i = 0; i < 7; i++) {
        await addRecord('students', {
          class_id: classItem.id,
          code: `SV${String(number).padStart(3, '0')}`,
          fullname: names[i],
          email: `student${number}@gmail.com`,
          phone: `09${String(10000000 + number)}`,
          score: 5 + (number % 6),
        });

        number++;
      }
    }
  }
};

// Lấy danh sách lớp
export const getClasses = async () => {
  const data = await getAll('classes');
  return data.sort((a, b) => b.id - a.id);
};

// Thêm lớp
export const addClass = async (name) => {
  return addRecord('classes', { name: name.trim() });
};

// Sửa lớp
export const updateClass = async (id, name) => {
  const classes = await getAll('classes');
  const item = classes.find((x) => x.id === Number(id));

  if (!item) throw new Error('Không tìm thấy lớp học.');

  return putRecord('classes', {
    ...item,
    name: name.trim(),
  });
};

// Xóa lớp và sinh viên thuộc lớp
export const deleteClass = async (id) => {
  const classId = Number(id);
  const students = await getAll('students');

  for (const student of students) {
    if (student.class_id === classId) {
      await deleteRecord('students', student.id);
    }
  }

  return deleteRecord('classes', classId);
};

// Lấy danh sách sinh viên
export const getStudents = async ({
  keyword = '',
  classId = 'all',
  sortBy = 'fullname',
  order = 'ASC',
} = {}) => {
  const [students, classes] = await Promise.all([
    getAll('students'),
    getAll('classes'),
  ]);

  const search = keyword.trim().toLowerCase();

  let result = students
    .filter((student) => {
      const matchesKeyword =
        student.code.toLowerCase().includes(search) ||
        student.fullname.toLowerCase().includes(search);

      const matchesClass =
        classId === 'all' ||
        student.class_id === Number(classId);

      return matchesKeyword && matchesClass;
    })
    .map((student) => ({
      ...student,
      class_name:
        classes.find((c) => c.id === student.class_id)?.name || '',
    }));

  result.sort((a, b) => {
    let comparison;

    if (sortBy === 'score') {
      comparison = a.score - b.score;
    } else {
      comparison = a.fullname.localeCompare(b.fullname, 'vi');
    }

    return order === 'DESC' ? -comparison : comparison;
  });

  return result;
};

// Thêm sinh viên
export const addStudent = async (student) => {
  return addRecord('students', {
    ...student,
    class_id: Number(student.class_id),
    code: student.code.trim(),
    fullname: student.fullname.trim(),
    email: student.email.trim(),
    phone: student.phone.trim(),
    score: Number(student.score),
  });
};

// Sửa sinh viên
export const updateStudent = async (id, student) => {
  const students = await getAll('students');
  const oldStudent = students.find((x) => x.id === Number(id));

  if (!oldStudent) throw new Error('Không tìm thấy sinh viên.');

  return putRecord('students', {
    ...oldStudent,
    ...student,
    id: Number(id),
    class_id: Number(student.class_id),
    code: student.code.trim(),
    fullname: student.fullname.trim(),
    email: student.email.trim(),
    phone: student.phone.trim(),
    score: Number(student.score),
  });
};

// Xóa sinh viên
export const deleteStudent = async (id) => {
  return deleteRecord('students', id);
};

// Thống kê theo lớp
export const getClassStatistics = async () => {
  const [classes, students] = await Promise.all([
    getAll('classes'),
    getAll('students'),
  ]);

  return classes.map((item) => {
    const list = students.filter(
      (student) => student.class_id === item.id
    );

    const total = list.reduce(
      (sum, student) => sum + Number(student.score),
      0
    );

    return {
      id: item.id,
      name: item.name,
      student_count: list.length,
      average_score:
        list.length > 0
          ? Number((total / list.length).toFixed(2))
          : null,
    };
  });
};
