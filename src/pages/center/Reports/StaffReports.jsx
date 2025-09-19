import React, { useState } from 'react';

const StaffReports = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Sample staff data - replace with your actual data
  const [staffData] = useState([
    {
      id: 1,
      staffName: "John Smith",
      phone: "+1-555-0123",
      salary: 55000,
      dueAmount: 2500
    },
    {
      id: 2,
      staffName: "Sarah Johnson",
      phone: "+1-555-0456",
      salary: 62000,
      dueAmount: 0
    },
    {
      id: 3,
      staffName: "Mike Davis",
      phone: "+1-555-0789",
      salary: 48000,
      dueAmount: 1200
    },
    {
      id: 4,
      staffName: "Emily Wilson",
      phone: "+1-555-0321",
      salary: 58000,
      dueAmount: 800
    },
    {
      id: 5,
      staffName: "Robert Brown",
      phone: "+1-555-0654",
      salary: 51000,
      dueAmount: 0
    }
  ]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page when searching
  };

  const handleDownload = () => {
    console.log("Download staff report");
    alert("Download functionality would be implemented here");
  };

  // Filter staff based on search term
  const filteredStaff = staffData.filter(staff =>
    staff.staffName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    staff.phone.includes(searchTerm)
  );

  const itemsPerPage = 10;
  const totalPages = Math.max(1, Math.ceil(filteredStaff.length / itemsPerPage));

  return (
    <div style={{
      maxWidth: "1200px",
      margin: "20px auto",
      padding: "30px",
      backgroundColor: "#f8f9fa",
      borderRadius: "15px",
      fontFamily: "Arial, sans-serif"
    }}>
      {/* Header */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "30px"
      }}>
        <h1 style={{
          color: "#4a5568",
          fontSize: "32px",
          fontWeight: "600",
          margin: 0
        }}>
          Staff Report
        </h1>
        
        <button
          onClick={handleDownload}
          style={{
            backgroundColor: "#48bb78",
            color: "white",
            border: "none",
            padding: "12px 24px",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "500",
            cursor: "pointer",
            transition: "background-color 0.2s"
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = "#38a169"}
          onMouseOut={(e) => e.target.style.backgroundColor = "#48bb78"}
        >
          Download
        </button>
      </div>

      {/* Search Field */}
      <div style={{ marginBottom: "30px" }}>
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Search by Staff Name"
          style={{
            width: "100%",
            padding: "12px 16px",
            border: "1px solid #e2e8f0",
            borderRadius: "8px",
            fontSize: "16px",
            backgroundColor: "white",
            outline: "none",
            color: "#718096"
          }}
        />
      </div>

      {/* Table */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "8px",
        overflow: "hidden",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        marginBottom: "20px"
      }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#4a5568" }}>
              <th style={{
                padding: "16px",
                textAlign: "left",
                color: "white",
                fontWeight: "600",
                fontSize: "16px",
                borderRight: "1px solid #5a6c7d"
              }}>
                Staff Name
              </th>
              <th style={{
                padding: "16px",
                textAlign: "left",
                color: "white",
                fontWeight: "600",
                fontSize: "16px",
                borderRight: "1px solid #5a6c7d"
              }}>
                Phone
              </th>
              <th style={{
                padding: "16px",
                textAlign: "left",
                color: "white",
                fontWeight: "600",
                fontSize: "16px",
                borderRight: "1px solid #5a6c7d"
              }}>
                Salary
              </th>
              <th style={{
                padding: "16px",
                textAlign: "left",
                color: "white",
                fontWeight: "600",
                fontSize: "16px"
              }}>
                Due Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredStaff.length > 0 ? (
              filteredStaff.map((staff, index) => (
                <tr key={staff.id} style={{
                  borderBottom: "1px solid #e2e8f0",
                  backgroundColor: index % 2 === 0 ? "#f7fafc" : "white"
                }}>
                  <td style={{ 
                    padding: "16px", 
                    fontSize: "14px", 
                    color: "#4a5568",
                    borderRight: "1px solid #e2e8f0"
                  }}>
                    {staff.staffName}
                  </td>
                  <td style={{ 
                    padding: "16px", 
                    fontSize: "14px", 
                    color: "#4a5568",
                    borderRight: "1px solid #e2e8f0"
                  }}>
                    {staff.phone}
                  </td>
                  <td style={{ 
                    padding: "16px", 
                    fontSize: "14px", 
                    color: "#4a5568",
                    borderRight: "1px solid #e2e8f0"
                  }}>
                    ${staff.salary.toLocaleString()}
                  </td>
                  <td style={{ 
                    padding: "16px", 
                    fontSize: "14px", 
                    color: staff.dueAmount > 0 ? "#e53e3e" : "#38a169",
                    fontWeight: staff.dueAmount > 0 ? "600" : "normal"
                  }}>
                    ${staff.dueAmount.toLocaleString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{
                  textAlign: "center",
                  padding: "40px",
                  color: "#718096",
                  fontSize: "16px"
                }}>
                  No staff members found matching your search
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <button
          onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
          disabled={currentPage === 1}
          style={{
            backgroundColor: "#fed7cc",
            color: "#c53030",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: "500",
            cursor: currentPage === 1 ? "not-allowed" : "pointer",
            opacity: currentPage === 1 ? 0.6 : 1
          }}
        >
          Previous
        </button>

        <span style={{
          color: "#718096",
          fontSize: "14px"
        }}>
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
          disabled={currentPage === totalPages}
          style={{
            backgroundColor: "#fed7cc",
            color: "#c53030",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: "500",
            cursor: currentPage === totalPages ? "not-allowed" : "pointer",
            opacity: currentPage === totalPages ? 0.6 : 1
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default StaffReports;