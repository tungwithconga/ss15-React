import React, { useState } from "react";

type Student = {
  id: string;
  name: string;
  dob: string;
  email: string;
  status: "active" | "inactive";
};

const initialStudents: Student[] = [
  {
    id: "SV001",
    name: "Nguyễn Văn A",
    dob: "2023-12-21",
    email: "nva@gmail.com",
    status: "active",
  },
  {
    id: "SV002",
    name: "Nguyễn Thị B",
    dob: "2022-11-21",
    email: "ntb@gmail.com",
    status: "inactive",
  },
];

export default function StudentManagement() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [search, setSearch] = useState("");

  const handleDelete = (id: string) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Quản lý sinh viên</h2>
      <div style={{ marginBottom: 10 }}>
        <button style={{ background: "#1677ff", color: "#fff", padding: "6px 12px", border: "none", borderRadius: 4 }}>
          Thêm mới sinh viên
        </button>
        <select style={{ marginLeft: 20 }}>
          <option value="age">Sắp xếp theo tuổi</option>
        </select>
        <input
          type="text"
          placeholder="Tìm kiếm từ khóa theo tên hoặc email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ marginLeft: 10, padding: "4px 8px" }}
        />
      </div>

      <table border={1} cellPadding={8} style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>STT</th>
            <th>Mã sinh viên</th>
            <th>Tên sinh viên</th>
            <th>Ngày sinh</th>
            <th>Email</th>
            <th>Trạng thái</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((s, index) => (
            <tr key={s.id}>
              <td>{index + 1}</td>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{new Date(s.dob).toLocaleDateString("vi-VN")}</td>
              <td>{s.email}</td>
              <td>
                {s.status === "active" ? (
                  <span style={{ background: "#dfffd6", padding: "2px 6px", borderRadius: 4 }}>Đang hoạt động</span>
                ) : (
                  <span style={{ background: "#ffd6d6", padding: "2px 6px", borderRadius: 4 }}>Ngừng hoạt động</span>
                )}
              </td>
              <td>
                <button style={{ background: "#e0c6ff", marginRight: 4 }}>Chặn</button>
                <button style={{ background: "#ffe699", marginRight: 4 }}>Sửa</button>
                <button style={{ background: "#ffb3b3" }} onClick={() => handleDelete(s.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 10 }}>
        <button>{"<"}</button>
        <button style={{ margin: "0 4px", background: "#1677ff", color: "#fff" }}>1</button>
        <button>2</button>
        <button>3</button>
        <button>...</button>
        <button>{">"}</button>
      </div>
    </div>
  );
}
