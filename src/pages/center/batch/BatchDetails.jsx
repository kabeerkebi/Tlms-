import React from "react";
import { Card, Table, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom"; // ✅ import navigate hook

function BatchDetails() {
  const navigate = useNavigate(); // ✅ initialize navigate

  // Sample data
  const batches = [
    {
      id: 1,
      batchName: "Batch A",
      centerName: "Center 1",
      scheduleDays: "Mon, Wed, Fri",
      room: "Room 101",
    },
    {
      id: 2,
      batchName: "Batch B",
      centerName: "Center 2",
      scheduleDays: "Tue, Thu, Sat",
      room: "Room 202",
    },
    {
      id: 3,
      batchName: "Batch C",
      centerName: "Center 1",
      scheduleDays: "Daily",
      room: "Room 303",
    },
  ];

  return (
    <Card className="m-4 shadow">
      {/* Card Header */}
      <Card.Header className="d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Batch Details</h5>
        <Button
          variant="primary"
          onClick={() => navigate("/center/batch/create")} // ✅ navigate on click
        >
          + Add Batch
        </Button>
      </Card.Header>

      {/* Card Body with Table */}
      <Card.Body>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Batch Name</th>
              <th>Center Name</th>
              <th>Schedule Days</th>
              <th>Room</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {batches.map((batch) => (
              <tr key={batch.id}>
                <td>{batch.batchName}</td>
                <td>{batch.centerName}</td>
                <td>{batch.scheduleDays}</td>
                <td>{batch.room}</td>
                <td className="text-end">
                  <Button
                    variant="warning"
                    size="sm"
                    className="me-2"
                    onClick={() => navigate(`/center/batch/edit`)} // ✅ navigate with id
                  >
                    Edit
                  </Button>
                  <Button variant="danger" size="sm">
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>

      {/* Card Footer */}
      <Card.Footer className="text-muted">
        Total Batches: {batches.length}
      </Card.Footer>
    </Card>
  );
}

export default BatchDetails;
