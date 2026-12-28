import { useEffect, useState } from "react";
import { getStudents, addStudent, deleteStudent } from "./services/studentService";

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ rollNo: "", name: "", age: "", branch: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadStudents() {
    try {
      setLoading(true);
      const data = await getStudents();
      setStudents(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      await addStudent({
        rollNo: form.rollNo.trim(),
        name: form.name.trim(),
        age: Number(form.age),
        branch: form.branch.trim()
      });
      setForm({ rollNo: "", name: "", age: "", branch: "" });
      setMessage("Student added");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    setMessage("");
    setError("");
    try {
      await deleteStudent(id);
      setMessage("Student deleted");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <header className="header">
        <div>
          <span className="pill">Experiment 12 &bull; MERN Stack</span>
          <h1>Student Management System</h1>
          <p className="subtitle">ABES Engineering College &bull; FSD Workshop-I (25VA351) &bull; ECE-A</p>
        </div>
        <div className="count-box">
          <span className="count-num">{students.length}</span>
          <span className="count-label">Students</span>
        </div>
      </header>

      <section className="card">
        <h2>Add Student</h2>
        <form className="form-grid" onSubmit={handleSubmit}>
          <input
            name="rollNo"
            placeholder="Roll No (e.g., CSE301)"
            value={form.rollNo}
            onChange={handleChange}
            required
          />
          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="age"
            type="number"
            min="15"
            max="100"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
            required
          />
          <input
            name="branch"
            placeholder="Branch (e.g., ECE)"
            value={form.branch}
            onChange={handleChange}
            required
          />
          <button type="submit" className="btn-primary">Add Student</button>
        </form>
        {message && <div className="alert success">{message}</div>}
        {error && <div className="alert error">{error}</div>}
      </section>

      <section className="card">
        <h2>Students</h2>
        {loading ? (
          <p className="muted">Loading students from MongoDB...</p>
        ) : students.length === 0 ? (
          <p className="muted">No student records found. Add a student above.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Branch</th>
                  <th style={{ width: "100px" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s._id}>
                    <td><strong>{s.rollNo}</strong></td>
                    <td>{s.name}</td>
                    <td>{s.age}</td>
                    <td><span className="branch-tag">{s.branch}</span></td>
                    <td>
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(s._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
