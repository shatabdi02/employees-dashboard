import React, { useState } from "react";

import Navbar from "./components/Navbar";
import SummaryCards from "./components/SummaryCards";
import EmployeeTable from "./components/EmployeeTable";
import AddEmployee from "./components/AddEmployee";

import initialEmployees from "./data/employees";

import "./App.css";

function App() {
  const [employees, setEmployees] = useState(initialEmployees);

  const [showAddForm, setShowAddForm] = useState(false);

  function handleAddEmployee(newEmployee) {

    setEmployees((previousEmployees) => [
      ...previousEmployees,
      newEmployee
    ]);
  }

  return (
    <div className="app-container">
      {/* Navigation */}

      <Navbar />

      <main className="container-fluid dashboard-container">

        {/* Page Heading */}
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

          <div>

            <h3 className="fw-bold mb-1">
              Employee Overview
            </h3>

            <p className="text-muted mb-0">
              Manage your organization's employees
            </p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            <i className="bi bi-plus-lg me-2"></i>
            {showAddForm ? "Close Form" : "New Employee"}
          </button>
        </div>

        {/* Summary Cards */}
        <SummaryCards employees={employees} />

        {/* Add Employee Form */}

        {showAddForm && (
          <AddEmployee
            onAddEmployee={handleAddEmployee}
            onClose={() => setShowAddForm(false)}
          />
        )}

        {/* Employee Listing */}
        <EmployeeTable employees={employees} />

        {/* Footer */}
        <footer className="text-center text-muted py-4">

          Employee Management Dashboard  2026

        </footer>
      </main>
    </div>

  );
}

export default App;