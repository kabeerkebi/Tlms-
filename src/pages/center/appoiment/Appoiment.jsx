import React, { useState } from "react";
import { Card, Table, Button, Modal, Form, Row, Col } from "react-bootstrap";

const Appointment = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [formData, setFormData] = useState({});

  // Sample student data
  const [students, setStudents] = useState([
    {
      id: 1,
      studentName: "Arjun Kumar",
      place: "Kasaragod",
      school: "St. Mary’s School",
      standard: "10th",
      phone: "9876543210",
      whatsapp: "9876543210",
      date: "2025-09-20",
      time: "10:00 AM",
      centerName: "Center 1",
      reportFinished: false,
    },
    {
      id: 2,
      studentName: "Fatima Rahman",
      place: "Mangalore",
      school: "City High School",
      standard: "8th",
      phone: "9123456780",
      whatsapp: "9123456780",
      date: "2025-09-22",
      time: "11:30 AM",
      centerName: "Center 2",
      reportFinished: true,
    },
  ]);

  // Open popup
  const handleOpenReport = (student) => {
    setSelectedStudent(student);
    setFormData({
      studentName: student.studentName,
      school: student.school,
      phone: student.phone,
      date: student.date,
      time: student.time,
    });
    setShowModal(true);
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Save Report
  const handleSaveReport = () => {
    console.log("Saving Report for:", formData);
    setShowModal(false);
  };

  // Delete Student
  const handleDeleteStudent = () => {
    if (selectedStudent) {
      const updatedStudents = students.filter(
        (student) => student.id !== selectedStudent.id
      );
      setStudents(updatedStudents);
      console.log("Deleted Student:", selectedStudent);
      setShowModal(false);
    }
  };

  return (
    <>
      <Card className="m-4 shadow">
        {/* Card Header */}
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Student Appointments</h5>
          <Button variant="primary">+ Add Student</Button>
        </Card.Header>

        {/* Card Body with Table */}
        <Card.Body>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Place</th>
                <th>School</th>
                <th>Standard</th>
                <th>Phone Number</th>
                <th>Whatsapp Number</th>
                <th>Date</th>
                <th>Time</th>
                <th>Centre Name</th>
                <th>Start Report</th>
                <th>Invoice</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.studentName}</td>
                  <td>{student.place}</td>
                  <td>{student.school}</td>
                  <td>{student.standard}</td>
                  <td>{student.phone}</td>
                  <td>{student.whatsapp}</td>
                  <td>{student.date}</td>
                  <td>{student.time}</td>
                  <td>{student.centerName}</td>
                  <td>
                    {student.reportFinished ? (
                      <span className="text-primary">Report Finished</span>
                    ) : (
                      <Button
                        className="report-btn"
                        onClick={() => handleOpenReport(student)}
                      >
                        Start Assessment Report →
                      </Button>
                    )}
                  </td>
                  <td>
                    <Button variant="info" size="sm">
                      Invoice
                    </Button>
                  </td>
                  <td className="text-end">
                    <Button variant="warning" size="sm" className="me-2">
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
          Total Students: {students.length}
        </Card.Footer>
      </Card>

      {/* Popup Modal */}
      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        centered
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>Start Assessment Report</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedStudent && (
            <Form>
              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Phone Number</Form.Label>
                    <Form.Control
                      type="text"
                      name="phone"
                      value={formData.phone || ""}
                      readOnly
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Date of Birth</Form.Label>
                    <Form.Control
                      type="date"
                      name="dob"
                      value={formData.dob || ""}
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Mother Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="motherName"
                      placeholder="Enter Mother Name"
                      value={formData.motherName || ""}
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Father Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="fatherName"
                      placeholder="Enter Father Name"
                      value={formData.fatherName || ""}
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Mother Age</Form.Label>
                    <Form.Control
                      type="number"
                      name="motherAge"
                      placeholder="Enter Mother Age"
                      value={formData.motherAge || ""}
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Father Age</Form.Label>
                    <Form.Control
                      type="number"
                      name="fatherAge"
                      placeholder="Enter Father Age"
                      value={formData.fatherAge || ""}
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Mother Education</Form.Label>
                    <Form.Control
                      type="text"
                      name="motherEducation"
                      placeholder="Enter Mother Education"
                      value={formData.motherEducation || ""}
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Father Education</Form.Label>
                    <Form.Control
                      type="text"
                      name="fatherEducation"
                      placeholder="Enter Father Education"
                      value={formData.fatherEducation || ""}
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Mother Occupation</Form.Label>
                    <Form.Control
                      type="text"
                      name="motherOccupation"
                      placeholder="Enter Mother Occupation"
                      value={formData.motherOccupation || ""}
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Father Occupation</Form.Label>
                    <Form.Control
                      type="text"
                      name="fatherOccupation"
                      placeholder="Enter Father Occupation"
                      value={formData.fatherOccupation || ""}
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Languages</Form.Label>
                    <Form.Control
                      type="text"
                      name="languages"
                      placeholder="Enter Languages"
                      value={formData.languages || ""}
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Address</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  name="address"
                  placeholder="Enter Address"
                  value={formData.address || ""}
                  onChange={handleChange}
                />
              </Form.Group>
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="outline-danger" onClick={handleDeleteStudent}>
            Delete
          </Button>
          <Button variant="success" onClick={handleSaveReport}>
            Submit
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Appointment;
