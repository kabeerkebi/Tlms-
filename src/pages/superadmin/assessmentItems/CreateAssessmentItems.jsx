import React, { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";

function CreateAssessmentItem() {
  // Sample categories (you can fetch from API instead)
  const categories = ["Math Assessment", "Science Assessment", "English Assessment"];

  const [formData, setFormData] = useState({
    category: "",
    englishDesc: "",
    malayalamDesc: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.category || !formData.englishDesc || !formData.malayalamDesc) {
      alert("Please fill in all fields");
      return;
    }
    console.log("New Item:", formData);
    // Reset form
    setFormData({ category: "", englishDesc: "", malayalamDesc: "" });
  };

  return (
    <Card className="m-4 shadow">
      {/* Card Header */}
      <Card.Header>
        <h5 className="mb-0">Create Assessment Item</h5>
      </Card.Header>

      {/* Card Body */}
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          {/* Category Select */}
          <Form.Group controlId="category" className="mb-3">
            <Form.Label>Assessment Category</Form.Label>
            <Form.Select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">-- Select Category --</option>
              {categories.map((cat, idx) => (
                <option key={idx} value={cat}>
                  {cat}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          {/* English Description */}
          <Form.Group controlId="englishDesc" className="mb-3">
            <Form.Label>English Description</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter English description"
              name="englishDesc"
              value={formData.englishDesc}
              onChange={handleChange}
              required
            />
          </Form.Group>

          {/* Malayalam Description */}
          <Form.Group controlId="malayalamDesc" className="mb-3">
            <Form.Label>Malayalam Description</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter Malayalam description"
              name="malayalamDesc"
              value={formData.malayalamDesc}
              onChange={handleChange}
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

export default CreateAssessmentItem;
