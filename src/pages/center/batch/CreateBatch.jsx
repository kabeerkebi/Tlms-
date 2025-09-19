import React, { useState } from "react";
import { Card, Form, Button, ToggleButton, ButtonGroup } from "react-bootstrap";

function CreateBatch() {
  const [formData, setFormData] = useState({
    batchName: "",
    scheduleDays: [],
    room: "",
  });

  const daysOfWeek = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  // Toggle button for days
  const handleDayToggle = (day) => {
    setFormData((prev) => {
      const alreadySelected = prev.scheduleDays.includes(day);
      return {
        ...prev,
        scheduleDays: alreadySelected
          ? prev.scheduleDays.filter((d) => d !== day) // remove if already selected
          : [...prev.scheduleDays, day], // add if not selected
      };
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    // 🔗 Call API here
  };

  return (
    <Card className="m-4 shadow">
      <Card.Header>
        <h5 className="mb-0">Create Batch</h5>
      </Card.Header>

      <Card.Body>
        <Form onSubmit={handleSubmit}>
          {/* Batch Name */}
          <Form.Group className="mb-3">
            <Form.Label>Batch Name</Form.Label>
            <Form.Control
              type="text"
              name="batchName"
              value={formData.batchName}
              onChange={handleChange}
              placeholder="Enter batch name"
              required
            />
          </Form.Group>

          {/* Schedule Days */}
          <Form.Group className="mb-3">
            <Form.Label>Schedule Days</Form.Label>
            <br />
            <ButtonGroup>
              {daysOfWeek.map((day, idx) => (
                <ToggleButton
                  key={idx}
                  id={`day-${idx}`}
                  type="checkbox"
                  variant={
                    formData.scheduleDays.includes(day)
                      ? "success"
                      : "outline-success"
                  }
                  checked={formData.scheduleDays.includes(day)}
                  onChange={() => handleDayToggle(day)}
                >
                  {day}
                </ToggleButton>
              ))}
            </ButtonGroup>
          </Form.Group>

          {/* Room */}
          <Form.Group className="mb-3">
            <Form.Label>Room</Form.Label>
            <Form.Control
              type="text"
              name="room"
              value={formData.room}
              onChange={handleChange}
              placeholder="Enter room number/name"
              required
            />
          </Form.Group>

          {/* Submit */}
          <Button variant="primary" type="submit">
            Submit
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default CreateBatch;
