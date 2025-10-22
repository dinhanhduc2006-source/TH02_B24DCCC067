import React, { useEffect, useState } from "react";
import axios from "axios";

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  address: { street: string; city: string };
}

const Students: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setStudents(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2>Danh sách sinh viên</h2>
      <div style={{ display: "flex", gap: "2rem" }}>
        <ul style={{ width: "200px" }}>
          {students.map((s) => (
            <li
              key={s.id}
              style={{ cursor: "pointer", marginBottom: "0.5rem" }}
              onClick={() => setSelectedStudent(s)}
            >
              {s.name} - {s.email}
            </li>
          ))}
        </ul>
        {selectedStudent && (
          <div>
            <h3>Chi tiết sinh viên</h3>
            <p>Họ tên: {selectedStudent.name}</p>
            <p>Email: {selectedStudent.email}</p>
            <p>Phone: {selectedStudent.phone}</p>
            <p>Website: {selectedStudent.website}</p>
            <p>
              Địa chỉ: {selectedStudent.address.street},{" "}
              {selectedStudent.address.city}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Students;
