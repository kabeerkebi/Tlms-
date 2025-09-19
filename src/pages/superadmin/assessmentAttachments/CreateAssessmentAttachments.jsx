import React, { useState } from "react";
import { Card, Button, Form, InputGroup } from "react-bootstrap";

function CreateAssessmentAttachment() {
  const [labels, setLabels] = useState([]);
  const [currentLabel, setCurrentLabel] = useState("");
  const [file, setFile] = useState(null);

  // Add label to list
  const handleAddLabel = () => {
    if (currentLabel.trim() !== "") {
      setLabels([...labels, currentLabel.trim()]);
      setCurrentLabel("");
    }
  };

  // Remove label
  const handleRemoveLabel = (index) => {
    const newLabels = labels.filter((_, i) => i !== index);
    setLabels(newLabels);
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Labels:", labels);
    console.log("File:", file);
    // here you can send data to API
    alert("Attachment submitted!");
  };

  return (
    <Card className="m-4 shadow">
      <Card.Header>
        <h5 className="mb-0">Create Assessment Attachment</h5>
      </Card.Header>
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          {/* Add Label Section */}
          <Form.Group className="mb-3">
            <Form.Label>Label Names</Form.Label>
            <InputGroup>
              <Form.Control
                type="text"
                placeholder="Enter label name"
                value={currentLabel}
                onChange={(e) => setCurrentLabel(e.target.value)}
              />
              <Button variant="secondary" onClick={handleAddLabel}>
                Add
              </Button>
            </InputGroup>
            {/* Show added labels */}
            <div className="mt-2">
              {labels.map((label, index) => (
                <span
                  key={index}
                  className="badge bg-primary me-2 d-inline-flex align-items-center"
                >
                  {label}
                  <Button
                    variant="light"
                    size="sm"
                    className="ms-2 p-0 px-1"
                    onClick={() => handleRemoveLabel(index)}
                  >
                    ✕
                  </Button>
                </span>
              ))}
            </div>
          </Form.Group>

          {/* File Upload */}
          <Form.Group className="mb-3">
            <Form.Label>Attach File</Form.Label>
            <Form.Control
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </Form.Group>

          {/* Submit */}
          <Button type="submit" variant="primary">
            Submit
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default CreateAssessmentAttachment;
