import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const CourseFeeView = () => {
  const [showModal, setShowModal] = useState(false);
  const [amount, setAmount] = useState("2950.00");
  const [details, setDetails] = useState("");

  const handleEdit = () => {
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
  };

  const handleSave = () => {
    console.log("Saved:", { amount, details });
    setShowModal(false);
  };

  return (
    <div style={{ backgroundColor: "#f1f5f9", padding: "20px", minHeight: "100vh" }}>
      <div style={{ background: "#fff", borderRadius: "6px", padding: "20px" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px" }}>
          <h5 style={{ fontWeight: "600", color: "#1e293b" }}>VIEW COURSE FEES</h5>
          <button className="btn btn-success">Add Course Fee</button>
        </div>

        {/* Table */}
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Amount</th>
              <th>Details</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ backgroundColor: "#f5f5f5" }}>
              <td>{amount}</td>
              <td>{details || "-"}</td>
              <td>
                <button className="btn btn-primary me-2" onClick={handleEdit}>
                  Edit
                </button>
                <button className="btn btn-danger">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              {/* Header */}
              <div className="modal-header">
                <h5 className="modal-title">Edit Course Fee</h5>
                <button type="button" className="btn-close" onClick={handleClose}></button>
              </div>

              {/* Body */}
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Amount</label>
                  <input
                    type="text"
                    className="form-control"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Details</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="modal-footer">
                <button className="btn btn-warning text-white" onClick={handleClose}>
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={handleSave}>
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseFeeView;
