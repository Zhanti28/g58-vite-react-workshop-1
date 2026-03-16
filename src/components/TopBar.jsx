import React from "react";
import { Row, Col, Form } from "react-bootstrap";

function TopBar() {
  return (
    <div className="mb-4">
      <Row className="align-items-center mb-3">
        <Col md={6}>
          <h2 className="mb-0">Tasks</h2>
        </Col>
        <Col md={6}>
          <Form className="d-flex justify-content-md-center mt-3 mt-md-0">
            <div className="search-box d-flex align-items-center">
            <Form.Control
              type="text"
              placeholder="Search tasks..."
              className="me-2"
            />
            <i className="bi bi-search"></i>
            </div>
          </Form>
        </Col>
      </Row>
      <hr />
    </div>
  );
}

export default TopBar;