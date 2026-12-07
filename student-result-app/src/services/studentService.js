const API_URL = "http://localhost:3007/students";
async function request(url, options = {}) { const response = await fetch(url, { headers: { "Content-Type": "application/json" }, ...options }); if (!response.ok) throw new Error("Request failed: " + response.status); if (response.status === 204) return null; return response.json(); }
export const getStudents = () => request(API_URL);
export const addStudent = student => request(API_URL, { method: "POST", body: JSON.stringify(student) });
export const updateStudent = (id, student) => request(API_URL + "/" + id, { method: "PUT", body: JSON.stringify(student) });
export const deleteStudent = id => request(API_URL + "/" + id, { method: "DELETE" });