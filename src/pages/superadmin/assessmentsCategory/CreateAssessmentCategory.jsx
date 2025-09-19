import React, { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";

function CreateAssessmentCategory() {
  const [categoryName, setCategoryName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!categoryName.trim()) {
      alert("Please enter a category name");
      return;
    }
    console.log("New Category:", categoryName);
    setCategoryName(""); // reset field after submit
  };

  return (
    <Card className="m-4 shadow">
      {/* Card Header */}
      <Card.Header>
        <h5 className="mb-0">Create Assessment Category</h5>
      </Card.Header>

      {/* Card Body with Form */}
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="categoryName" className="mb-3">
            <Form.Label>Assessment Category Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter category name"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              required
            />
          </Form.Group>
        </Form>
      </Card.Body>

      {/* Card Footer */}
      <Card.Footer className="text-end">
        <Button type="submit" variant="primary" onClick={handleSubmit}>
          Submit
        </Button>
      </Card.Footer>
    </Card>
  );
}

export default CreateAssessmentCategory;
