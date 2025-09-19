import React, { useState } from "react";
import { Card, Form, Button, Row, Col } from "react-bootstrap";

function EditAdmission() {
    const [formData, setFormData] = useState({
        photo: null,
        studentName: "",
        gender: "",
        dob: "",
        school: "",
        language: "",
        motherName: "",
        motherAge: "",
        motherEducation: "",
        fatherName: "",
        fatherAge: "",
        fatherEducation: "",
        fatherOccupation: "",
        address: "",
        email: "",
        username: "",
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
            setFormData({ ...formData, [name]: value, ...(name === "batch" && { timeSlot: "" }) });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Edited Admission Data:", formData);
    };

    const selectedBatch = batches.find((b) => b.name === formData.batch);

    return (
        <Card className="m-4 shadow">
            <Card.Header>
                <h5 className="mb-0">Edit Admission</h5>
            </Card.Header>

            <Card.Body>
                <Form onSubmit={handleSubmit}>
                    {/* Photo */}
                    <Form.Group className="mb-3">
                        <Form.Label>Photo</Form.Label>
                        <Form.Control type="file" name="photo" onChange={handleChange} />
                    </Form.Group>

                    <Row>
                        <Col md={6}>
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
                        </Col>

                        <Col md={6}>
                            {/* Gender */}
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

                    {/* Date of Birth */}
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

                    {/* School */}
                    <Form.Group className="mb-3">
                        <Form.Label>School</Form.Label>
                        <Form.Control
                            type="text"
                            name="school"
                            value={formData.school}
                            onChange={handleChange}
                            placeholder="Enter school name"
                        />
                    </Form.Group>

                    {/* Language */}
                    <Form.Group className="mb-3">
                        <Form.Label>Language</Form.Label>
                        <Form.Control
                            type="text"
                            name="language"
                            value={formData.language}
                            onChange={handleChange}
                            placeholder="Enter language"
                        />
                    </Form.Group>

                    <Row>
                        <Col md={4}>
                            {/* Mother Name */}
                            <Form.Group className="mb-3">
                                <Form.Label>Mother Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="motherName"
                                    value={formData.motherName}
                                    onChange={handleChange}
                                    placeholder="Enter mother name"
                                />
                            </Form.Group>
                        </Col>
                        <Col md={4}>
                            {/* Mother Age */}
                            <Form.Group className="mb-3">
                                <Form.Label>Mother Age</Form.Label>
                                <Form.Control
                                    type="number"
                                    name="motherAge"
                                    value={formData.motherAge}
                                    onChange={handleChange}
                                    placeholder="Enter age"
                                />
                            </Form.Group>
                        </Col>
                        <Col md={4}>
                            {/* Mother Education */}
                            <Form.Group className="mb-3">
                                <Form.Label>Mother Education</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="motherEducation"
                                    value={formData.motherEducation}
                                    onChange={handleChange}
                                    placeholder="Enter education"
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col md={3}>
                            {/* Father Name */}
                            <Form.Group className="mb-3">
                                <Form.Label>Father Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="fatherName"
                                    value={formData.fatherName}
                                    onChange={handleChange}
                                    placeholder="Enter father name"
                                />
                            </Form.Group>
                        </Col>
                        <Col md={3}>
                            {/* Father Age */}
                            <Form.Group className="mb-3">
                                <Form.Label>Father Age</Form.Label>
                                <Form.Control
                                    type="number"
                                    name="fatherAge"
                                    value={formData.fatherAge}
                                    onChange={handleChange}
                                    placeholder="Enter age"
                                />
                            </Form.Group>
                        </Col>
                        <Col md={3}>
                            {/* Father Education */}
                            <Form.Group className="mb-3">
                                <Form.Label>Father Education</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="fatherEducation"
                                    value={formData.fatherEducation}
                                    onChange={handleChange}
                                    placeholder="Enter education"
                                />
                            </Form.Group>
                        </Col>
                        <Col md={3}>
                            {/* Father Occupation */}
                            <Form.Group className="mb-3">
                                <Form.Label>Father Occupation</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="fatherOccupation"
                                    value={formData.fatherOccupation}
                                    onChange={handleChange}
                                    placeholder="Enter occupation"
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
                        />
                    </Form.Group>

                    <Row>
                        <Col md={6}>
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
                        </Col>
                        <Col md={6}>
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
                        </Col>
                    </Row>

                    {/* Batch */}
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

                    {/* Time Slot always visible */}
                    <Form.Group className="mb-3">
                        <Form.Label>Time Slot</Form.Label>
                        <Form.Select
                            name="timeSlot"
                            value={formData.timeSlot}
                            onChange={handleChange}
                            required
                            disabled={!selectedBatch} // disabled if no batch selected
                        >
                            <option value="">
                                {selectedBatch ? "Select time slot" : "Select batch first"}
                            </option>
                            {selectedBatch &&
                                selectedBatch.timeSlots.map((slot, idx) => (
                                    <option key={idx} value={slot}>
                                        {slot}
                                    </option>
                                ))}
                        </Form.Select>
                    </Form.Group>

                    {/* Submit */}
                    <Button type="submit" variant="primary">
                        Update Admission
                    </Button>
                </Form>
            </Card.Body>
        </Card>
    );
}

export default EditAdmission;
