import React from "react";
import { Card, Table } from "react-bootstrap";

function ViewPayment() {
  // Sample payment data
  const payments = [
    {
      id: 1,
      account: "Bank Account",
      paidAmount: "15000",
      date: "2025-09-01",
      paymentType: "Salary",
      notes: "Monthly salary payment",
    },
    {
      id: 2,
      account: "Cash",
      paidAmount: "5000",
      date: "2025-09-05",
      paymentType: "Advance",
      notes: "Advance payment before festival",
    },
    {
      id: 3,
      account: "UPI",
      paidAmount: "2000",
      date: "2025-09-10",
      paymentType: "Bonus",
      notes: "Performance bonus",
    },
  ];

  return (
    <Card className="m-4 shadow">
      <Card.Header>
        <h5 className="mb-0">Teacher Payments</h5>
      </Card.Header>

      <Card.Body>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Account</th>
              <th>Paid Amount</th>
              <th>Date</th>
              <th>Payment Type</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((pay) => (
              <tr key={pay.id}>
                <td>{pay.account}</td>
                <td>₹{pay.paidAmount}</td>
                <td>{pay.date}</td>
                <td>{pay.paymentType}</td>
                <td>{pay.notes}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>

      <Card.Footer className="text-muted">
        Total Payments: {payments.length}
      </Card.Footer>
    </Card>
  );
}

export default ViewPayment;
