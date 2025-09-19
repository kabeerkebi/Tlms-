import React, { useState } from "react";

const EditAssessment = () => {
  const [formData, setFormData] = useState({
    studentId: "Abdul Haadi",
    assessmentDate: "2025-03-15",
    englishPercentage: 5,
    malayalamPercentage: 1,
    mathPercentage: 50,
    remark: "",
    status: "In Progress",
  });

  const [showCategoryBtns, setShowCategoryBtns] = useState(false);
  const [activeTable, setActiveTable] = useState(null); // null | "btn1" | "btn2"
  const [showAttachments, setShowAttachments] = useState(false);

  // For attachments dynamic form
  const [attachments, setAttachments] = useState([
    { id: Date.now(), file: null, details: "" },
  ]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData, attachments);
  };

  // Handle file upload + details for attachments
  const handleAttachmentChange = (id, field, value) => {
    setAttachments((prev) =>
      prev.map((att) => (att.id === id ? { ...att, [field]: value } : att))
    );
  };

  const handleAddAttachment = () => {
    setAttachments((prev) => [
      ...prev,
      { id: Date.now(), file: null, details: "" },
    ]);
  };

  const handleRemoveAttachment = (id) => {
    setAttachments((prev) => prev.filter((att) => att.id !== id));
  };

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "30px auto",
        padding: "25px",
        border: "1px solid #eee",
        borderRadius: "10px",
      }}
    >
      <h3 style={{ marginBottom: "25px", color: "#2f2f72" }}>
        UPDATE ASSESSMENT REPORT
      </h3>

      <form onSubmit={handleSubmit}>
        {/* --- Inputs Section --- */}
        <div style={{ marginBottom: "15px" }}>
          <label>Student ID *</label>
          <input
            type="text"
            name="studentId"
            value={formData.studentId}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Assessment Date *</label>
          <input
            type="date"
            name="assessmentDate"
            value={formData.assessmentDate}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>English Percentage</label>
          <input
            type="number"
            name="englishPercentage"
            value={formData.englishPercentage}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Malayalam Percentage</label>
          <input
            type="number"
            name="malayalamPercentage"
            value={formData.malayalamPercentage}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Math Percentage</label>
          <input
            type="number"
            name="mathPercentage"
            value={formData.mathPercentage}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Remark</label>
          <textarea
            name="remark"
            value={formData.remark}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter remark"
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Status *</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="form-control"
          >
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

        {/* --- Buttons Section --- */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <button
            type="button"
            className="btn btn-success"
            onClick={() => {
              setShowCategoryBtns(!showCategoryBtns);
              setShowAttachments(false); // hide attachments when category is open
            }}
          >
            Select Category Items
          </button>
          <button
            type="button"
            className="btn btn-success"
            onClick={() => {
              setShowAttachments(!showAttachments);
              setShowCategoryBtns(false); // hide category when attachments is open
              setActiveTable(null);
            }}
          >
            View Attachments
          </button>
        </div>

        {/* --- Conditionally Show Btn1 & Btn2 --- */}
        {showCategoryBtns && !showAttachments && (
          <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
            <button
              type="button"
              className="btn btn-info"
              onClick={() => setActiveTable("btn1")}
            >
Show English Iteam             </button>
            <button
              type="button"
              className="btn btn-warning"
              onClick={() => setActiveTable("btn2")}
            >
            Show Malayalm Iteam
            </button>
          </div>
        )}

        {/* --- Table for Btn1 --- */}
        {showCategoryBtns && !showAttachments && activeTable === "btn1" && (
          <div style={{ marginBottom: "20px" }}>
            <h5>Table for Btn 1</h5>
            <p>This is a paragraph for Btn 1 with checkbox options.</p>
            <table
              className="table table-bordered"
              style={{ fontWeight: "600" }}
            >
              <thead className="table-dark">
                <tr>
                  <th>Select</th>
                  <th>Category</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <input type="checkbox" />
                  </td>
                  <td>English</td>
                </tr>
                <tr>
                  <td>
                    <input type="checkbox" />
                  </td>
                  <td>Math</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* --- Table for Btn2 --- */}
        {showCategoryBtns && !showAttachments && activeTable === "btn2" && (
          <div style={{ marginBottom: "20px" }}>
            <h5>Table for Btn 2</h5>
            <p>This is a paragraph for Btn 2 with checkbox options.</p>
            <table
              className="table table-bordered"
              style={{ fontWeight: "600" }}
            >
              <thead className="table-dark">
                <tr>
                  <th>Select</th>
                  <th>Subject</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <input type="checkbox" />
                  </td>
                  <td>Science</td>
                </tr>
                <tr>
                  <td>
                    <input type="checkbox" />
                  </td>
                  <td>History</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* --- Attachments Section --- */}
        {showAttachments && !showCategoryBtns && (
          <div style={{ marginBottom: "20px" }}>
            <h5>Attachments</h5>

            {/* Search Bar */}
            <div style={{ marginBottom: "15px" }}>
              <input
                type="text"
                placeholder="Search..."
                className="form-control"
              />
              <small style={{ color: "gray" }}>
                Search results will show here.
              </small>
            </div>

            {/* Dynamic Attachment Items */}
            {attachments.map((att) => (
              <div
                key={att.id}
                style={{
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  padding: "15px",
                  marginBottom: "15px",
                }}
              >
                <div style={{ marginBottom: "10px" }}>
                  <label>Upload Photo</label>
                  <input
                    type="file"
                    className="form-control"
                    onChange={(e) =>
                      handleAttachmentChange(att.id, "file", e.target.files[0])
                    }
                  />
                </div>
                <div style={{ marginBottom: "10px" }}>
                  <label>Details</label>
                  <textarea
                    className="form-control"
                    value={att.details}
                    onChange={(e) =>
                      handleAttachmentChange(att.id, "details", e.target.value)
                    }
                    placeholder="Enter details"
                  />
                </div>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => handleRemoveAttachment(att.id)}
                >
                  Remove
                </button>
              </div>
            ))}

            {/* Add More Button */}
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleAddAttachment}
            >
              Add More
            </button>
          </div>
        )}

        {/* --- Submit Button --- */}
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
};

export default EditAssessment;
