import React, { useState } from 'react';

const ProfitsReport = () => {
  const [dateFilters, setDateFilters] = useState({
    fromDate: '',
    toDate: ''
  });
  const [currentPage, setCurrentPage] = useState(1);

  // Sample profit data - replace with your actual data
  const [profitData] = useState({
    mainProfitAmount: 25000,
    paidAmountProfit: 18500,
    total: 43500
  });

  const handleDateChange = (e) => {
    setDateFilters({ 
      ...dateFilters, 
      [e.target.name]: e.target.value 
    });
  };

  const handleDownloadCSV = () => {
    // Sample CSV generation logic
    const csvContent = `Main Profit Amount,Paid Amount Profit,Total\n${profitData.mainProfitAmount},${profitData.paidAmountProfit},${profitData.total}`;
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'profit_and_loss_report.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleApplyFilter = () => {
    console.log("Date filters applied:", dateFilters);
    alert("Date filters applied! Check console for details.");
  };

  const handlePrevious = () => {
    setCurrentPage(prev => Math.max(1, prev - 1));
  };

  const handleNext = () => {
    setCurrentPage(prev => prev + 1);
  };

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
        textAlign: "center",
        marginBottom: "30px"
      }}>
        <h1 style={{
          color: "#4a5568",
          fontSize: "32px",
          fontWeight: "600",
          margin: 0
        }}>
          Profit And Lose
        </h1>
      </div>

      {/* Download Button */}
      <div style={{
        display: "flex",
        justifyContent: "flex-start",
        marginBottom: "30px"
      }}>
        <button
          onClick={handleDownloadCSV}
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
          Download CSV
        </button>
      </div>

      {/* Date Filters */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "20px",
        marginBottom: "30px"
      }}>
        <div>
          <label style={{
            display: "block",
            marginBottom: "8px",
            color: "#a0aec0",
            fontSize: "14px"
          }}>
            From Date
          </label>
          <input
            type="date"
            name="fromDate"
            value={dateFilters.fromDate}
            onChange={handleDateChange}
            placeholder="mm/dd/yyyy"
            style={{
              width: "100%",
              padding: "12px 16px",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
              fontSize: "16px",
              backgroundColor: "white",
              outline: "none",
              color: "#a0aec0"
            }}
          />
        </div>
        
        <div>
          <label style={{
            display: "block",
            marginBottom: "8px",
            color: "#a0aec0",
            fontSize: "14px"
          }}>
            To Date
          </label>
          <input
            type="date"
            name="toDate"
            value={dateFilters.toDate}
            onChange={handleDateChange}
            placeholder="mm/dd/yyyy"
            style={{
              width: "100%",
              padding: "12px 16px",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
              fontSize: "16px",
              backgroundColor: "white",
              outline: "none",
              color: "#a0aec0"
            }}
          />
        </div>
      </div>

      {/* Profit Summary Table */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "8px",
        overflow: "hidden",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        marginBottom: "30px"
      }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#4a5568" }}>
              <th style={{
                padding: "20px",
                textAlign: "center",
                color: "white",
                fontWeight: "600",
                fontSize: "16px",
                borderRight: "1px solid #5a6c7d",
                width: "33.33%"
              }}>
                Main Profit Amount
              </th>
              <th style={{
                padding: "20px",
                textAlign: "center",
                color: "white",
                fontWeight: "600",
                fontSize: "16px",
                borderRight: "1px solid #5a6c7d",
                width: "33.33%"
              }}>
                Paid Amount Profit
              </th>
              <th style={{
                padding: "20px",
                textAlign: "center",
                color: "white",
                fontWeight: "600",
                fontSize: "16px",
                width: "33.33%"
              }}>
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ backgroundColor: "white" }}>
              <td style={{
                padding: "30px 20px",
                textAlign: "center",
                fontSize: "18px",
                color: "#a0aec0",
                borderRight: "1px solid #e2e8f0",
                fontWeight: "500"
              }}>
                {profitData.mainProfitAmount.toLocaleString()}
              </td>
              <td style={{
                padding: "30px 20px",
                textAlign: "center",
                fontSize: "18px",
                color: "#a0aec0",
                borderRight: "1px solid #e2e8f0",
                fontWeight: "500"
              }}>
                {profitData.paidAmountProfit.toLocaleString()}
              </td>
              <td style={{
                padding: "30px 20px",
                textAlign: "center",
                fontSize: "18px",
                color: "#a0aec0",
                fontWeight: "500"
              }}>
                {profitData.total.toLocaleString()}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Apply Filter Button */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        marginBottom: "30px"
      }}>
        <button
          onClick={handleApplyFilter}
          style={{
            backgroundColor: "#4299e1",
            color: "white",
            border: "none",
            padding: "12px 30px",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "500",
            cursor: "pointer",
            transition: "background-color 0.2s"
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = "#3182ce"}
          onMouseOut={(e) => e.target.style.backgroundColor = "#4299e1"}
        >
          Apply Filter
        </button>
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
          color: "#a0aec0",
          fontSize: "14px"
        }}>
          Page 1 of 1
        </span>

        <button
          onClick={handleNext}
          style={{
            backgroundColor: "#fed7cc",
            color: "#c53030",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: "500",
            cursor: "pointer"
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ProfitsReport;