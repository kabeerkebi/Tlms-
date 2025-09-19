import React, { useState } from "react";
import {
  Card,
  Table,
  Button,
  Dropdown,
  ButtonGroup,
  Form,
  Modal,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function TeacherDetails() {
  const navigate = useNavigate();

  // Sample teacher data
  const [teachers, setTeachers] = useState([
    {
      id: 1,
      name: "John Doe",
      gender: "Male",
      dob: "1990-01-15",
      email: "john@example.com",
      phone: "9876543210",
      address: "123 Main St, City",
      joiningDate: "2022-05-01",
      salary: "40000",
      username: "johndoe",
      emergencyContact: "9123456789",
      salaryStartDate: "2022-05-01",
      initialAmount: "10000",
      dueAmount: "5000",
      attachFile1: "resume.pdf",
      attachFile2: "certificate.pdf",
      center: "Center 1",
      status: true,
    },
  ]);

  // State for modal
  const [showModal, setShowModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  // Toggle teacher status
  const toggleStatus = (id) => {
    setTeachers((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: !t.status } : t))
    );
  };

  // Handle edit click
  const handleEdit = (teacher) => {
    setSelectedTeacher(teacher);
    setShowModal(true);
  };

  // Handle form changes in modal
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSelectedTeacher((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save changes
  const handleSave = () => {
    setTeachers((prev) =>
      prev.map((t) =>
        t.id === selectedTeacher.id ? { ...selectedTeacher } : t
      )
    );
    setShowModal(false);
  };

  return (
    <Card className="m-4 shadow">
      {/* Header */}
      <Card.Header className="d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Teacher Details</h5>
        <Button variant="primary" onClick={() => navigate("/center/teacher/create")}>
          + Add Teacher
        </Button>
      </Card.Header>

      {/* Table */}
      <Card.Body>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Teacher Name</th>
              <th>Gender</th>
              <th>DOB</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Username</th>
              <th>Address</th>
              <th>Emergency Contact</th>
              <th>Initial Amount</th>
              <th>Attach File 1</th>
              <th>Attach File 2</th>
              <th>Status</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((teacher) => (
              <tr key={teacher.id}>
                <td>{teacher.name}</td>
                <td>{teacher.gender}</td>
                <td>{teacher.dob}</td>
                <td>{teacher.email}</td>
                <td>{teacher.phone}</td>
                <td>{teacher.username}</td>
                <td>{teacher.address}</td>
                <td>{teacher.emergencyContact}</td>
                <td>{teacher.initialAmount}</td>
                <td>
                  <a href={`/${teacher.attachFile1}`} target="_blank" rel="noreferrer">
                    {teacher.attachFile1}
                  </a>
                </td>
                <td>
                  <a href={`/${teacher.attachFile2}`} target="_blank" rel="noreferrer">
                    {teacher.attachFile2}
                  </a>
                </td>
                <td>
                  <Form.Check
                    type="switch"
                    checked={teacher.status}
                    onChange={() => toggleStatus(teacher.id)}
                    label={teacher.status ? "Active" : "Inactive"}
                  />
                </td>
                <td className="text-end">
                  <Dropdown as={ButtonGroup}>
                    <Button variant="secondary" size="sm">
                      Actions
                    </Button>
                    <Dropdown.Toggle split variant="secondary" id="dropdown-split-basic" />
                    <Dropdown.Menu>
                      <Dropdown.Item onClick={() => handleEdit(teacher)}>
                        Edit
                      </Dropdown.Item>
                      <Dropdown.Item>Delete</Dropdown.Item>
                      <Dropdown.Item onClick={() => navigate("/center/teacher/recurring/history")}>
                        Recurring History
                      </Dropdown.Item>
                      <Dropdown.Item onClick={() => navigate("/center/teacher/status/history")}>
                        Status History
                      </Dropdown.Item>
                      <Dropdown.Item onClick={() => navigate("/center/teacher/payment/add")}>
                        Add Payment
                      </Dropdown.Item>
                      <Dropdown.Item onClick={() => navigate("/center/teacher/payment/view")}>
                        View Payment
                      </Dropdown.Item>
                      <Dropdown.Item onClick={() => navigate("/center/teacher/adjustment/add")}>
                        Teacher Adjustment
                      </Dropdown.Item>
                      <Dropdown.Item onClick={() => navigate("/center/teacher/adjustment/view")}>
                        View Adjustment
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>

      <Card.Footer className="text-muted">
        Total Teachers: {teachers.length}
      </Card.Footer>

      {/* Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Teacher</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedTeacher && (
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Teacher Name</Form.Label>
                <Form.Control
                  name="name"
                  value={selectedTeacher.name}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Gender</Form.Label>
                <Form.Select
                  name="gender"
                  value={selectedTeacher.gender}
                  onChange={handleChange}
                >
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={selectedTeacher.email}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Date of Birth</Form.Label>
                <Form.Control
                  type="date"
                  name="dob"
                  value={selectedTeacher.dob}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control
                  name="phone"
                  value={selectedTeacher.phone}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Username</Form.Label>
                <Form.Control
                  name="username"
                  value={selectedTeacher.username}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Address</Form.Label>
                <Form.Control
                  name="address"
                  value={selectedTeacher.address}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Emergency Contact</Form.Label>
                <Form.Control
                  name="emergencyContact"
                  value={selectedTeacher.emergencyContact}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Initial Amount</Form.Label>
                <Form.Control
                  name="initialAmount"
                  value={selectedTeacher.initialAmount}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Attach File 1</Form.Label>
                <Form.Control type="file" name="attachFile1" />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Attach File 2</Form.Label>
                <Form.Control type="file" name="attachFile2" />
              </Form.Group>
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </Card>
  );
}

export default TeacherDetails;
