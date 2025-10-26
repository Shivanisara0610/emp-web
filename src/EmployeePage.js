import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useUser } from "./UserContext";
import { useEmployees } from "./EmployeeContext";
import { useLeaveRequests } from "./LeaveRequestsContext";

const leaveTypes = [
  { label: "Select Leave Type", value: "" },
  { label: "Sick Leave", value: "Sick Leave" },
  { label: "Casual Leave", value: "Casual Leave" },
  { label: "Annual Leave", value: "Annual Leave" },
];

const leaveSchema = Yup.object().shape({
  leaveType: Yup.string().required("Leave type required"),
  fromDate: Yup.date().required("Start date required"),
  toDate: Yup.date()
    .required("End date required")
    .min(Yup.ref("fromDate"), "End date must be after start date"),
  reason: Yup.string().required("Reason required"),
});

export default function EmployeePage() {
  const { user, logout } = useUser();
  const { employees, updateEmployeeProfile, recordAttendance } = useEmployees();
  const { addLeave } = useLeaveRequests();

  const [activeTab, setActiveTab] = useState("attendance");
  const emp = employees.find((e) => e.username === user.username);

  function clockInOut(type) {
    const now = new Date();
    recordAttendance(emp.id, {
      date: now.toISOString().slice(0, 10),
      inOrOut: type,
      time: now.toLocaleTimeString(),
    });
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>Employee Dashboard</h2>
        <ul>
          {["home", "profile", "attendance", "leave", "payroll", "tasks"].map((tab) => (
            <li
              key={tab}
              className={activeTab === tab ? "active" : ""}
              onClick={() => setActiveTab(tab)}
            >
              {tab[0].toUpperCase() + tab.slice(1)}
            </li>
          ))}
          <li className="logout" onClick={logout}>
            Logout
          </li>
        </ul>
      </aside>

      <main className="main">
        {/* Home Tab */}
        {activeTab === "home" && (
          <section>
            <h3>Welcome, {emp.name}</h3>
            <p>This is your company employee dashboard.</p>
          </section>
        )}

        {/* Profile Tab (Editable) */}
        {activeTab === "profile" && (
          <section>
            <h3>Profile</h3>
            <Formik
              initialValues={{ address: emp.address, phone: emp.phone }}
              enableReinitialize
              onSubmit={(values) => {
                updateEmployeeProfile(emp.id, values);
                alert("Profile updated!");
              }}
            >
              {({ values, handleChange }) => (
                <Form className="profile-form">
                  <div>
                    <label>Name:</label>
                    <span>{emp.name}</span>
                  </div>
                  <div>
                    <label>Address:</label>
                    <Field name="address" value={values.address} onChange={handleChange} />
                  </div>
                  <div>
                    <label>Phone:</label>
                    <Field name="phone" value={values.phone} onChange={handleChange} />
                  </div>
                  <button type="submit">Save Changes</button>
                </Form>
              )}
            </Formik>
          </section>
        )}

        {/* Attendance Tab */}
        {activeTab === "attendance" && (
          <section>
            <h3>Attendance</h3>
            <div className="btn-group">
              <button onClick={() => clockInOut("in")}>Clock In</button>
              <button onClick={() => clockInOut("out")}>Clock Out</button>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>In</th>
                  <th>Out</th>
                </tr>
              </thead>
              <tbody>
                {emp.attendance.length > 0 ? (
                  emp.attendance.map((a, i) => (
                    <tr key={i}>
                      <td>{a.date}</td>
                      <td>{a.in || "-"}</td>
                      <td>{a.out || "-"}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3}>No attendance recorded yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>
        )}

        {/* Leave Tab - Modern look */}
        {activeTab === "leave" && (
          <section>
            <h3>Apply for Leave</h3>
            <Formik
              initialValues={{
                name: emp.name,
                leaveType: "",
                fromDate: "",
                toDate: "",
                reason: "",
              }}
              validationSchema={leaveSchema}
              onSubmit={(values, { resetForm }) => {
                addLeave(values);
                alert("Leave request submitted!");
                resetForm();
              }}
            >
              {({ isSubmitting }) => (
                <Form className="leave-form-modern">
                  <div className="form-field">
                    <label htmlFor="leaveType">Leave Type</label>
                    <Field as="select" name="leaveType" id="leaveType">
                      {leaveTypes.map((t) => (
                        <option key={t.value} value={t.value}>{t.label}</option>
                      ))}
                    </Field>
                    <ErrorMessage name="leaveType" component="div" className="error" />
                  </div>

                  <div className="form-field double">
                    <div>
                      <label htmlFor="fromDate">From</label>
                      <Field type="date" name="fromDate" id="fromDate" />
                      <ErrorMessage name="fromDate" component="div" className="error" />
                    </div>
                    <div>
                      <label htmlFor="toDate">To</label>
                      <Field type="date" name="toDate" id="toDate" />
                      <ErrorMessage name="toDate" component="div" className="error" />
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="reason">Reason</label>
                    <Field as="textarea" name="reason" id="reason" rows={3} />
                    <ErrorMessage name="reason" component="div" className="error" />
                  </div>

                  <button type="submit" className="submit-btn-modern" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </button>
                </Form>
              )}
            </Formik>
          </section>
        )}

        {/* Payroll Tab (as List) */}
        {activeTab === "payroll" && (
          <section>
            <h3>Payroll Details</h3>
            <div className="payroll-list">
              <div>
                <span>Basic:</span>
                <span>₹{emp.basicSalary}</span>
              </div>
              <div>
                <span>Allowances:</span>
                <span>₹{emp.allowances}</span>
              </div>
              <div>
                <span>Deductions:</span>
                <span>₹{emp.deductions}</span>
              </div>
              <div>
                <span>Net Salary:</span>
                <span>
                  ₹{emp.basicSalary + emp.allowances - emp.deductions}
                </span>
              </div>
            </div>
          </section>
        )}

        {/* Tasks Tab */}
        {activeTab === "tasks" && (
          <section>
            <h3>Your Tasks</h3>
            {emp.tasks.length > 0 ? (
              <table>
                <thead>
                  <tr>
                    <th>Task Title</th>
                    <th>Progress</th>
                    <th>Deadline</th>
                  </tr>
                </thead>
                <tbody>
                  {emp.tasks.map((task) => (
                    <tr key={task.id}>
                      <td>{task.title}</td>
                      <td>{task.progress}</td>
                      <td>{task.deadline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No tasks assigned yet.</p>
            )}
          </section>
        )}
      </main>

      {/* Styling */}
      <style>{`
        .dashboard {
          display: flex;
          min-height: 100vh;
          background: #f5f7fa;
          font-family: 'Segoe UI', sans-serif;
        }
        .sidebar {
          width: 220px;
          background: #036b74ff;
          color: white;
          padding: 20px;
          flex-shrink: 0;
        }
        .sidebar h2 { text-align: center; margin-bottom: 20px; }
        .sidebar ul { list-style: none; padding: 0; }
        .sidebar ul li {
          padding: 10px;
          cursor: pointer;
          border-radius: 6px;
          margin-bottom: 8px;
          text-align: center;
          transition: 0.3s;
        }
        .sidebar ul li:hover,
        .sidebar ul li.active {
          background: #00a4b6ff;
        }
        .sidebar ul li.logout {
          background: #d00000;
          margin-top: auto;
        }
        .main {
          flex: 1;
          padding: 25px;
          background: white;
          border-radius: 10px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          margin: 20px;
        }
        h3 { color: #036b74ff; }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 10px;
        }
        th, td {
          padding: 10px;
          border-bottom: 1px solid #ddd;
          text-align: left;
        }
        thead { background: #00a4b6ff; color: white; }
        .btn-group button {
          margin-right: 8px;
          padding: 8px 14px;
          background: #00a4b6ff;
          border: none;
          color: white;
          border-radius: 5px;
          cursor: pointer;
        }
        .btn-group button:hover {
          background: #036b74ff;
        }
        /* Modern leave form */
        .leave-form-modern {
          max-width: 440px;
          background: #fafcff;
          border: 1px solid #b6d1eb;
          border-radius: 12px;
          box-shadow: 0 4px 8px #e3eaf3;
          padding: 28px 28px 24px 28px;
          margin-top: 18px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .form-field {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .form-field.double { flex-direction: row; gap: 20px; }
        .form-field label {
          font-weight: 500;
          color: #036b74ff;
          margin-bottom: 3px;
        }
        .leave-form-modern input, .leave-form-modern select, .leave-form-modern textarea {
          padding: 8px 10px;
          border: 1.2px solid #c6d8ee;
          border-radius: 6px;
          font-size: 1rem;
          background: #f9fbfd;
          transition: border 0.2s;
        }
        .leave-form-modern input:focus, .leave-form-modern select:focus, .leave-form-modern textarea:focus {
          outline: none; border-color: #00a4b6ff; box-shadow: 0 0 0 1.5px #0077b622;
        }
        .error { color: #d90429; font-size: 13px; }
        .submit-btn-modern {
          background: #00a4b6ff;
          color: white;
          border: none;
          margin-top: 6px;
          padding: 10px 18px;
          border-radius: 7px;
          font-weight: 500;
          font-size: 1rem;
          cursor: pointer;
          box-shadow: 0 2px 6px #cbe4f8;
          transition: background 0.2s;
        }
        .submit-btn-modern:hover, .submit-btn-modern:focus { background: #036b74ff; }
        /* Payroll list */
        .payroll-list {
          max-width: 320px;
          margin: 20px 0;
          border: 1px solid #00a4b6ff;
          border-radius: 8px;
          padding: 16px;
          background: #f0f4ff;
        }
        .payroll-list > div {
          display: flex;
          justify-content: space-between;
          padding: 8px 0;
          border-bottom: 1px solid #dde6f6;
        }
        .payroll-list > div:last-child { border-bottom: none; }
        .payroll-list span:first-child { color: #036b74ff; }
        .profile-form { max-width:350px; display:flex; flex-direction:column; gap:14px; padding:16px; background: #f0f4ff; border-radius: 8px;}
        .profile-form label { font-weight:500; width:85px; }
        .profile-form div { display:flex; align-items:center; gap:10px; }
        .profile-form input { background:white; border:1px solid #b5d1f3; border-radius:4px; padding:5px; width:180px; }
        .profile-form button { background:#0077b6; color:white; padding: 8px 14px; border:none; border-radius:6px; cursor:pointer; margin-top:8px; }
        @media(max-width:768px){
          .dashboard { flex-direction: column; }
          .sidebar { width: 100%; flex-direction: row; overflow-x: auto; }
          .main { margin: 10px; padding: 15px; }
        }
      `}</style>
    </div>
  );
}
