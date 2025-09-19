import React, { useState } from 'react';

const TeacherReports = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Sample teacher data - replace with your actual data
  const [teacherData] = useState([
    {
      id: 1,
      teacherName: "AKSHAYA K",
      gender: "Female",
      phone: "9061012840",
      salary: 2950,
      dueAmount: 5900.00
    },
    {
      id: 2,
      teacherName: "MARIYAMATH SUFAIRA",
      gender: "Female",
      phone: "9207573687",
      salary: 8000,
      dueAmount: 0.00
    },
    {
      id: 3,
      teacherName: "FATHIMATH HASEEBA",
      gender: "Female",
      phone: "8113094620",
      salary: 8000,
      dueAmount: 0.00
    },
    {
      id: 4,
      teacherName: "KADEEJATH MUBASHIRA SULTHANA",
      gender: "Female",
      phone: "8139831146",
      salary: 8000,
      dueAmount: 0.00
    },
    {
      id: 5,
      teacherName: "FATHIMATH FAUZIA",
      gender: "Female",
      phone: "9744341178",
      salary: 8000,
      dueAmount: 0.00
    },
    {
      id: 6,
      teacherName: "AKSHAYA K",
      gender: "Female",
      phone: "9061012840",
      salary: 13000,
      dueAmount: 0.00
    },
    {
      id: 7,
      teacherName: "FATHIMATH SAJIRA P",
      gender: "Female",
      phone: "9567874419",
      salary: 12000,
      dueAmount: 0.00
    },
    {
      id: 8,
      teacherName: "AKSHAYA K",
      gender: "Female",
      phone: "9061012840",
      salary: 15000,
      dueAmount: 0.00
    },
    {
      id: 9,
      teacherName: "Fathimath Sajira P",
      gender: "Female",
      phone: "9567874419",
      salary: 14000,
      dueAmount: 0.00
    },
    {
      id: 10,
      teacherName: "Mariyamath Sufaira",
      gender: "Female",
      phone: "9207573687",
      salary: 9000,
      dueAmount: 0.00
    },
    {
      id: 11,
      teacherName: "John Abraham",
      gender: "Male",
      phone: "9876543210",
      salary: 11000,
      dueAmount: 2500.00
    },
    {
      id: 12,
      teacherName: "Sarah Wilson",
      gender: "Female",
      phone: "9123456789",
      salary: 10500,
      dueAmount: 0.00
    }
  ]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page when searching
  };

  const handleDownload = () => {
    console.log("Download teacher report");
    alert("Download functionality would be implemented here");
  };

  // Filter teachers based on search term
  const filteredTeachers = teacherData.filter(teacher =>
    teacher.teacherName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.phone.includes(searchTerm) ||
    teacher.gender.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const totalPages = Math.max(1, Math.ceil(filteredTeachers.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTeachers = filteredTeachers.slice(startIndex, endIndex);

  const handlePrevious = () => {
    setCurrentPage(prev => Math.max(1, prev - 1));
  };

  const handleNext = () => {
    setCurrentPage(prev => Math.min(totalPages, prev + 1));
  };

  return (
    <div style={{
      maxWidth: "1400px",
      margin: "20px auto",
      padding: "30px",
      backgroundColor: "#f8f9fa",
      borderRadius: "15px",
      fontFamily: "Arial, sans-serif"
    }}>
      {/* Header with Download Button */}
      <div style={{
        display: "flex",
        justifyContent: "flex-start",
        alignItems: "center",
        marginBottom: "30px"
      }}>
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
          placeholder="Search by Teacher Name"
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
                Teacher Name
              </th>
              <th style={{
                padding: "16px",
                textAlign: "left",
                color: "white",
                fontWeight: "600",
                fontSize: "16px",
                borderRight: "1px solid #5a6c7d"
              }}>
                Gender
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
            {currentTeachers.length > 0 ? (
              currentTeachers.map((teacher, index) => (
                <tr key={teacher.id} style={{
                  borderBottom: "1px solid #e2e8f0",
                  backgroundColor: index % 2 === 0 ? "white" : "#f7fafc"
                }}>
                  <td style={{ 
                    padding: "16px", 
                    fontSize: "14px", 
                    color: "#a0aec0",
                    borderRight: "1px solid #e2e8f0"
                  }}>
                    {teacher.teacherName}
                  </td>
                  <td style={{ 
                    padding: "16px", 
                    fontSize: "14px", 
                    color: "#a0aec0",
                    borderRight: "1px solid #e2e8f0"
                  }}>
                    {teacher.gender}
                  </td>
                  <td style={{ 
                    padding: "16px", 
                    fontSize: "14px", 
                    color: "#a0aec0",
                    borderRight: "1px solid #e2e8f0"
                  }}>
                    {teacher.phone}
                  </td>
                  <td style={{ 
                    padding: "16px", 
                    fontSize: "14px", 
                    color: "#a0aec0",
                    borderRight: "1px solid #e2e8f0"
                  }}>
                    {teacher.salary}
                  </td>
                  <td style={{ 
                    padding: "16px", 
                    fontSize: "14px", 
                    color: teacher.dueAmount > 0 ? "#e53e3e" : "#a0aec0",
                    fontWeight: teacher.dueAmount > 0 ? "600" : "normal"
                  }}>
                    {teacher.dueAmount.toFixed(2)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{
                  textAlign: "center",
                  padding: "40px",
                  color: "#718096",
                  fontSize: "16px"
                }}>
                  No teachers found matching your search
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
          onClick={handlePrevious}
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
          onClick={handleNext}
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

        {/* Additional text from image */}
        <div style={{
          color: "#cbd5e0",
          fontSize: "12px",
          textAlign: "right"
        }}>
          <div>Activate Windows</div>
          <div>Go to Settings to activate Windows.</div>
        </div>
      </div>
    </div>
  );
};

export default TeacherReports;