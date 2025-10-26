import React from "react";
import { UserProvider, useUser } from "./UserContext";
import { EmployeeProvider } from "./EmployeeContext";
import { LeaveRequestsProvider } from "./LeaveRequestsContext";
import LoginPage from "./LoginPage";
import AdminPage from "./AdminPage";
import HRPage from "./HRPage";
import EmployeePage from "./EmployeePage";

function MainApp() {
  const { user, login, logout } = useUser();

  if (!user) return <LoginPage onLogin={login} />;

  if (user.role === "admin") return <AdminPage logout={logout} />;
  if (user.role === "hr") return <HRPage logout={logout} />;
  if (user.role === "employee") return <EmployeePage logout={logout} />;

  return <h2>Invalid Role Detected</h2>;
}

export default function App() {
  return (
    <UserProvider>
      <EmployeeProvider>
        <LeaveRequestsProvider>
          <MainApp />
        </LeaveRequestsProvider>
      </EmployeeProvider>
    </UserProvider>
  );
}
