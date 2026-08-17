import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [editingStudent, setEditingStudent] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const emptyForm = {
    name: "",
    email: "",
    skill: "",
    qualification: "",
  };

  const [form, setForm] = useState(emptyForm);

  // Get all students
  const fetchStudents = async () => {
    try {
      const response = await fetch("http://localhost:8080/students");

      if (!response.ok) {
        throw new Error("Failed to fetch students");
      }

      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error(error);

      alert(
        "Backend connection failed. Please make sure Spring Boot is running on port 8080."
      );
    } finally {
      setLoading(false);
    }
  };

  // Add student
  const addStudent = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Failed to add student");
      }

      alert("Student added successfully");

      setForm(emptyForm);
      setShowAddForm(false);

      fetchStudents();
    } catch (error) {
      console.error(error);
      alert("Failed to add student");
    }
  };

  // Delete student
  const deleteStudent = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:8080/students/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete student");
      }

      alert("Student deleted successfully");

      fetchStudents();
    } catch (error) {
      console.error(error);
      alert("Failed to delete student");
    }
  };

  // Start editing
  const startEdit = (student) => {
    setEditingStudent(student);
    setShowAddForm(false);

    setForm({
      name: student.name || "",
      email: student.email || "",
      skill: student.skill || "",
      qualification: student.qualification || "",
    });
  };

  // Handle form changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Update student
  const updateStudent = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:8080/students/${editingStudent.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update student");
      }

      alert("Student updated successfully");

      setEditingStudent(null);
      setForm(emptyForm);

      fetchStudents();
    } catch (error) {
      console.error(error);
      alert("Failed to update student");
    }
  };

  // Open Add Student form
  const openAddForm = () => {
    setEditingStudent(null);
    setForm(emptyForm);
    setShowAddForm(true);
  };

  // Cancel form
  const cancelForm = () => {
    setEditingStudent(null);
    setShowAddForm(false);
    setForm(emptyForm);
  };

  // Load students
  useEffect(() => {
    fetchStudents();
  }, []);

  // Search students
  const filteredStudents = students.filter((student) => {
    const text = search.toLowerCase();

    return (
      student.name?.toLowerCase().includes(text) ||
      student.email?.toLowerCase().includes(text) ||
      student.skill?.toLowerCase().includes(text) ||
      student.qualification?.toLowerCase().includes(text)
    );
  });

  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">

        <div className="logo">
          Skill Platform
        </div>

        <div className="nav-links">
          <a href="#">Home</a>

          <a href="#">Students</a>

          <button
            className="nav-add-btn"
            onClick={openAddForm}
          >
            Add Student
          </button>
        </div>

      </nav>

      {/* Main */}
      <main className="container">

        {/* Header */}
        <div className="page-header">

          <div>
            <h1>Students</h1>

            <p>
              Manage all registered students
            </p>
          </div>

          <div className="student-count">
            {students.length} Students
          </div>

        </div>

        {/* Search */}
        <div className="search-box">

          <input
            type="text"
            placeholder="Search by name, email, skill or qualification..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        {/* Add Student Form */}
        {showAddForm && (

          <div className="edit-form">

            <h2>
              Add Student
            </h2>

            <form onSubmit={addStudent}>

              <input
                type="text"
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="skill"
                placeholder="Skill"
                value={form.skill}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="qualification"
                placeholder="Qualification"
                value={form.qualification}
                onChange={handleChange}
                required
              />

              <div className="form-buttons">

                <button
                  type="submit"
                  className="update-btn"
                >
                  Add Student
                </button>

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={cancelForm}
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        )}

        {/* Edit Student Form */}
        {editingStudent && (

          <div className="edit-form">

            <h2>
              Edit Student
            </h2>

            <form onSubmit={updateStudent}>

              <input
                type="text"
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="skill"
                placeholder="Skill"
                value={form.skill}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="qualification"
                placeholder="Qualification"
                value={form.qualification}
                onChange={handleChange}
                required
              />

              <div className="form-buttons">

                <button
                  type="submit"
                  className="update-btn"
                >
                  Update Student
                </button>

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={cancelForm}
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        )}

        {/* Students */}
        {loading ? (

          <div className="message">
            Loading students...
          </div>

        ) : filteredStudents.length === 0 ? (

          <div className="message">
            No students found.
          </div>

        ) : (

          <div className="student-grid">

            {filteredStudents.map((student) => (

              <div
                className="student-card"
                key={student.id}
              >

                <div className="card-top">

                  <div className="avatar">
                    {student.name?.charAt(0).toUpperCase()}
                  </div>

                  <div>

                    <h2>
                      {student.name}
                    </h2>

                    <span className="student-id">
                      ID: {student.id}
                    </span>

                  </div>

                </div>

                <div className="student-details">

                  <p>
                    <strong>Email:</strong>{" "}
                    {student.email}
                  </p>

                  <p>
                    <strong>Skill:</strong>{" "}
                    {student.skill}
                  </p>

                  <p>
                    <strong>Qualification:</strong>{" "}
                    {student.qualification}
                  </p>

                </div>

                <div className="card-actions">

                  <button
                    className="edit-btn"
                    onClick={() => startEdit(student)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteStudent(student.id)
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </main>

    </div>
  );
}

export default App;