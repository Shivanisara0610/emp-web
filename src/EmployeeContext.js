import React, { createContext, useContext, useState } from "react";

const EmployeeContext = createContext();

const initialEmployees = [
  {
    id: 1,
    username: "employee1",
    name: "Neha",
    address: "KR Puram,Bangalore",
    phone: "9876543210",
    contacts: [{ name: "Raj", relationship: "Father", phone: "9901122334" }],
    basicSalary: 48000,
    allowances: 12000,
    deductions: 7000,
    attendance: [],
    tasks: [],
  },
  {
    id: 2,
    username: "employee2",
    name: "Harshan",
    address: "Tin Factory,Bangalore",
    phone: "9800654321",
    contacts: [{ name: "Priya", relationship: "Mother", phone: "9944877665" }],
    basicSalary: 52000,
    allowances: 15000,
    deductions: 9000,
    attendance: [],
    tasks: [],
  },
  {
    id: 3,
    username: "employee3",
    name: "Anu",
    address: "Marathalli,Bangalore",
    phone: "9845123098",
    contacts: [{ name: "Suresh", relationship: "Brother", phone: "9900567890" }],
    basicSalary: 50000,
    allowances: 13000,
    deductions: 8000,
    attendance: [],
    tasks: [],
  },
];

export function EmployeeProvider({ children }) {
  const [employees, setEmployees] = useState(initialEmployees);

  function updateEmployeeProfile(id, updates) {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === id ? { ...emp, ...updates } : emp))
    );
  }

  function updateSalary(id, salaryUpdates) {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === id ? { ...emp, ...salaryUpdates } : emp))
    );
  }

  function recordAttendance(id, { date, inOrOut, time }) {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id
          ? {
              ...emp,
              attendance: [
                ...emp.attendance,
                { date, status: "Present", [inOrOut]: time },
              ],
            }
          : emp
      )
    );
  }

  function addTaskForEmployee(id, task) {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id ? { ...emp, tasks: [...emp.tasks, task] } : emp
      )
    );
  }

  const value = {
    employees,
    updateEmployeeProfile,
    updateSalary,
    recordAttendance,
    addTaskForEmployee,
  };

  return (
    <EmployeeContext.Provider value={{ ...value }}>
      {children}
    </EmployeeContext.Provider>
  );
}

export function useEmployees() {
  return useContext(EmployeeContext);
}
