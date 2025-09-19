import React, { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";

function CreateCenter() {
  const [centerName, setCenterName] = useState("");
  const [location, setLocation] = useState("");
  const [personName, setPersonName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [file1, setFile1] = useState(null);
  const [file2, setFile2] = useState(null);
  const [file3, setFile3] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Form data
    const formData = {
      centerName,
      location,
      personName,
      email,
      phone,
      files: [file1, file2, file3],
    };

    console.log("Submitting Center:", formData);

    // Reset form
    setCenterName("");
    setLocation("");
    setPersonName("");
    setEmail("");
    setPhone("");
    setFile1(null);
    setFile2(null);
    setFile3(null);

    alert("Center submitted successfully!");
  };

  return (
    <Card className="m-4 shadow">
      <Card.Header>
        <h5 className="mb-0">Create Center</h5>
      </Card.Header>
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Center Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter center name"
              value={centerName}
              onChange={(e) => setCenterName(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Location</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Person Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter contact person name"
              value={personName}
              onChange={(e) => setPersonName(e.target.value)}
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
            <Form.Label>Attach File 1</Form.Label>
            <Form.Control type="file" onChange={(e) => setFile1(e.target.files[0])} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Attach File 2</Form.Label>
            <Form.Control type="file" onChange={(e) => setFile2(e.target.files[0])} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Attach File 3</Form.Label>
            <Form.Control type="file" onChange={(e) => setFile3(e.target.files[0])} />
          </Form.Group>

          <Button variant="primary" type="submit">
            Submit
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default CreateCenter;
