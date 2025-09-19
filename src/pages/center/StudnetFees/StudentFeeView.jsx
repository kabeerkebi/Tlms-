import React from "react";

const StudentFeeView = () => {
  return (
    <div
      style={{
        backgroundColor: "#edf1f5",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: "6px",
          padding: "20px",
          boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        {/* Header Section */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "15px",
          }}
        >
          <h5 style={{ fontWeight: "600", color: "#1a237e" }}>
            STUDENT FEES DETAILS
          </h5>
          <button
            className="btn btn-success"
            style={{
              borderRadius: "5px",
              fontWeight: "500",
              padding: "8px 16px",
            }}
          >
            Add Student Fee
          </button>
        </div>

        {/* Table */}
        <table className="table table-bordered">
          <thead>
            <tr style={{ backgroundColor: "#f9f9f9" }}>
              <th style={{ color: "#1a237e" }}>Student</th>
              <th style={{ color: "#1a237e" }}>Payment Type</th>
              <th style={{ color: "#1a237e" }}>Account</th>
              <th style={{ color: "#1a237e" }}>Amount</th>
              <th style={{ color: "#1a237e" }}>Details</th>
              <th style={{ color: "#1a237e" }}>Date</th>
              <th style={{ color: "#1a237e" }}>Invoice</th>
              <th style={{ color: "#1a237e" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* Empty row now, later map your student fees data */}
            <tr>
              <td colSpan="8" style={{ textAlign: "center", color: "gray" }}>
                No student fee records found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentFeeView;
