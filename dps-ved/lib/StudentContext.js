"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { students as initialStudents, classes as initialClasses } from "./mockData";

const StudentContext = createContext();

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(initialStudents);
  const [classes, setClasses] = useState(initialClasses);

  const addStudent = (studentData) => {
    const newStudent = {
      id: `S${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      ...studentData,
    };
    setStudents((prev) => [...prev, newStudent]);
  };

  const updateStudent = (id, updatedData) => {
    setStudents((prev) =>
      prev.map((student) => (student.id === id ? { ...student, ...updatedData } : student))
    );
  };

  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
  };

  const importStudents = (studentsList) => {
    setStudents((prev) => [...prev, ...studentsList]);
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        classes,
        addStudent,
        updateStudent,
        deleteStudent,
        importStudents,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error("useStudents must be used within a StudentProvider");
  }
  return context;
}
