import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [students, setStudents] = useState([]);
  const [searchName, setSearchName] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:8086/students");
    setStudents(res.data);
  };

  const addStudent = async () => {
    await axios.post("http://localhost:8086/students", {
      name,
      email,
      course
    });
    setName("");
    setEmail("");
    setCourse("");
    fetchStudents();
  };

  const deleteStudent = async (id) => {
    await axios.delete(`http://localhost:8086/students/${id}`);
    fetchStudents();
  };

  const searchStudent = async () => {
    if (searchName.trim() === "") {
      fetchStudents();
    } else {
      const res = await axios.get(`http://localhost:8086/students/search?name=${searchName}`);
      setStudents(res.data);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "30px" }}>
      <h1>Student Management System</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Enter Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />
      <br /><br />

      <button onClick={addStudent}>Add Student</button>

      <hr />

      <input
        type="text"
        placeholder="Search by Name"
        value={searchName}
        onChange={(e) => setSearchName(e.target.value)}
      />
      <button onClick={searchStudent}>Search</button>

      <h2>Student List</h2>
      <table border="1" align="center" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>
              <td>
                <button onClick={() => deleteStudent(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;