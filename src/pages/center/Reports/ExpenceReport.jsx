import React, { useState } from "react";

const ExpenseReport = () => {
  const [filters, setFilters] = useState({
    search: "",
    fromDate: "",
    toDate: "",
  });

  // Sample data - you can replace this with your actual data
  const [expenses] = useState([
    {
      id: 1,
      expenseFor: "Office Supplies",
      amount: 150.00,
      paidAmount: 150.00,
      date: "2024-01-15",
      subCategory: "Stationery",
      parentCategory: "Office"
    },
    {
      id: 2,
      expenseFor: "Travel Expense",
      amount: 500.00,
      paidAmount: 500.00,
      date: "2024-01-20",
      subCategory: "Transportation",
      parentCategory: "Travel"
    },
    {
      id: 3,
      expenseFor: "Team Lunch",
      amount: 200.00,
      paidAmount: 200.00,
      date: "2024-01-25",
      subCategory: "Food",
      parentCategory: "Entertainment"
    }
  ]);

  const [currentPage, setCurrentPage] = useState(1);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleDownload = () => {
    console.log("Download report");
    alert("Download functionality would be implemented here");
  };

  const filteredExpenses = expenses.filter(expense => {
    const matchesSearch = expense.expenseFor.toLowerCase().includes(filters.search.toLowerCase()) ||
                         expense.subCategory.toLowerCase().includes(filters.search.toLowerCase()) ||
                         expense.parentCategory.toLowerCase().includes(filters.search.toLowerCase());
    
    const matchesFromDate = !filters.fromDate || expense.date >= filters.fromDate;
    const matchesToDate = !filters.toDate || expense.date <= filters.toDate;
    
    return matchesSearch && matchesFromDate && matchesToDate;
  });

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
          Expense Report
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

      {/* Search and Filters */}
      <div style={{ marginBottom: "30px" }}>
        {/* Search Field */}
        <div style={{ marginBottom: "20px" }}>
          <input
            type="text"
            name="search"
            value={filters.search}
            onChange={handleChange}
            placeholder="Search by Expense For"
            style={{
              width: "100%",
              padding: "12px 16px",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
              fontSize: "16px",
              backgroundColor: "white",
              outline: "none"
            }}
          />
        </div>

        {/* Date Filters */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginBottom: "20px"
        }}>
          <div>
            <label style={{
              display: "block",
              marginBottom: "5px",
              color: "#718096",
              fontSize: "14px"
            }}>
              from
            </label>
            <input
              type="date"
              name="fromDate"
              value={filters.fromDate}
              onChange={handleChange}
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
              marginBottom: "5px",
              color: "#718096",
              fontSize: "14px"
            }}>
              to
            </label>
            <input
              type="date"
              name="toDate"
              value={filters.toDate}
              onChange={handleChange}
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

        <p style={{
          color: "#718096",
          fontSize: "14px",
          margin: "10px 0 20px 0"
        }}>
          Search by Date
        </p>
      </div>

      {/* Table */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "8px",
        overflow: "hidden",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
      }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#4a5568" }}>
              <th style={{
                padding: "16px",
                textAlign: "left",
                color: "white",
                fontWeight: "600",
                fontSize: "14px"
              }}>
                Expense For
              </th>
              <th style={{
                padding: "16px",
                textAlign: "left",
                color: "white",
                fontWeight: "600",
                fontSize: "14px"
              }}>
                Amount
              </th>
              <th style={{
                padding: "16px",
                textAlign: "left",
                color: "white",
                fontWeight: "600",
                fontSize: "14px"
              }}>
                Paid Amount
              </th>
              <th style={{
                padding: "16px",
                textAlign: "left",
                color: "white",
                fontWeight: "600",
                fontSize: "14px"
              }}>
                Date
              </th>
              <th style={{
                padding: "16px",
                textAlign: "left",
                color: "white",
                fontWeight: "600",
                fontSize: "14px"
              }}>
                Sub Category
              </th>
              <th style={{
                padding: "16px",
                textAlign: "left",
                color: "white",
                fontWeight: "600",
                fontSize: "14px"
              }}>
                Parent Category
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredExpenses.map((expense, index) => (
              <tr key={expense.id} style={{
                borderBottom: "1px solid #e2e8f0",
                backgroundColor: index % 2 === 0 ? "#f7fafc" : "white"
              }}>
                <td style={{ padding: "16px", fontSize: "14px", color: "#4a5568" }}>
                  {expense.expenseFor}
                </td>
                <td style={{ padding: "16px", fontSize: "14px", color: "#4a5568" }}>
                  ${expense.amount.toFixed(2)}
                </td>
                <td style={{ padding: "16px", fontSize: "14px", color: "#4a5568" }}>
                  ${expense.paidAmount.toFixed(2)}
                </td>
                <td style={{ padding: "16px", fontSize: "14px", color: "#4a5568" }}>
                  {new Date(expense.date).toLocaleDateString()}
                </td>
                <td style={{ padding: "16px", fontSize: "14px", color: "#4a5568" }}>
                  {expense.subCategory}
                </td>
                <td style={{ padding: "16px", fontSize: "14px", color: "#4a5568" }}>
                  {expense.parentCategory}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filteredExpenses.length === 0 && (
          <div style={{
            textAlign: "center",
            padding: "40px",
            color: "#718096",
            fontSize: "16px"
          }}>
            No expenses found matching your criteria
          </div>
        )}
      </div>

      {/* Pagination */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: "20px"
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
          Page {currentPage} of {Math.max(1, Math.ceil(filteredExpenses.length / 10))}
        </span>

        <button
          onClick={() => setCurrentPage(prev => prev + 1)}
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

export default ExpenseReport;