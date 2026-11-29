"use client";

import { useState, type FormEvent } from "react";
import styles from "./student-manager.module.css";

export type Student = {
  id: string;
  name: string;
  srn: string;
  course: string;
};

type FormErrors = {
  name?: string;
  srn?: string;
  course?: string;
};

export default function StudentManager() {
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState("");
  const [srn, setSrn] = useState("");
  const [course, setCourse] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  function validateForm(): FormErrors {
    const newErrors: FormErrors = {};

    if (!name.trim()) {
      newErrors.name = "Student name is required.";
    }
    if (!srn.trim()) {
      newErrors.srn = "SRN/ID is required.";
    }
    if (!course.trim()) {
      newErrors.course = "Course is required.";
    }

    return newErrors;
  }

  function resetForm() {
    setName("");
    setSrn("");
    setCourse("");
    setErrors({});
    setEditingId(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const trimmedName = name.trim();
    const trimmedSrn = srn.trim();
    const trimmedCourse = course.trim();

    if (editingId !== null) {
      setStudents((prev) =>
        prev.map((student) =>
          student.id === editingId
            ? {
                ...student,
                name: trimmedName,
                srn: trimmedSrn,
                course: trimmedCourse,
              }
            : student
        )
      );
    } else {
      const newStudent: Student = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: trimmedName,
        srn: trimmedSrn,
        course: trimmedCourse,
      };
      setStudents((prev) => [...prev, newStudent]);
    }

    resetForm();
  }

  function handleEdit(student: Student) {
    setEditingId(student.id);
    setName(student.name);
    setSrn(student.srn);
    setCourse(student.course);
    setErrors({});
  }

  function handleDelete(id: string) {
    setStudents((prev) => prev.filter((student) => student.id !== id));
    if (editingId === id) {
      resetForm();
    }
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredStudents = students.filter((student) => {
    if (!normalizedQuery) {
      return true;
    }
    return (
      student.name.toLowerCase().includes(normalizedQuery) ||
      student.srn.toLowerCase().includes(normalizedQuery) ||
      student.course.toLowerCase().includes(normalizedQuery)
    );
  });

  const isEditing = editingId !== null;

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Student Profile Management System</h1>
          <p className={styles.subtitle}>
            Register, manage and search student records.
          </p>
        </header>

        <div className={styles.layoutGrid}>
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>
              {isEditing ? "Edit Student" : "Add Student"}
            </h2>

            <form onSubmit={handleSubmit} className={styles.form} noValidate>
              <div className={styles.fieldGroup}>
                <label htmlFor="student-srn" className={styles.label}>
                  SRN/ID
                </label>
                <input
                  id="student-srn"
                  type="text"
                  value={srn}
                  onChange={(e) => {
                    setSrn(e.target.value);
                    if (errors.srn) {
                      setErrors((prev) => ({ ...prev, srn: undefined }));
                    }
                  }}
                  placeholder="e.g., PES1UG23CS001"
                  className={styles.input}
                />
                {errors.srn && (
                  <p className={styles.errorText} role="alert">
                    {errors.srn}
                  </p>
                )}
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="student-name" className={styles.label}>
                  Name
                </label>
                <input
                  id="student-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  placeholder="e.g., Aarav Sharma"
                  className={styles.input}
                />
                {errors.name && (
                  <p className={styles.errorText} role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="student-course" className={styles.label}>
                  Course
                </label>
                <input
                  id="student-course"
                  type="text"
                  value={course}
                  onChange={(e) => {
                    setCourse(e.target.value);
                    if (errors.course) {
                      setErrors((prev) => ({ ...prev, course: undefined }));
                    }
                  }}
                  placeholder="e.g., MCA"
                  className={styles.input}
                />
                {errors.course && (
                  <p className={styles.errorText} role="alert">
                    {errors.course}
                  </p>
                )}
              </div>

              <div className={styles.buttonRow}>
                <button type="submit" className={styles.primaryButton}>
                  {isEditing ? "Update Student" : "Add Student"}
                </button>
                {isEditing && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className={styles.secondaryButton}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </section>

          <section className={styles.card}>
            <div className={styles.recordsHeader}>
              <h2 className={styles.cardTitle}>Student Records</h2>
              <span className={styles.recordCount}>
                {students.length} {students.length === 1 ? "student" : "students"}
              </span>
            </div>

            <div className={styles.searchWrapper}>
              <label htmlFor="student-search" className={styles.srOnly}>
                Search students
              </label>
              <input
                id="student-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, SRN/ID, or course..."
                className={styles.input}
              />
            </div>

            {students.length === 0 ? (
              <div className={styles.emptyState}>
                <p>No students registered yet. Use the form to add a student.</p>
              </div>
            ) : filteredStudents.length === 0 ? (
              <div className={styles.emptyState}>
                <p>No matching students found</p>
              </div>
            ) : (
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>SRN/ID</th>
                      <th>Name</th>
                      <th>Course</th>
                      <th className={styles.actionsHeader}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map((student) => (
                      <tr
                        key={student.id}
                        className={
                          editingId === student.id ? styles.editingRow : undefined
                        }
                      >
                        <td className={styles.srnCell}>{student.srn}</td>
                        <td>{student.name}</td>
                        <td>{student.course}</td>
                        <td className={styles.actionsCell}>
                          <button
                            type="button"
                            onClick={() => handleEdit(student)}
                            className={styles.editButton}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(student.id)}
                            className={styles.deleteButton}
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
      </div>
    </main>
  );
}
