import React, { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";

function AddPayment() {
  const [formData, setFormData] = useState({
    account: "",
    paidAmount: "",
    date: "",
    paymentType: "",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Payment Submitted:", formData);
    // 🔗 API call here
  };

  return (
    <Card className="m-4 shadow">
      <Card.Header>
        <h5 className="mb-0">Add Teacher Payment</h5>
      </Card.Header>

      <Card.Body>
        <Form onSubmit={handleSubmit}>
          {/* Account */}
          <Form.Group className="mb-3">
            <Form.Label>Account</Form.Label>
            <Form.Select
              name="account"
              value={formData.account}
              onChange={handleChange}
              required
            >
              <option value="">-- Select Account --</option>
              <option value="Bank Account">Bank Account</option>
              <option value="Cash">Cash</option>
              <option value="UPI">UPI</option>
            </Form.Select>
          </Form.Group>

          {/* Paid Amount */}
          <Form.Group className="mb-3">
            <Form.Label>Paid Amount</Form.Label>
            <Form.Control
              type="number"
              name="paidAmount"
              value={formData.paidAmount}
              onChange={handleChange}
              placeholder="Enter amount"
              required
            />
          </Form.Group>

          {/* Date */}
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

          {/* Payment Type */}
          <Form.Group className="mb-3">
            <Form.Label>Payment Type</Form.Label>
            <Form.Select
              name="paymentType"
              value={formData.paymentType}
              onChange={handleChange}
              required
            >
              <option value="">-- Select Payment Type --</option>
              <option value="Salary">Salary</option>
              <option value="Advance">Advance</option>
              <option value="Bonus">Bonus</option>
              <option value="Other">Other</option>
            </Form.Select>
          </Form.Group>

          {/* Notes */}
          <Form.Group className="mb-3">
            <Form.Label>Notes</Form.Label>
            <Form.Control
              as="textarea"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Enter notes (optional)"
              rows={3}
            />
          </Form.Group>

          {/* Submit */}
          <Button type="submit" variant="primary">
            Submit Payment
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default AddPayment;
