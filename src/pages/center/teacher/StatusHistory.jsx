import React from "react";
import { Card, Table } from "react-bootstrap";

function StatusHistory() {
  // Sample status history data
  const statusData = [
    { id: 1, date: "2025-01-10", amount: "Active" },
    { id: 2, date: "2025-02-05", amount: "Inactive" },
    { id: 3, date: "2025-03-12", amount: "Active" },
  ];

  return (
    <Card className="m-4 shadow">
      <Card.Header>
        <h5 className="mb-0">Status History</h5>
      </Card.Header>

      <Card.Body>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {statusData.map((item) => (
              <tr key={item.id}>
                <td>{item.date}</td>
                <td>{item.amount}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>

      <Card.Footer className="text-muted">
        Total Records: {statusData.length}
      </Card.Footer>
    </Card>
  );
}

export default StatusHistory;
