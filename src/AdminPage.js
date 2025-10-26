import React, { useState } from "react";
import { useEmployees } from "./EmployeeContext";
import { useUser } from "./UserContext";

export default function AdminPage() {
  const { employees, updateSalary } = useEmployees();
  const { logout } = useUser();

  const [activeTab, setActiveTab] = useState("payroll");

  function handleSave() {
    alert("Saved successfully!");
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>Admin Dashboard</h2>
        <ul>
          <li
            className={activeTab === "payroll" ? "active" : ""}
            onClick={() => setActiveTab("payroll")}
          >
            Payroll
          </li>
          <li
            className={activeTab === "tasks" ? "active" : ""}
            onClick={() => setActiveTab("tasks")}
          >
            Tasks
          </li>
          <li
            className={activeTab === "attendance" ? "active" : ""}
            onClick={() => setActiveTab("attendance")}
          >
            Attendance
          </li>
          <li className="logout" onClick={logout}>
            Logout
          </li>
        </ul>
      </aside>

      <main className="main">
        {activeTab === "attendance" && (
          <section>
            <h3>All Employee Attendance</h3>
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Date</th>
                  <th>Clock In</th>
                  <th>Clock Out</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) =>
                  emp.attendance.map((a, i) => (
                    <tr key={emp.id + "-" + i}>
                      <td>{emp.name}</td>
                      <td>{a.date}</td>
                      <td>{a.in || "-"}</td>
                      <td>{a.out || "-"}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </section>
        )}

        {activeTab === "tasks" && (
          <section>
            <h3>HR Assigned Tasks</h3>
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Task</th>
                  <th>Progress</th>
                  <th>Deadline</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) =>
                  emp.tasks.map((t) => (
                    <tr key={emp.id + "-" + t.id}>
                      <td>{emp.name}</td>
                      <td>{t.title}</td>
                      <td>{t.progress}</td>
                      <td>{t.deadline}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </section>
        )}

        {activeTab === "payroll" && (
          <section>
            <h3>Payroll Management</h3>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Basic Salary</th>
                  <th>Allowances</th>
                  <th>Deductions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.id}>
                    <td>{emp.name}</td>
                    <td>
                      <input
                        type="number"
                        value={emp.basicSalary}
                        onChange={(e) =>
                          updateSalary(emp.id, { basicSalary: Number(e.target.value) })
                        }
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        value={emp.allowances}
                        onChange={(e) =>
                          updateSalary(emp.id, { allowances: Number(e.target.value) })
                        }
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        value={emp.deductions}
                        onChange={(e) =>
                          updateSalary(emp.id, { deductions: Number(e.target.value) })
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button className="save-btn" onClick={handleSave}>
              Save Changes
            </button>
          </section>
        )}
      </main>

      <style>{`
        .dashboard{display:flex;min-height:100vh;}
        .sidebar{
          width:240px;background:#036b74ff;color:#fff;padding:32px 10px 24px 24px;display:flex;flex-direction:column;
        }
        .sidebar h2{font-size:2rem;margin-bottom:32px;}
        .sidebar ul{list-style:none;padding:0;flex:1;}
        .sidebar ul li{
          font-size:1.1rem;padding:13px 12px;margin-bottom:10px;border-radius:8px;text-align:left;cursor:pointer;transition: 0.2s;
        }
        .sidebar ul li.active,.sidebar ul li:hover{background:#00a4b6ff;}
        .sidebar ul li.logout{background:#d00000;text-align:center;margin-top:auto;}
        .main{
          flex:1;
          padding:40px 32px 32px 32px;
          background: #f8f9fa;
        }
        h3{color:#00a4b6ff;margin-bottom:16px;font-size:1.35rem;}
        table{width:100%;border-collapse:collapse;margin-bottom:30px;}
        th,td{padding:13px 11px;text-align:left;border-bottom:1px solid #dbe6f5;}
        th{background:#036b74ff;color:#fff;}
        input[type=number]{min-width:90px;padding:6px;border-radius:6px;border:1.2px solid #b6d1eb;background:white;}
        .save-btn{background:#00a4b6ff;color:#fff;border:none;border-radius:7px;padding:12px 32px;font-size:1rem;cursor:pointer;transition:background 0.2s;}
        .save-btn:hover{background:#00a4b6ff;}
        @media (max-width: 900px) {
          .dashboard{flex-direction:column;}
          .sidebar{ width:100%; flex-direction:row; align-items:center;}
          .sidebar ul{display:flex;flex-direction:row;}
          .main{padding:20px 8px;}
        }
      `}</style>
    </div>
  );
}
