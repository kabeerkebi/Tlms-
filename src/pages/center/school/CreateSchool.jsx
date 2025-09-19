import React, { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";

function CreateSchool() {
  const [formData, setFormData] = useState({
    name: "",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("School Created:", formData);
    // 🚀 Send data to backend API here
    alert("School created successfully!");
    setFormData({ name: "", notes: "" });
  };

  return (
    <Card className="m-4 shadow">
      <Card.Header>
        <h5 className="mb-0">Create School</h5>
      </Card.Header>
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>School Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              placeholder="Enter school name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Notes</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="notes"
              placeholder="Enter notes"
              value={formData.notes}
              onChange={handleChange}
            />
          </Form.Group>

          <div className="text-end">
            <Button type="submit" variant="primary">
              Submit
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default CreateSchool;
