import React from "react";
import { Nav } from "react-bootstrap";

function Sidebar() {
  return (
    <div className="sidebar d-flex flex-column justify-content-between h-100 p-3">
      <div>
        <div className="sidebar-logo mb-5">
          <i className="bi bi-grid fs-3"></i>
        </div>

        <Nav className="flex-column gap-3">
          <Nav.Link href="#" className="text-dark">
            <i className="bi bi-speedometer2 me-2"></i>
            Dashboard
          </Nav.Link>
          <Nav.Link href="#" className="text-dark">
            <i className="bi bi-people me-2"></i>
            Users
          </Nav.Link>
          <Nav.Link href="#" className="text-dark fw-bold">
            <i className="bi bi-list-check me-2"></i>
            Tasks
          </Nav.Link>
          <Nav.Link href="#" className="text-dark">
            <i className="bi bi-gear me-2"></i>
            Settings
          </Nav.Link>
        </Nav>
      </div>

      <div>
        <div className="small text-muted mb-2">username</div>
        <Nav.Link href="#" className="text-dark p-0">
          <i className="bi bi-box-arrow-left me-2"></i>
          Logout
        </Nav.Link>
      </div>
    </div>
  );
}

export default Sidebar;