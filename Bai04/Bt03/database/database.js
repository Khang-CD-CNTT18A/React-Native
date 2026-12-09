
import * as SQLite from 'expo-sqlite';

// Quản lý một kết nối SQLite dùng chung
let dbPromise = null;

const getDB = async () => {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync('studentapp.db');
  }

  return await dbPromise;
};

// Khởi tạo cơ sở dữ liệu
export const initDatabase = async () => {
  const database = await getDB();

  // Bật khóa ngoại
  await database.execAsync('PRAGMA foreign_keys = ON;');

  // Tạo bảng
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS classes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      class_id INTEGER NOT NULL,
      code TEXT NOT NULL UNIQUE,
      fullname TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      score REAL NOT NULL CHECK(score >= 0 AND score <= 10),

      FOREIGN KEY (class_id)
        REFERENCES classes(id)
        ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_students_class
    ON students(class_id);

    CREATE INDEX IF NOT EXISTS idx_students_fullname
    ON students(fullname);
  `);

  // Kiểm tra dữ liệu lớp học
  const result = await database.getFirstAsync(
    'SELECT COUNT(*) AS total FROM classes'
  );

  // Tạo dữ liệu mẫu nếu cơ sở dữ liệu chưa có lớp
  if (result.total === 0) {
    await database.withTransactionAsync(async () => {
      const classNames = [
        'CNTT18A',
        'CNTT18B',
        'CNTT18C',
      ];

      for (const name of classNames) {
        await database.runAsync(
          'INSERT INTO classes (name) VALUES (?)',
          [name]
        );
      }

      const classes = await database.getAllAsync(
        'SELECT id FROM classes ORDER BY id'
      );

      const studentNames = [
        'lâm Minh Khang',
        'Trần Quốc Huy',
        'Hà Văn Sâm',
        'Phạm Hoàng Hải',
        'Nguyễn Anh Quân',
        'Võ thành Phúc',
        'Nguyễn Quốc Huy',
      ];

      let studentNumber = 1;

      for (const classItem of classes) {
        for (let i = 0; i < 7; i++) {
          const code =
            `SV${String(studentNumber).padStart(3, '0')}`;

          await database.runAsync(
            `INSERT INTO students
            (class_id, code, fullname, email, phone, score)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
              classItem.id,
              code,
              studentNames[i],
              `student${studentNumber}@gmail.com`,
              `09${String(10000000 + studentNumber)}`,
              5 + (studentNumber % 6),
            ]
          );

          studentNumber++;
        }
      }
    });
  }

  return database;
};

// Lấy danh sách lớp
export const getClasses = async () => {
  const database = await getDB();

  return database.getAllAsync(
    'SELECT * FROM classes ORDER BY id DESC'
  );
};

// Thêm lớp
export const addClass = async (name) => {
  const database = await getDB();

  return database.runAsync(
    'INSERT INTO classes (name) VALUES (?)',
    [name.trim()]
  );
};

// Sửa lớp
export const updateClass = async (id, name) => {
  const database = await getDB();

  return database.runAsync(
    'UPDATE classes SET name = ? WHERE id = ?',
    [name.trim(), id]
  );
};

// Xóa lớp
export const deleteClass = async (id) => {
  const database = await getDB();

  return database.runAsync(
    'DELETE FROM classes WHERE id = ?',
    [id]
  );
};

// Lấy danh sách sinh viên
export const getStudents = async ({
  keyword = '',
  classId = 'all',
  sortBy = 'fullname',
  order = 'ASC',
} = {}) => {
  const database = await getDB();

  const allowedSort = ['fullname', 'score'];

  const safeSort = allowedSort.includes(sortBy)
    ? sortBy
    : 'fullname';

  const safeOrder = order === 'DESC'
    ? 'DESC'
    : 'ASC';

  const searchKeyword = keyword.trim();

  let sql = `
    SELECT
      students.*,
      classes.name AS class_name
    FROM students
    INNER JOIN classes
      ON students.class_id = classes.id
    WHERE (
      students.code LIKE ?
      OR students.fullname LIKE ?
    )
  `;

  const params = [
    `%${searchKeyword}%`,
    `%${searchKeyword}%`,
  ];

  if (classId !== 'all') {
    sql += ' AND students.class_id = ?';
    params.push(Number(classId));
  }

  sql += ` ORDER BY students.${safeSort} ${safeOrder}`;

  return database.getAllAsync(sql, params);
};

// Thêm sinh viên
export const addStudent = async (student) => {
  const database = await getDB();

  return database.runAsync(
    `INSERT INTO students
    (class_id, code, fullname, email, phone, score)
    VALUES (?, ?, ?, ?, ?, ?)`,
    [
      Number(student.class_id),
      student.code.trim(),
      student.fullname.trim(),
      student.email.trim(),
      student.phone.trim(),
      Number(student.score),
    ]
  );
};

// Sửa sinh viên
export const updateStudent = async (id, student) => {
  const database = await getDB();

  return database.runAsync(
    `UPDATE students
    SET class_id = ?,
        code = ?,
        fullname = ?,
        email = ?,
        phone = ?,
        score = ?
    WHERE id = ?`,
    [
      Number(student.class_id),
      student.code.trim(),
      student.fullname.trim(),
      student.email.trim(),
      student.phone.trim(),
      Number(student.score),
      id,
    ]
  );
};

// Xóa sinh viên
export const deleteStudent = async (id) => {
  const database = await getDB();

  return database.runAsync(
    'DELETE FROM students WHERE id = ?',
    [id]
  );
};

// Thống kê theo lớp
export const getClassStatistics = async () => {
  const database = await getDB();

  return database.getAllAsync(`
    SELECT
      classes.id,
      classes.name,
      COUNT(students.id) AS student_count,
      ROUND(AVG(students.score), 2) AS average_score
    FROM classes
    LEFT JOIN students
      ON classes.id = students.class_id
    GROUP BY classes.id, classes.name
    ORDER BY classes.name
  `);
};
