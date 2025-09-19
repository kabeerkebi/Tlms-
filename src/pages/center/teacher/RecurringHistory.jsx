import React from "react";
import { Card, Table } from "react-bootstrap";

function RecurringHistory() {
  // Sample recurring data
  const recurringData = [
    { id: 1, date: "2025-01-15", amount: "5000" },
    { id: 2, date: "2025-02-15", amount: "5000" },
    { id: 3, date: "2025-03-15", amount: "5000" },
  ];

  return (
    <Card className="m-4 shadow">
      <Card.Header>
        <h5 className="mb-0">Recurring History</h5>
      </Card.Header>

      <Card.Body>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Recurring Date</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {recurringData.map((item) => (
              <tr key={item.id}>
                <td>{item.date}</td>
                <td>{item.amount}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>

      <Card.Footer className="text-muted">
        Total Records: {recurringData.length}
      </Card.Footer>
    </Card>
  );
}

export default RecurringHistory;
