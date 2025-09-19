import React, { useState } from "react";
import { Card, Table, Button, Modal, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function ViewAssessmentAttachments() {
  const navigate = useNavigate();

  // Sample data
  const attachments = [
    { id: 1, label: "Math Notes", file: "math_notes.pdf" },
    { id: 2, label: "Science Reference", file: "science_ref.docx" },
    { id: 3, label: "English Worksheet", file: "english_ws.xlsx" },
  ];

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [selectedAttachment, setSelectedAttachment] = useState(null);
  const [file, setFile] = useState(null);

  const handleEdit = (attachment) => {
    setSelectedAttachment(attachment);
    setFile(null);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedAttachment(null);
    setFile(null);
  };

  const handleSave = () => {
    // API call to save attachment changes
    console.log("Saving attachment:", selectedAttachment, "New file:", file);
    handleClose();
  };

  return (
    <>
      <Card className="m-4 shadow">
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Assessment Attachments</h5>
          <Button
            variant="primary"
            onClick={() => navigate("/admin/assessment/attachments/create")}
          >
            + Add Attachment
          </Button>
        </Card.Header>

        <Card.Body>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Label Name</th>
                <th>Attached File</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {attachments.map((att) => (
                <tr key={att.id}>
                  <td>{att.label}</td>
                  <td>
                    <a href={`/${att.file}`} target="_blank" rel="noreferrer">
                      {att.file}
                    </a>
                  </td>
                  <td className="text-end">
                    <Button
                      variant="warning"
                      size="sm"
                      className="me-2"
                      onClick={() => handleEdit(att)}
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
          Total Attachments: {attachments.length}
        </Card.Footer>
      </Card>

      {/* Edit Modal */}
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Attachment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Label Name</Form.Label>
              <Form.Control
                type="text"
                value={selectedAttachment?.label || ""}
                onChange={(e) =>
                  setSelectedAttachment({
                    ...selectedAttachment,
                    label: e.target.value,
                  })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Attach File</Form.Label>
              <Form.Control
                type="file"
                onChange={(e) => setFile(e.target.files[0])}
              />
              {selectedAttachment?.file && !file && (
                <small className="text-muted">Current: {selectedAttachment.file}</small>
              )}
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

export default ViewAssessmentAttachments;
