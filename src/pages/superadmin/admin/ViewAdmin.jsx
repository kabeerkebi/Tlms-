import React, { useState } from "react";
import { Card, Table, Button, Modal, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom"; // ✅ import useNavigate

function ViewAdmins() {
  const navigate = useNavigate(); // ✅ initialize navigate

  // Sample data
  const adminsData = [
    {
      id: 1,
      adminName: "John Doe",
      email: "john@example.com",
      phone: "1234567890",
      center: "Math Center",
      status: "Active",
    },
    {
      id: 2,
      adminName: "Jane Smith",
      email: "jane@example.com",
      phone: "9876543210",
      center: "Science Hub",
      status: "Inactive",
    },
  ];

  const [admins, setAdmins] = useState(adminsData);
  const [showModal, setShowModal] = useState(false);
  const [selectedAdmin, setSelectedAdmin] = useState(null);

  // Open modal
  const handleEdit = (admin) => {
    setSelectedAdmin(admin);
    setShowModal(true);
  };

  const handleClose = () => {
    setSelectedAdmin(null);
    setShowModal(false);
  };

  const handleSave = () => {
    setAdmins((prev) =>
      prev.map((a) => (a.id === selectedAdmin.id ? selectedAdmin : a))
    );
    handleClose();
  };

  // Sample centers for dropdown
  const centers = ["Math Center", "Science Hub", "English Academy"];

  return (
    <>
      <Card className="m-4 shadow">
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Admins</h5>
          <Button
            variant="primary"
            onClick={() => navigate("/admin/admin/create")} // ✅ navigate to Create Admin page
          >
            + Add Admin
          </Button>
        </Card.Header>

        <Card.Body>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Admin Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Center</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {admins.map((admin) => (
                <tr key={admin.id}>
                  <td>{admin.adminName}</td>
                  <td>{admin.email}</td>
                  <td>{admin.phone}</td>
                  <td>{admin.center}</td>
                  <td>
                    <Button
                      variant={admin.status === "Active" ? "success" : "secondary"}
                      size="sm"
                      disabled
                    >
                      {admin.status}
                    </Button>
                  </td>
                  <td className="text-end">
                    <Button
                      variant="warning"
                      size="sm"
                      className="me-2"
                      onClick={() => handleEdit(admin)}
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
          Total Admins: {admins.length}
        </Card.Footer>
      </Card>

      {/* Edit Modal */}
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Admin</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Admin Name</Form.Label>
              <Form.Control
                type="text"
                value={selectedAdmin?.adminName || ""}
                onChange={(e) =>
                  setSelectedAdmin({ ...selectedAdmin, adminName: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={selectedAdmin?.email || ""}
                onChange={(e) =>
                  setSelectedAdmin({ ...selectedAdmin, email: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="tel"
                value={selectedAdmin?.phone || ""}
                onChange={(e) =>
                  setSelectedAdmin({ ...selectedAdmin, phone: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Center</Form.Label>
              <Form.Select
                value={selectedAdmin?.center || ""}
                onChange={(e) =>
                  setSelectedAdmin({ ...selectedAdmin, center: e.target.value })
                }
              >
                <option value="">Select center</option>
                {centers.map((c, idx) => (
                  <option key={idx} value={c}>
                    {c}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select
                value={selectedAdmin?.status || "Active"}
                onChange={(e) =>
                  setSelectedAdmin({ ...selectedAdmin, status: e.target.value })
                }
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default ViewAdmins;
