import React, { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";

function TeacherAdjustment() {
  const [formData, setFormData] = useState({
    date: "",
    amount: "",
    amountType: "",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Teacher Adjustment Data:", formData);
  };

  return (
    <Card className="m-4 shadow">
      <Card.Header>
        <h5 className="mb-0">Teacher Adjustment</h5>
      </Card.Header>
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Date</Form.Label>
            <Form.Control
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Amount</Form.Label>
            <Form.Control
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Enter amount"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Amount Type</Form.Label>
            <Form.Select
              name="amountType"
              value={formData.amountType}
              onChange={handleChange}
              required
            >
              <option value="">Select type</option>
              <option value="credit">Credit</option>
              <option value="debit">Debit</option>
              <option value="advance">Advance</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Notes</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Enter notes"
            />
          </Form.Group>

          <Button variant="primary" type="submit">
            Submit
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default TeacherAdjustment;
