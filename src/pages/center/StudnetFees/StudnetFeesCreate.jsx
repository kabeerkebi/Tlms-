import React, { useState } from "react";

const StudnetFeesCreate = () => {
  const [formData, setFormData] = useState({
    studentId: "",
    paymentType: "",
    account: "",
    amount: "",
    date: "",
    details: "",
  });

  const [errors, setErrors] = useState({});

  // Sample data for dropdowns - replace with your actual data
  const studentOptions = [
    { id: "STD001", name: "John Smith - STD001" },
    { id: "STD002", name: "Sarah Johnson - STD002" },
    { id: "STD003", name: "Mike Davis - STD003" },
    { id: "STD004", name: "Emily Wilson - STD004" },
  ];

  const paymentTypes = [
    "Tuition Fee",
    "Registration Fee",
    "Exam Fee",
    "Library Fee",
    "Lab Fee",
    "Transport Fee",
  ];

  const accountOptions = [
    "Cash Account",
    "Bank Account - SBI",
    "Bank Account - HDFC",
    "Online Payment",
    "Cheque Payment",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear error when user makes a selection/input
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.studentId) {
      newErrors.studentId = "Student ID is required";
    }

    if (!formData.paymentType) {
      newErrors.paymentType = "Payment Type is required";
    }

    if (!formData.account) {
      newErrors.account = "Account is required";
    }

    if (!formData.amount.trim()) {
      newErrors.amount = "Amount is required";
    } else if (isNaN(formData.amount) || parseFloat(formData.amount) <= 0) {
      newErrors.amount = "Please enter a valid amount";
    }

    if (!formData.date) {
      newErrors.date = "Date is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      console.log("Student Fee Data:", formData);
      alert(
        "Student fee created successfully! ✅\n" +
          "Student: " +
          formData.studentId +
          "\n" +
          "Payment Type: " +
          formData.paymentType +
          "\n" +
          "Account: " +
          formData.account +
          "\n" +
          "Amount: $" +
          formData.amount +
          "\n" +
          "Date: " +
          formData.date +
          "\n" +
          "Details: " +
          (formData.details || "No details provided")
      );

      // Reset form after successful submission
      setFormData({
        studentId: "",
        paymentType: "",
        account: "",
        amount: "",
        date: "",
        details: "",
      });
    }
  };

  const selectStyle = (hasError) => ({
    width: "100%",
    padding: "12px 15px",
    border: hasError ? "1px solid #e53e3e" : "1px solid #d1d5db",
    borderRadius: "6px",
    fontSize: "16px",
    outline: "none",
    backgroundColor: "white",
    color: "#6b7280",
    boxSizing: "border-box",
    appearance: "none",
    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
    backgroundPosition: "right 12px center",
    backgroundRepeat: "no-repeat",
    backgroundSize: "16px",
  });

  const inputStyle = (hasError) => ({
    width: "100%",
    padding: "12px 15px",
    border: hasError ? "1px solid #e53e3e" : "1px solid #d1d5db",
    borderRadius: "6px",
    fontSize: "16px",
    outline: "none",
    backgroundColor: "white",
    boxSizing: "border-box",
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        padding: "40px 20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Dark Mode Toggle (decorative) */}
      <div
        style={{
          position: "absolute",
          top: "20px",
          right: "20px",
          width: "40px",
          height: "40px",
          backgroundColor: "white",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          cursor: "pointer",
        }}
      >
        🌙
      </div>

      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          backgroundColor: "white",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "25px 30px",
            borderBottom: "1px solid #e5e5e5",
            backgroundColor: "#fafafa",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: "18px",
              fontWeight: "600",
              color: "#4a5568",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            CREATE STUDENT FEES
          </h2>
        </div>

        {/* Form */}
        <div style={{ padding: "40px 30px" }}>
          {/* Student ID */}
          <div style={{ marginBottom: "25px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "14px",
                fontWeight: "500",
                color: "#6366f1",
              }}
            >
              Student ID<span style={{ color: "#e53e3e" }}>*</span>
            </label>
            <select
              name="studentId"
              value={formData.studentId}
              onChange={handleChange}
              style={selectStyle(errors.studentId)}
            >
              <option value="">Select Student ID</option>
              {studentOptions.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.name}
                </option>
              ))}
            </select>
            {errors.studentId && (
              <span
                style={{
                  color: "#e53e3e",
                  fontSize: "12px",
                  marginTop: "4px",
                  display: "block",
                }}
              >
                {errors.studentId}
              </span>
            )}
          </div>

          {/* Payment Type */}
          <div style={{ marginBottom: "25px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "14px",
                fontWeight: "500",
                color: "#6366f1",
              }}
            >
              Payment Type<span style={{ color: "#e53e3e" }}>*</span>
            </label>
            <select
              name="paymentType"
              value={formData.paymentType}
              onChange={handleChange}
              style={selectStyle(errors.paymentType)}
            >
              <option value="">Select Payment Type</option>
              {paymentTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.paymentType && (
              <span
                style={{
                  color: "#e53e3e",
                  fontSize: "12px",
                  marginTop: "4px",
                  display: "block",
                }}
              >
                {errors.paymentType}
              </span>
            )}
          </div>

          {/* Account */}
          <div style={{ marginBottom: "25px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "14px",
                fontWeight: "500",
                color: "#6366f1",
              }}
            >
              Account<span style={{ color: "#e53e3e" }}>*</span>
            </label>
            <select
              name="account"
              value={formData.account}
              onChange={handleChange}
              style={selectStyle(errors.account)}
            >
              <option value="">Select Account</option>
              {accountOptions.map((account) => (
                <option key={account} value={account}>
                  {account}
                </option>
              ))}
            </select>
            {errors.account && (
              <span
                style={{
                  color: "#e53e3e",
                  fontSize: "12px",
                  marginTop: "4px",
                  display: "block",
                }}
              >
                {errors.account}
              </span>
            )}
          </div>

          {/* Amount */}
          <div style={{ marginBottom: "25px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "14px",
                fontWeight: "500",
                color: "#6366f1",
              }}
            >
              Amount<span style={{ color: "#e53e3e" }}>*</span>
            </label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Enter Amount"
              step="0.01"
              min="0"
              style={inputStyle(errors.amount)}
            />
            {errors.amount && (
              <span
                style={{
                  color: "#e53e3e",
                  fontSize: "12px",
                  marginTop: "4px",
                  display: "block",
                }}
              >
                {errors.amount}
              </span>
            )}
          </div>

          {/* Date */}
          <div style={{ marginBottom: "25px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "14px",
                fontWeight: "500",
                color: "#6366f1",
              }}
            >
              Date<span style={{ color: "#e53e3e" }}>*</span>
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              style={inputStyle(errors.date)}
            />
            {errors.date && (
              <span
                style={{
                  color: "#e53e3e",
                  fontSize: "12px",
                  marginTop: "4px",
                  display: "block",
                }}
              >
                {errors.date}
              </span>
            )}
          </div>

          {/* Details */}
          <div style={{ marginBottom: "40px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "14px",
                fontWeight: "500",
                color: "#4a5568",
              }}
            >
              Details
            </label>
            <textarea
              name="details"
              value={formData.details}
              onChange={handleChange}
              placeholder="Enter Details (Optional)"
              rows={4}
              style={{
                width: "100%",
                padding: "12px 15px",
                border: "1px solid #d1d5db",
                borderRadius: "6px",
                fontSize: "16px",
                outline: "none",
                resize: "vertical",
                backgroundColor: "white",
                fontFamily: "Arial, sans-serif",
                boxSizing: "border-box",
              }}
            />
          </div>

          {/* Submit Button */}
          <div style={{ textAlign: "center" }}>
            <button
              onClick={handleSubmit}
              style={{
                backgroundColor: "#6366f1",
                color: "white",
                border: "none",
                padding: "12px 40px",
                borderRadius: "6px",
                fontSize: "16px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "background-color 0.2s",
                minWidth: "120px",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#4f46e5")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#6366f1")}
            >
              Submit
            </button>
          </div>
        </div>
      </div>

      {/* Activate Windows Text (decorative) */}
      <div
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          color: "#cbd5e0",
          fontSize: "12px",
          textAlign: "right",
        }}
      >
        <div>Activate Windows</div>
        <div>Go to Settings to activate Windows.</div>
      </div>
    </div>
  );
};

export default StudnetFeesCreate;
