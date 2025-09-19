import React from "react";
import { Card, Table } from "react-bootstrap";

function ViewTeacherAdjustment() {
  const adjustments = [
    {
      date: "2025-09-01",
      amount: 5000,
      amountType: "Credit",
      notes: "Monthly bonus",
    },
    {
      date: "2025-09-10",
      amount: 2000,
      amountType: "Debit",
      notes: "Leave deduction",
    },
    {
      date: "2025-09-15",
      amount: 3000,
      amountType: "Advance",
      notes: "Advance salary",
    },
  ];

  return (
    <Card className="m-4 shadow">
      <Card.Header>
        <h5 className="mb-0">Teacher Adjustment History</h5>
      </Card.Header>

      <Card.Body>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Date</th>
              <th>Amount</th>
              <th>Amount Type</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {adjustments.map((adj, index) => (
              <tr key={index}>
                <td>{adj.date}</td>
                <td>{adj.amount}</td>
                <td>{adj.amountType}</td>
                <td>{adj.notes}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>

      <Card.Footer className="text-muted">
        Total Adjustments: {adjustments.length}
      </Card.Footer>
    </Card>
  );
}

export default ViewTeacherAdjustment;
