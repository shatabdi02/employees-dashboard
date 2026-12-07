import React, { useState } from "react";

function AddEmployee({ onAddEmployee, onClose }) {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    designation: "",
    status: "Active"
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  function handleChange(e) {

    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: ""
    }));
    setSuccessMessage("");
  }

  function validateForm() {

    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Employee name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else {

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(formData.email)) {
        newErrors.email = "Please enter a valid email";
      }

    }

    if (!formData.department) {
      newErrors.department = "Please select a department";
    }

    if (!formData.designation.trim()) {
      newErrors.designation = "Designation is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {

    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const newEmployee = {
      id: Date.now(),
      employeeId: `EMP-${Date.now()}`,
      name: formData.name.trim(),
      email: formData.email.trim(),
      department: formData.department,
      designation: formData.designation.trim(),
      status: formData.status
    };

    onAddEmployee(newEmployee);
    setSuccessMessage("Employee added successfully!");

    setFormData({
      name: "",
      email: "",
      department: "",
      designation: "",
      status: "Active"
    });
    setErrors({});
  }

  return (
    <div className="card border-0 shadow-sm mb-4">
      <div className="card-header bg-white p-4">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h5 className="fw-bold mb-1">
              Add New Employee
            </h5>

            <p className="text-muted small mb-0">
              Enter employee information below
            </p>
          </div>

          {onClose && (
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              aria-label="Close form"
            ></button>
          )}
        </div>
      </div>

      <div className="card-body p-4">
        {successMessage && (
          <div className="alert alert-success">
            <i className="bi bi-check-circle me-2"></i>
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            {/* Employee Name */}
            <div className="col-12 col-md-6">
              <label className="form-label">
                Employee Name *
              </label>

              <input
                type="text"
                name="name"
                className={`form-control ${
                  errors.name ? "is-invalid" : ""
                }`}
                placeholder="Enter employee name"
                value={formData.name}
                onChange={handleChange}
              />

              {errors.name && (
                <div className="invalid-feedback">
                  {errors.name}
                </div>
              )}

            </div>

            {/* Email */}

            <div className="col-12 col-md-6">

              <label className="form-label">
                Email Address *
              </label>

              <input
                type="email"
                name="email"
                className={`form-control ${
                  errors.email ? "is-invalid" : ""
                }`}
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleChange}
              />

              {errors.email && (
                <div className="invalid-feedback">
                  {errors.email}
                </div>
              )}

            </div>

            {/* Department */}

            <div className="col-12 col-md-6">

              <label className="form-label">
                Department *
              </label>

              <select
                name="department"
                className={`form-select ${
                  errors.department ? "is-invalid" : ""
                }`}
                value={formData.department}
                onChange={handleChange}
              >

                <option value="">
                  Select Department
                </option>

                <option value="IT">IT</option>
                <option value="HR">HR</option>
                <option value="Engineering">Engineering</option>
                <option value="Marketing">Marketing</option>
                <option value="Finance">Finance</option>

              </select>

              {errors.department && (
                <div className="invalid-feedback">
                  {errors.department}
                </div>
              )}

            </div>

            {/* Designation */}

            <div className="col-12 col-md-6">

              <label className="form-label">
                Designation *
              </label>

              <input
                type="text"
                name="designation"
                className={`form-control ${
                  errors.designation ? "is-invalid" : ""
                }`}
                placeholder="Enter designation"
                value={formData.designation}
                onChange={handleChange}
              />

              {errors.designation && (
                <div className="invalid-feedback">
                  {errors.designation}
                </div>
              )}

            </div>

            {/* Status */}

            <div className="col-12 col-md-6">

              <label className="form-label">
                Employment Status
              </label>

              <select
                name="status"
                className="form-select"
                value={formData.status}
                onChange={handleChange}
              >

                <option value="Active">
                  Active
                </option>

                <option value="Inactive">
                  Inactive
                </option>

              </select>

            </div>

          </div>

          {/* Buttons */}

          <div className="d-flex gap-2 mt-4">

            <button
              type="submit"
              className="btn btn-primary px-4"
            >
              <i className="bi bi-person-plus me-2"></i>
              Add Employee
            </button>

            <button
              type="button"
              className="btn btn-outline-secondary px-4"
              onClick={() => {
                setFormData({
                  name: "",
                  email: "",
                  department: "",
                  designation: "",
                  status: "Active"
                });

                setErrors({});
                setSuccessMessage("");
              }}
            >
              Clear
            </button>

          </div>

        </form>

      </div>

    </div>

  );
}

export default AddEmployee;