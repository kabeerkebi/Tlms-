import React, { useState } from "react";
import { Card, Table, Button, Modal, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function ViewAssessmentCategory() {
  const navigate = useNavigate();

  // Sample data
  const categories = [
    { id: 1, name: "Math Assessment" },
    { id: 2, name: "Science Assessment" },
    { id: 3, name: "English Assessment" },
  ];

  // State for modal
  const [showModal, setShowModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Open edit modal
  const handleEdit = (category) => {
    setSelectedCategory(category);
    setShowModal(true);
  };

  // Close modal
  const handleClose = () => {
    setShowModal(false);
    setSelectedCategory(null);
  };

  // Handle Save
  const handleSave = () => {
    // API call to update category will go here
    console.log("Saving category:", selectedCategory);
    handleClose();
  };

  return (
    <>
      <Card className="m-4 shadow">
        {/* Card Header */}
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Assessment Categories</h5>
          <Button
            variant="primary"
            onClick={() => navigate("/admin/assessment/category/create")}
          >
            + Add Category
          </Button>
        </Card.Header>

        {/* Card Body with Table */}
        <Card.Body>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Assessment Name</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr key={cat.id}>
                  <td>{cat.name}</td>
                  <td className="text-end">
                    <Button
                      variant="warning"
                      size="sm"
                      className="me-2"
                      onClick={() => handleEdit(cat)}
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

        {/* Card Footer */}
        <Card.Footer className="text-muted">
          Total Categories: {categories.length}
        </Card.Footer>
      </Card>

      {/* Edit Modal */}
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Category</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group>
              <Form.Label>Assessment Category Name</Form.Label>
              <Form.Control
                type="text"
                value={selectedCategory?.name || ""}
                onChange={(e) =>
                  setSelectedCategory({
                    ...selectedCategory,
                    name: e.target.value,
                  })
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

export default ViewAssessmentCategory;
