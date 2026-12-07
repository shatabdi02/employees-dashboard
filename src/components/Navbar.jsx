import React from "react";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4 py-3">
      <div className="container-fluid">

        <a className="navbar-brand fw-bold" href="#">
          <span className="brand-icon">S</span>
          Square UI
        </a>

        <div className="ms-auto d-flex align-items-center gap-3">

          <span className="text-muted d-none d-md-block">
            Employee Management System
          </span>

          <div className="profile-avatar">
            AD
          </div>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;