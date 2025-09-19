import React, { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";

function CreateAdmin() {
  const [adminName, setAdminName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [center, setCenter] = useState("");

  // Sample centers for select dropdown
  const centers = [
    { id: 1, name: "Math Center" },
    { id: 2, name: "Science Hub" },
    { id: 3, name: "English Academy" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      adminName,
      email,
      password,
      phone,
      center,
    };

    console.log("Submitting Admin:", formData);

    // Reset form
    setAdminName("");
    setEmail("");
    setPassword("");
    setPhone("");
    setCenter("");

    alert("Admin created successfully!");
  };

  return (
    <Card className="m-4 shadow">
      <Card.Header>
        <h5 className="mb-0">Create Admin</h5>
      </Card.Header>
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Admin Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter admin name"
              value={adminName}
              onChange={(e) => setAdminName(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Phone Number</Form.Label>
            <Form.Control
              type="tel"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Choose Center</Form.Label>
            <Form.Select
              value={center}
              onChange={(e) => setCenter(e.target.value)}
              required
            >
              <option value="">Select center</option>
              {centers.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Button variant="primary" type="submit">
            Create Admin
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default CreateAdmin;
