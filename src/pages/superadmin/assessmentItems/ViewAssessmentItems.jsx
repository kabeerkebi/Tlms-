import React, { useState } from "react";
import { Card, Table, Button, Modal, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function ViewAssessmentItems() {
  const navigate = useNavigate();

  // Sample data
  const items = [
    {
      id: 1,
      category: "Math Assessment",
      englishDesc: "Basic arithmetic skills",
      malayalamDesc: "അടിസ്ഥാന ഗണിത ശാസ്ത്രം",
    },
    {
      id: 2,
      category: "Science Assessment",
      englishDesc: "Physics and Chemistry fundamentals",
      malayalamDesc: "ഭൗതിക ശാസ്ത്രവും രസതന്ത്രവും",
    },
    {
      id: 3,
      category: "English Assessment",
      englishDesc: "Grammar and comprehension",
      malayalamDesc: "വ്യാകരണംയും ഗ്രഹിക്കുകയും",
    },
  ];

  const categories = ["Math Assessment", "Science Assessment", "English Assessment"];

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleEdit = (item) => {
    setSelectedItem(item);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedItem(null);
  };

  const handleSave = () => {
    // API call or state update to save changes
    console.log("Saving item:", selectedItem);
    handleClose();
  };

  return (
    <>
      <Card className="m-4 shadow">
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Assessment Items</h5>
          <Button
            variant="primary"
            onClick={() => navigate("/admin/assessment/item/create")}
          >
            + Add Item
          </Button>
        </Card.Header>

        <Card.Body>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Assessment Category</th>
                <th>English Description</th>
                <th>Malayalam Description</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>{item.category}</td>
                  <td>{item.englishDesc}</td>
                  <td>{item.malayalamDesc}</td>
                  <td className="text-end">
                    <Button
                      variant="warning"
                      size="sm"
                      className="me-2"
                      onClick={() => handleEdit(item)}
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
          Total Items: {items.length}
        </Card.Footer>
      </Card>

      {/* Edit Modal */}
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Assessment Item</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Assessment Category</Form.Label>
              <Form.Select
                value={selectedItem?.category || ""}
                onChange={(e) =>
                  setSelectedItem({ ...selectedItem, category: e.target.value })
                }
              >
                <option value="">-- Select Category --</option>
                {categories.map((cat, idx) => (
                  <option key={idx} value={cat}>
                    {cat}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>English Description</Form.Label>
              <Form.Control
                type="text"
                value={selectedItem?.englishDesc || ""}
                onChange={(e) =>
                  setSelectedItem({ ...selectedItem, englishDesc: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Malayalam Description</Form.Label>
              <Form.Control
                type="text"
                value={selectedItem?.malayalamDesc || ""}
                onChange={(e) =>
                  setSelectedItem({ ...selectedItem, malayalamDesc: e.target.value })
                }
              />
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

export default ViewAssessmentItems;
