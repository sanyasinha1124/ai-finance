

import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BillEntryPage from "./pages/BillEntryPage";
import EarningsPage from "./pages/EarningsPage";
import SpendingsPage from "./pages/SpendingsPage";
import InvestmentSuggestions from "./pages/InvestmentSuggestions";
import React, { useState, useEffect } from "react";
import axios from "axios";
// ... other imports

export default function App() {
  const [transactions, setTransactions] = useState([]);

  const addTransaction = (entry) => {
    setTransactions((prev) => [...prev, entry]);
  };
  const token = localStorage.getItem("token");
axios.get("http://localhost:5000/transactions", {
  headers: { Authorization: `Bearer ${token}` },
});


  // useEffect(() => {
  //   axios.get("http://localhost:5000/transactions").then((res) => {
  //     setTransactions(res.data);
  //   });
  // }, []);

  // export default function App() {
  //   const [transactions, setTransactions] = useState([]);

  //   const addTransaction = (entry) => {
  //     setTransactions((prev) => [...prev, entry]);
  //   };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 text-gray-900">
      <nav className="bg-white shadow p-4 flex flex-wrap gap-4 justify-center md:justify-start">
        <Link to="/" className="text-blue-600 hover:underline font-medium">
          Dashboard
        </Link>
        <Link to="/ocr" className="text-blue-600 hover:underline font-medium">
          OCR
        </Link>
        <Link
          to="/earnings"
          className="text-blue-600 hover:underline font-medium"
        >
          Earnings
        </Link>
        <Link
          to="/spendings"
          className="text-blue-600 hover:underline font-medium"
        >
          Spendings
        </Link>
        <Link
          to="/suggestions"
          className="text-blue-600 hover:underline font-medium"
        >
          Suggestions
        </Link>
        <Link to="/login" className="text-blue-600 hover:underline font-medium">
          Login
        </Link>
        <Link
          to="/register"
          className="text-blue-600 hover:underline font-medium"
        >
          Register
        </Link>
      </nav>

      <div className="p-6">
        <Routes>
          <Route path="/" element={<Dashboard transactions={transactions} />} />
          <Route
            path="/ocr"
            element={<BillEntryPage addTransaction={addTransaction} />}
          />
          <Route
            path="/earnings"
            element={<EarningsPage transactions={transactions} />}
          />
          <Route
            path="/spendings"
            element={<SpendingsPage transactions={transactions} />}
          />
          <Route path="/suggestions" element={<InvestmentSuggestions />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </div>
  );
}
