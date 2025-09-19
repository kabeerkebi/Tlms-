import React, { useState } from "react";

const CourseFeeCreate = () => {
  const [formData, setFormData] = useState({
    amount: "",
    details: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.amount.trim()) {
      newErrors.amount = "Amount is required";
    } else if (isNaN(formData.amount) || parseFloat(formData.amount) <= 0) {
      newErrors.amount = "Please enter a valid amount";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      console.log("Course Fee Data:", formData);
      alert(
        "Course fee created successfully! ✅\nAmount: $" +
          formData.amount +
          "\nDetails: " +
          (formData.details || "No details provided")
      );

      // Reset form after successful submission
      setFormData({
        amount: "",
        details: "",
      });
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        padding: "40px 20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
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
            CREATE COURSE FEE
          </h2>
        </div>

        {/* Form */}
        <div style={{ padding: "40px 30px" }}>
          {/* Amount Field */}
          <div style={{ marginBottom: "30px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "14px",
                fontWeight: "500",
                color: "#4a5568",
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
              style={{
                width: "100%",
                padding: "12px 15px",
                border: errors.amount
                  ? "1px solid #e53e3e"
                  : "1px solid #d1d5db",
                borderRadius: "6px",
                fontSize: "16px",
                outline: "none",
                transition: "border-color 0.2s",
                backgroundColor: "white",
                boxSizing: "border-box",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#4299e1")}
              onBlur={(e) =>
                (e.target.style.borderColor = errors.amount
                  ? "#e53e3e"
                  : "#d1d5db")
              }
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

          {/* Details Field */}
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
              rows={5}
              style={{
                width: "100%",
                padding: "12px 15px",
                border: "1px solid #d1d5db",
                borderRadius: "6px",
                fontSize: "16px",
                outline: "none",
                resize: "vertical",
                transition: "border-color 0.2s",
                backgroundColor: "white",
                fontFamily: "Arial, sans-serif",
                boxSizing: "border-box",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#4299e1")}
              onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
            />
          </div>

          {/* Submit Button */}
          <div style={{ textAlign: "center" }}>
            <button
              onClick={handleSubmit}
              style={{
                backgroundColor: "#6b46c1",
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
              onMouseOver={(e) => (e.target.style.backgroundColor = "#553c9a")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#6b46c1")}
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseFeeCreate;
