import React, { useState } from "react";
import { Card, Form, Button, Row, Col } from "react-bootstrap";

function CreateTeacher() {
  const [formData, setFormData] = useState({
    teacherName: "",
    email: "",
    password: "",
    dob: "",
    joiningDate: "",
    salary: "",
    address: "",
    username: "",
    phone: "",
    emergencyContact: "",
    gender: "",
    salaryStartDate: "",
    initialDueAmount: "",
    attachFile1: null,
    attachFile2: null,
  });

  // Handle text/date/number inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle file inputs
  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData((prev) => ({ ...prev, [name]: files[0] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Teacher Form Data:", formData);
    // 🔗 API call goes here
  };

  return (
    <Card className="m-4 shadow">
      <Card.Header>
        <h5 className="mb-0">Create Teacher</h5>
      </Card.Header>

      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Row>
            {/* Teacher Name */}
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Teacher Name</Form.Label>
                <Form.Control
                  type="text"
                  name="teacherName"
                  value={formData.teacherName}
                  onChange={handleChange}
                  placeholder="Enter teacher name"
                  required
                />
              </Form.Group>
            </Col>

            {/* Email */}
            <Col md={6}>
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
            </Col>
          </Row>

          <Row>
            {/* Password */}
            <Col md={6}>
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
            </Col>

            {/* Gender */}
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Gender</Form.Label>
                <Form.Select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <Row>
            {/* Date of Birth */}
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Date of Birth</Form.Label>
                <Form.Control
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            {/* Joining Date */}
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Joining Date</Form.Label>
                <Form.Control
                  type="date"
                  name="joiningDate"
                  value={formData.joiningDate}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            {/* Salary */}
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Salary</Form.Label>
                <Form.Control
                  type="number"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  placeholder="Enter salary"
                  required
                />
              </Form.Group>
            </Col>

            {/* Salary Starting Date */}
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Salary Starting Date</Form.Label>
                <Form.Control
                  type="date"
                  name="salaryStartDate"
                  value={formData.salaryStartDate}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            {/* Initial Due Amount */}
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Initial Due Amount</Form.Label>
                <Form.Control
                  type="number"
                  name="initialDueAmount"
                  value={formData.initialDueAmount}
                  onChange={handleChange}
                  placeholder="Enter due amount"
                  required
                />
              </Form.Group>
            </Col>

            {/* Username */}
            <Col md={6}>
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
            </Col>
          </Row>

          <Row>
            {/* Phone */}
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  required
                />
              </Form.Group>
            </Col>

            {/* Emergency Contact */}
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Emergency Contact</Form.Label>
                <Form.Control
                  type="text"
                  name="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={handleChange}
                  placeholder="Enter emergency contact"
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          {/* Address */}
          <Form.Group className="mb-3">
            <Form.Label>Address</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter address"
              required
            />
          </Form.Group>

          <Row>
            {/* Attach File 1 */}
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Attach File 1</Form.Label>
                <Form.Control
                  type="file"
                  name="attachFile1"
                  onChange={handleFileChange}
                  required
                />
              </Form.Group>
            </Col>

            {/* Attach File 2 */}
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Attach File 2</Form.Label>
                <Form.Control
                  type="file"
                  name="attachFile2"
                  onChange={handleFileChange}
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          {/* Submit */}
          <Button variant="primary" type="submit">
            Submit
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default CreateTeacher;
