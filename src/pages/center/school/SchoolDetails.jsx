import React, { useState } from "react";
import { Card, Table, Button, Modal, Form } from "react-bootstrap";

function ViewSchools() {
  const [schools, setSchools] = useState([
    { id: 1, name: "Green Valley High", notes: "Focus on science programs" },
    { id: 2, name: "Sunrise Public School", notes: "Strong arts department" },
    { id: 3, name: "St. Mary’s Academy", notes: "Excellent sports facilities" },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [selectedSchool, setSelectedSchool] = useState(null);

  // Open edit modal
  const handleEdit = (school) => {
    setSelectedSchool(school);
    setShowModal(true);
  };

  // Save edited school
  const handleSave = () => {
    setSchools((prev) =>
      prev.map((s) =>
        s.id === selectedSchool.id ? selectedSchool : s
      )
    );
    setShowModal(false);
  };

  // Delete school
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this school?")) {
      setSchools((prev) => prev.filter((s) => s.id !== id));
    }
  };

  return (
    <Card className="m-4 shadow">
      <Card.Header className="d-flex justify-content-between align-items-center">
        <h5 className="mb-0">School Details</h5>
        <Button variant="primary">+ Add School</Button>
      </Card.Header>

      <Card.Body>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>School Name</th>
              <th>Notes</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {schools.map((school) => (
              <tr key={school.id}>
                <td>{school.name}</td>
                <td>{school.notes}</td>
                <td className="text-end">
                  <Button
                    variant="warning"
                    size="sm"
                    className="me-2"
                    onClick={() => handleEdit(school)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(school.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>

      {/* Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit School</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedSchool && (
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>School Name</Form.Label>
                <Form.Control
                  type="text"
                  value={selectedSchool.name}
                  onChange={(e) =>
                    setSelectedSchool({
                      ...selectedSchool,
                      name: e.target.value,
                    })
                  }
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Notes</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={selectedSchool.notes}
                  onChange={(e) =>
                    setSelectedSchool({
                      ...selectedSchool,
                      notes: e.target.value,
                    })
                  }
                />
              </Form.Group>
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </Card>
  );
}

export default ViewSchools;
