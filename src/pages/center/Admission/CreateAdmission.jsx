import React, { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";

function CreateAdmission() {
  const [formData, setFormData] = useState({
    studentName: "",
    username: "",
    email: "",
    password: "",
    photo: null,
    batch: "",
    timeSlot: "",
  });

  const batches = [
    { id: 1, name: "Batch A", timeSlots: ["10:00 AM - 12:00 PM", "2:00 PM - 4:00 PM"] },
    { id: 2, name: "Batch B", timeSlots: ["11:00 AM - 1:00 PM", "3:00 PM - 5:00 PM"] },
  ];

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "photo") {
      setFormData({ ...formData, photo: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Admission Data:", formData);
  };

  const selectedBatch = batches.find((b) => b.name === formData.batch);

  return (
    <Card className="m-4 shadow">
      <Card.Header>
        <h5 className="mb-0">Create Admission</h5>
      </Card.Header>

      <Card.Body>
        <Form onSubmit={handleSubmit}>
          {/* Student Name */}
          <Form.Group className="mb-3">
            <Form.Label>Student Name</Form.Label>
            <Form.Control
              type="text"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              placeholder="Enter student name"
              required
            />
          </Form.Group>

          {/* Username */}
          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <Form.Control
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter username"
              required
            />
          </Form.Group>

          {/* Email */}
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              required
            />
          </Form.Group>

          {/* Password */}
          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
            />
          </Form.Group>

          {/* Photo */}
          <Form.Group className="mb-3">
            <Form.Label>Photo</Form.Label>
            <Form.Control
              type="file"
              name="photo"
              onChange={handleChange}
            />
          </Form.Group>

          {/* Batch Select */}
          <Form.Group className="mb-3">
            <Form.Label>Batch</Form.Label>
            <Form.Select
              name="batch"
              value={formData.batch}
              onChange={handleChange}
              required
            >
              <option value="">Select batch</option>
              {batches.map((batch) => (
                <option key={batch.id} value={batch.name}>
                  {batch.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          {/* Time Slot Select - show only if batch selected */}
          {selectedBatch && (
            <Form.Group className="mb-3">
              <Form.Label>Time Slot</Form.Label>
              <Form.Select
                name="timeSlot"
                value={formData.timeSlot}
                onChange={handleChange}
                required
              >
                <option value="">Select time slot</option>
                {selectedBatch.timeSlots.map((slot, idx) => (
                  <option key={idx} value={slot}>
                    {slot}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          )}

          {/* Submit Button */}
          <Button variant="primary" type="submit">
            Submit
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default CreateAdmission;
