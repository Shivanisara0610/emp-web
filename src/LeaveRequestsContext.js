import React, { createContext, useContext, useState } from "react";
const LeaveRequestsContext = createContext();

export function LeaveRequestsProvider({ children }) {
  const [leaveRequests, setLeaveRequests] = useState([]);

  const addLeave = (leave) => {
    setLeaveRequests((prev) => [
      ...prev,
      { id: Date.now(), status: "Pending", finalized: false, ...leave },
    ]);
  };

  const updateLeave = (id, updates) => {
    setLeaveRequests((prev) =>
      prev.map((req) =>
        req.id === id ? { ...req, ...updates, finalized: true } : req
      )
    );
  };

  return (
    <LeaveRequestsContext.Provider
      value={{ leaveRequests, addLeave, updateLeave }}
    >
      {children}
    </LeaveRequestsContext.Provider>
  );
}

export function useLeaveRequests() {
  return useContext(LeaveRequestsContext);
}
