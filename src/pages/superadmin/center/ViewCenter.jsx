import React, { useState } from "react";
import { Card, Table, Button, Modal, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function ViewCenters() {
  const navigate = useNavigate();

  // Sample data
  const centersData = [
    {
      id: 1,
      centerName: "Math Center",
      location: "New York",
      personName: "John Doe",
      email: "john@example.com",
      phone: "1234567890",
      status: "Active",
      file1: "math_center_doc1.pdf",
      file2: "math_center_doc2.pdf",
      file3: "math_center_doc3.pdf",
    },
    {
      id: 2,
      centerName: "Science Hub",
      location: "California",
      personName: "Jane Smith",
      email: "jane@example.com",
      phone: "9876543210",
      status: "Inactive",
      file1: "science_hub_doc1.pdf",
      file2: "",
      file3: "",
    },
  ];

  const [centers, setCenters] = useState(centersData);
  const [showModal, setShowModal] = useState(false);
  const [selectedCenter, setSelectedCenter] = useState(null);
  const [fileUploads, setFileUploads] = useState({ file1: null, file2: null, file3: null });

  // Open edit modal
  const handleEdit = (center) => {
    setSelectedCenter(center);
    setFileUploads({ file1: null, file2: null, file3: null });
    setShowModal(true);
  };

  const handleClose = () => {
    setSelectedCenter(null);
    setFileUploads({ file1: null, file2: null, file3: null });
    setShowModal(false);
  };

  const handleSave = () => {
    const updatedCenter = {
      ...selectedCenter,
      file1: fileUploads.file1 ? fileUploads.file1.name : selectedCenter.file1,
      file2: fileUploads.file2 ? fileUploads.file2.name : selectedCenter.file2,
      file3: fileUploads.file3 ? fileUploads.file3.name : selectedCenter.file3,
    };

    setCenters((prev) =>
      prev.map((c) => (c.id === updatedCenter.id ? updatedCenter : c))
    );

    handleClose();
  };

  return (
    <>
      <Card className="m-4 shadow">
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Centers</h5>
          <Button variant="primary" onClick={() => navigate("/admin/center/create")}>
            + Add Center
          </Button>
        </Card.Header>

        <Card.Body>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Center Name</th>
                <th>Location</th>
                <th>Person Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Attach File 1</th>
                <th>Attach File 2</th>
                <th>Attach File 3</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {centers.map((center) => (
                <tr key={center.id}>
                  <td>{center.centerName}</td>
                  <td>{center.location}</td>
                  <td>{center.personName}</td>
                  <td>{center.email}</td>
                  <td>{center.phone}</td>
                  <td>
                    <Button
                      variant={center.status === "Active" ? "success" : "secondary"}
                      size="sm"
                      disabled
                    >
                      {center.status}
                    </Button>
                  </td>
                  <td>
                    {center.file1 && (
                      <a href={`/${center.file1}`} target="_blank" rel="noreferrer">
                        {center.file1}
                      </a>
                    )}
                  </td>
                  <td>
                    {center.file2 && (
                      <a href={`/${center.file2}`} target="_blank" rel="noreferrer">
                        {center.file2}
                      </a>
                    )}
                  </td>
                  <td>
                    {center.file3 && (
                      <a href={`/${center.file3}`} target="_blank" rel="noreferrer">
                        {center.file3}
                      </a>
                    )}
                  </td>
                  <td className="text-end">
                    <Button
                      variant="warning"
                      size="sm"
                      className="me-2"
                      onClick={() => handleEdit(center)}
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
          Total Centers: {centers.length}
        </Card.Footer>
      </Card>

      {/* Edit Modal */}
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Center</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Center Name</Form.Label>
              <Form.Control
                type="text"
                value={selectedCenter?.centerName || ""}
                onChange={(e) =>
                  setSelectedCenter({ ...selectedCenter, centerName: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Location</Form.Label>
              <Form.Control
                type="text"
                value={selectedCenter?.location || ""}
                onChange={(e) =>
                  setSelectedCenter({ ...selectedCenter, location: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Person Name</Form.Label>
              <Form.Control
                type="text"
                value={selectedCenter?.personName || ""}
                onChange={(e) =>
                  setSelectedCenter({ ...selectedCenter, personName: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={selectedCenter?.email || ""}
                onChange={(e) =>
                  setSelectedCenter({ ...selectedCenter, email: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="tel"
                value={selectedCenter?.phone || ""}
                onChange={(e) =>
                  setSelectedCenter({ ...selectedCenter, phone: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select
                value={selectedCenter?.status || "Active"}
                onChange={(e) =>
                  setSelectedCenter({ ...selectedCenter, status: e.target.value })
                }
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </Form.Select>
            </Form.Group>

            {/* File Uploads */}
            {[1, 2, 3].map((num) => (
              <Form.Group className="mb-3" key={num}>
                <Form.Label>Attach File {num}</Form.Label>
                <Form.Control
                  type="file"
                  onChange={(e) =>
                    setFileUploads({ ...fileUploads, [`file${num}`]: e.target.files[0] })
                  }
                />
                {selectedCenter?.[`file${num}`] && !fileUploads[`file${num}`] && (
                  <small className="text-muted">
                    Current: {selectedCenter[`file${num}`]}
                  </small>
                )}
              </Form.Group>
            ))}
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

export default ViewCenters;
