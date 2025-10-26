import React, { createContext, useState, useContext } from "react";

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);

  function login({ username, password }) {
    username = username.toLowerCase().trim();
    if (username === "admin" && password === "admin123")
      setUser({ username, role: "admin", name: "Admin" });
    else if (username === "hr" && password === "hr12345")
      setUser({ username, role: "hr", name: "HR Manager" });
    else if (username === "employee1" && password === "emp12345")
      setUser({ username, role: "employee", name: "Neha" });
    else if (username === "employee2" && password === "emp12345")
      setUser({ username, role: "employee", name: "Harshan" });
    else if (username === "employee3" && password === "emp12345")
      setUser({ username, role: "employee", name: "Anu" });
    else alert("Invalid credentials. Try again.");
  }

  function logout() {
    setUser(null);
  }

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
