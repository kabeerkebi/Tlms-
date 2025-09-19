import React, { useState } from "react";
import { Card, Table, Button, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function AdmissionDetails() {
  const navigate = useNavigate();

  const [admissions, setAdmissions] = useState([
    {
      id: 1,
      studentName: "Alice Johnson",
      email: "alice@example.com",
      center: "Center 1",
      batch: "Batch A",
      classTime: "10:00 AM - 12:00 PM",
      details: "Regular class",
      status: true, // Active
    },
    {
      id: 2,
      studentName: "Bob Smith",
      email: "bob@example.com",
      center: "Center 2",
      batch: "Batch B",
      classTime: "2:00 PM - 4:00 PM",
      details: "Extra classes",
      status: false, // Inactive
    },
  ]);

  const toggleStatus = (id) => {
    setAdmissions((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: !a.status } : a
      )
    );
  };

  return (
    <Card className="m-4 shadow">
      <Card.Header className="d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Admission Details</h5>
        <Button variant="primary" onClick={() => navigate("/center/admission/create")}>
          + Add Admission
        </Button>
      </Card.Header>

      <Card.Body>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Email</th>
              <th>Center</th>
              <th>Batch</th>
              <th>Class Time</th>
              <th>Details</th>
              <th>Status</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {admissions.map((admission) => (
              <tr key={admission.id}>
                <td>{admission.studentName}</td>
                <td>{admission.email}</td>
                <td>{admission.center}</td>
                <td>{admission.batch}</td>
                <td>{admission.classTime}</td>
                <td>{admission.details}</td>
                <td>
                  <Form.Check
                    type="switch"
                    id={`status-${admission.id}`}
                    checked={admission.status}
                    onChange={() => toggleStatus(admission.id)}
                    label={admission.status ? "Active" : "Inactive"}
                  />
                </td>
                <td className="text-end">
                  <Button
                    variant="warning"
                    size="sm"
                    className="me-2"
                    onClick={() => navigate(`/center/admission/edit`)}
                  >
                    Edit
                  </Button>
                  <Button variant="danger" size="sm">
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>

      <Card.Footer className="text-muted">
        Total Admissions: {admissions.length}
      </Card.Footer>
    </Card>
  );
}

export default AdmissionDetails;
