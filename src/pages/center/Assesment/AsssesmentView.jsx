import React from "react";
import Swal from "sweetalert2";

function AssessmentView() {
  const data = [
    {
      id: 1,
      student: "Sultana",
      date: "2025-02-18",
      admin: "AKSHAYA",
      english: 0,
      malayalam: 0,
      math: 0,
      reportEng: "English reading issues",
      reportMal: "Malayalam reading issues",
      overall: 0,
      remark: "",
      attachment: "No attachments available",
      status: "Failed",
      admission: "Admission Confirmed",
      invoice: "Invoice",
    },
    {
      id: 2,
      student: "Abdurahman Fawaz",
      date: "2025-02-15",
      admin: "AKSHAYA",
      english: 5,
      malayalam: 5,
      math: 5,
      reportEng:
        "Significant difficulty recognizing, reading, and writing letters and words.\n" +
        "Misreads or skips entire sentences, affecting comprehension.\n" +
        "Cannot follow logical sequencing in reading or writing.\n" +
        "Persistent spelling errors and letter omissions.\n" +
        "Writing is disorganized with no logical flow.",
      reportMal:
        "Difficulty recognizing and identifying Malayalam letters.\n" +
        "Inability to blend Malayalam letters to form words.\n" +
        "Extremely slow reading speed in Malayalam.",
      overall: 5,
      remark: "",
      attachment: "File: image.jpg",
      status: "In Progress",
      admission: "Admission Confirmed",
      invoice: "Invoice",
    },
     {
      id: 3,
      student: "Abdurahman Fawaz",
      date: "2025-02-15",
      admin: "AKSHAYA",
      english: 5,
      malayalam: 5,
      math: 5,
      reportEng:
        "Significant difficulty recognizing, reading, and writing letters and words.\n" +
        "Misreads or skips entire sentences, affecting comprehension.\n" +
        "Cannot follow logical sequencing in reading or writing.\n" +
        "Persistent spelling errors and letter omissions.\n" +
        "Writing is disorganized with no logical flow.",
      reportMal:
        "Difficulty recognizing and identifying Malayalam letters.\n" +
        "Inability to blend Malayalam letters to form words.\n" +
        "Extremely slow reading speed in Malayalam.",
      overall: 5,
      remark: "",
      attachment: "File: image.jpg",
      status: "In Progress",
      admission: "Admission Confirmed",
      invoice: "Invoice",
    },
  ];

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This record will be deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire("Deleted!", "Record has been deleted.", "success");
        console.log("Deleted row id:", id);
      }
    });
  };

  // Status badge color helper
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "Failed":
        return "bg-danger";
      case "In Progress":
        return "bg-warning text-dark";
      case "Passed":
        return "bg-success";
      default:
        return "bg-secondary";
    }
  };

  // Convert multi-line string to bullet list
  const renderReportList = (text) => {
    if (!text) return "-";
    const lines = text.split("\n").filter((line) => line.trim() !== "");
    return (
      <ul style={{ paddingLeft: "1.25rem", margin: 0, lineHeight: "1.6", fontWeight: 500, color: "#000000ff" }}>
        {lines.map((line, index) => (
          <li key={index}>{line.trim()}</li>
        ))}
      </ul>
    );
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Assessment Reports</h2>

      <div className="table-responsive">
        <table className="table table-bordered table-striped align-middle">
          <thead className="table-dark text-nowrap">
            <tr>
              <th>Student</th>
              <th>Date</th>
              <th>Admin</th>
              <th>English %</th>
              <th>Malayalam %</th>
              <th>Math %</th>
              <th>English Report</th>
              <th>Malayalam Report</th>
              <th>Overall %</th>
              <th>Remark</th>
              <th>Attachment</th>
              <th>Status</th>
              <th>Admission</th>
              <th>Invoice</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.id}>
                <td>{row.student}</td>
                <td>{row.date}</td>
                <td>{row.admin}</td>
                <td>{row.english}</td>
                <td>{row.malayalam}</td>
                <td>{row.math}</td>
                <td>{renderReportList(row.reportEng)}</td>
                <td>{renderReportList(row.reportMal)}</td>
                <td>{row.overall}</td>
                <td>{row.remark || "-"}</td>
                <td>{row.attachment}</td>
                <td>
                  <span className={`badge ${getStatusBadgeClass(row.status)}`}>
                    {row.status}
                  </span>
                </td>
                <td>{row.admission}</td>
                <td>{row.invoice}</td>
                <td>
                  <button className="btn btn-sm btn-primary me-2">Edit</button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(row.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AssessmentView;
