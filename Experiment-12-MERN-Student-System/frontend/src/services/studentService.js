const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export async function getStudents() {
  const res = await fetch(`${API_BASE_URL}/api/students`);
  if (!res.ok) {
    throw new Error("Failed to load students");
  }
  return res.json();
}

export async function addStudent(student) {
  const res = await fetch(`${API_BASE_URL}/api/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Failed to add student");
  }
  return data;
}

export async function updateStudent(id, updates) {
  const res = await fetch(`${API_BASE_URL}/api/students/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates)
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Failed to update student");
  }
  return data;
}

export async function deleteStudent(id) {
  const res = await fetch(`${API_BASE_URL}/api/students/${id}`, {
    method: "DELETE"
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Failed to delete student");
  }
  return data;
}
