import React, { useState } from "react";
import { useEmployees } from "./EmployeeContext";
import { useLeaveRequests } from "./LeaveRequestsContext";
import { useUser } from "./UserContext";

export default function HRPage() {
  const { employees, addTaskForEmployee } = useEmployees();
  const { leaveRequests, updateLeave } = useLeaveRequests();
  const { logout } = useUser();

  const [taskInput, setTaskInput] = useState({
    empId: "",
    title: "",
    deadline: "",
  });
  const [activeTab, setActiveTab] = useState("leaves");

  function handleTaskAssign() {
    if (taskInput.empId && taskInput.title) {
      addTaskForEmployee(parseInt(taskInput.empId), {
        id: Date.now(),
        title: taskInput.title,
        progress: "0%",
        deadline: taskInput.deadline,
      });
      alert("✅ Task Assigned Successfully!");
      setTaskInput({ empId: "", title: "", deadline: "" });
    }
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>HR Dashboard</h2>
        <ul>
          <li
            className={activeTab === "leaves" ? "active" : ""}
            onClick={() => setActiveTab("leaves")}
          >
            Leave Requests
          </li>
          <li
            className={activeTab === "attendance" ? "active" : ""}
            onClick={() => setActiveTab("attendance")}
          >
            Attendance
          </li>
          <li
            className={activeTab === "tasks" ? "active" : ""}
            onClick={() => setActiveTab("tasks")}
          >
            Tasks
          </li>
          <li className="logout" onClick={logout}>
            Logout
          </li>
        </ul>
      </aside>

      <main className="main">
        {/* Leave Requests */}
        {activeTab === "leaves" && (
          <section>
            <h3>Leave Requests</h3>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leaveRequests.length > 0 ? (
                  leaveRequests.map((leave, i) => (
                    <tr key={i}>
                      <td>{leave.name}</td>
                      <td>{leave.leaveType}</td>
                      <td>{leave.fromDate}</td>
                      <td>{leave.toDate}</td>
                      <td>{leave.reason}</td>
                      <td>{leave.status}</td>
                      <td>
                        <button
                          disabled={leave.finalized}
                          onClick={() =>
                            updateLeave(leave.id, { status: "Approved" })
                          }
                        >
                          Approve
                        </button>
                        <button
                          disabled={leave.finalized}
                          onClick={() =>
                            updateLeave(leave.id, { status: "Rejected" })
                          }
                        >
                          Reject
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7}>No leave requests found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>
        )}

        {/* Attendance */}
        {activeTab === "attendance" && (
          <section>
            <h3>Employee Attendance</h3>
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

        {/* Assign/View Tasks */}
        {activeTab === "tasks" && (
          <section>
            <h3>Assign Task to Employee</h3>
            <div className="task-form">
              <select
                value={taskInput.empId}
                onChange={e => setTaskInput({ ...taskInput, empId: e.target.value })}
              >
                <option value="">Select Employee</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.id}>{emp.name}</option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Task Title"
                value={taskInput.title}
                onChange={e => setTaskInput({ ...taskInput, title: e.target.value })}
              />
              <input
                type="date"
                value={taskInput.deadline}
                onChange={e => setTaskInput({ ...taskInput, deadline: e.target.value })}
              />
              <button onClick={handleTaskAssign}>Assign Task</button>
            </div>
            <h4>Existing Tasks</h4>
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
                    <tr key={`${emp.id}-${t.id}`}>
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
      </main>

      <style>{`
        .dashboard { display: flex; min-height: 100vh; }
        .sidebar { width: 220px; background: #036b74ff; color: white; padding: 20px;}
        .sidebar ul { list-style: none; padding: 0; }
        .sidebar ul li { padding: 10px; cursor: pointer; border-radius: 6px; margin-bottom: 8px; text-align: center; transition: 0.3s;}
        .sidebar ul li:hover, .sidebar ul li.active { background: #00a4b6ff; }
        .sidebar ul li.logout { background: #d00000; margin-top: auto; }
        .main { flex: 1; padding: 25px; background: white; border-radius: 10px; box-shadow: 0 4px 10px rgba(0,0,0,0.1); margin: 20px;}
        h3 { color: #036b74ff; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px;}
        th, td { padding: 10px; border-bottom: 1px solid #ddd; text-align: left;}
        thead { background: #00a4b6ff; color: white;}
        button { margin-right:6px; border:none; padding:7px 12px; border-radius:4px; cursor:pointer; background:#0077b6; color:white;}
        button:disabled { opacity:0.5; }
        .task-form {display:flex;gap:10px;margin:15px 0;}
        .task-form select, .task-form input { padding:6px; border:1px solid #b5d1f3; border-radius:3px;}
        @media(max-width:768px){ .dashboard{flex-direction:column;}.sidebar{width:100%;}.main{margin:10px;}}
      `}</style>
    </div>
  );
}
