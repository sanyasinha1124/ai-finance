// import React, { useState, useEffect } from "react";
// import OCRForm from "../components/OCRForm";
// import TransactionList from "../components/TransactionList";
// import axios from "axios";

// export default function BillEntryPage() {
//   const [transactions, setTransactions] = useState([]);
//   const [vendor, setVendor] = useState("");
//   const [amount, setAmount] = useState("");
//   const [date, setDate] = useState("");
//   const [category, setCategory] = useState("");
//   const [notes, setNotes] = useState("");

//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     if (token) {
//       axios
//         .get("http://localhost:5000/transactions", {
//           headers: { Authorization: `Bearer ${token}` },
//         })
//         .then((res) => setTransactions(res.data));
//     }
//   }, [token]);

//   const handleParsed = (parsed) => {
//     setVendor(parsed.vendor_name || "");
//     setAmount(parsed.amount || "");
//     setDate(parsed.date || "");
//     setCategory(parsed.type || "");
//   };

//   const handleSave = async () => {
//     if (!vendor || !amount || !date || !category) {
//       alert("Please fill in all required fields.");
//       return;
//     }

//     const transaction = {
//       vendor_name: vendor,
//       amount: parseFloat(amount),
//       date,
//       category,
//       notes,
//     };

//     try {
//       const res = await axios.post("http://localhost:5000/save", transaction, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       if (res.status === 200) {
//         alert("Transaction saved!");
//         setTransactions((prev) => [...prev, transaction]);
//         setVendor("");
//         setAmount("");
//         setDate("");
//         setCategory("");
//         setNotes("");
//       }
//     } catch (err) {
//       console.error("Save error:", err);
//       alert("Error saving transaction.");
//     }
//   };

//   return (
//     <div className="flex flex-col md:flex-row gap-6 p-6">
//       {/* Left Panel: OCR + Form */}
//       <div className="md:w-2/3">
//         <h1 className="text-3xl font-bold mb-6">📄 Bill OCR & Entry</h1>
//         <OCRForm onParsed={handleParsed} />
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
//           <input
//             type="text"
//             placeholder="Vendor Name"
//             value={vendor}
//             onChange={(e) => setVendor(e.target.value)}
//             className="border p-2 rounded"
//           />
//           <input
//             type="number"
//             placeholder="Amount"
//             value={amount}
//             onChange={(e) => setAmount(e.target.value)}
//             className="border p-2 rounded"
//           />
//           <input
//             type="date"
//             value={date}
//             onChange={(e) => setDate(e.target.value)}
//             className="border p-2 rounded"
//           />
//           <select
//             value={category}
//             onChange={(e) => setCategory(e.target.value)}
//             className="border p-2 rounded"
//           >
//             <option value="">Select Category</option>
//             <option value="spending">Spending</option>
//             <option value="earning">Earning</option>
//           </select>
//           <input
//             type="text"
//             placeholder="Notes"
//             value={notes}
//             onChange={(e) => setNotes(e.target.value)}
//             className="border p-2 rounded"
//           />
//         </div>
//         <button
//           onClick={handleSave}
//           className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
//         >
//           💾 Save Transaction
//         </button>
//       </div>

//       {/* Right Panel: Transaction History */}
//       <div className="md:w-1/3 bg-white rounded-xl shadow-md p-6 border">
//         <h2 className="text-2xl font-semibold mb-4">📜 My Transactions</h2>
//         {transactions.length === 0 ? (
//           <p className="text-sm text-gray-500">No transactions recorded yet.</p>
//         ) : (
//           <TransactionList
//             transactions={transactions.slice().reverse()}
//             darkMode={false}
//           />
//         )}
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import OCRForm from "../components/OCRForm";
import TransactionList from "../components/TransactionList";
import axios from "axios";

export default function BillEntryPage() {
  const [transactions, setTransactions] = useState([]);
  const [vendor, setVendor] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/transactions")
      .then((res) => setTransactions(res.data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  const handleParsed = (parsed) => {
    setVendor(parsed.vendor_name || "");
    setAmount(parsed.amount || "");
    setDate(parsed.date || "");
    setCategory(parsed.type || "");
  };

  const handleSave = async () => {
    if (!vendor || !amount || !date || !category) {
      alert("Please fill in all required fields.");
      return;
    }

    const transaction = {
      vendor_name: vendor,
      amount: parseFloat(amount),
      date,
      category,
      notes,
    };

    try {
      const res = await axios.post("http://localhost:5000/save", transaction);
      if (res.status === 200) {
        alert("Transaction saved!");
        setTransactions((prev) => [...prev, transaction]);
        setVendor("");
        setAmount("");
        setDate("");
        setCategory("");
        setNotes("");
      }
    } catch (err) {
      console.error("Save error:", err.response?.data || err.message);
      alert("Error saving transaction.");
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 p-6">
      {/* Left Panel: OCR + Form */}
      <div className="md:w-2/3">
        <h1 className="text-3xl font-bold mb-6">📄 Bill OCR & Entry</h1>
        <OCRForm onParsed={handleParsed} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <input
            type="text"
            placeholder="Vendor Name"
            value={vendor}
            onChange={(e) => setVendor(e.target.value)}
            className="border p-2 rounded"
          />
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="border p-2 rounded"
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border p-2 rounded"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="">Select Category</option>
            <option value="spending">Spending</option>
            <option value="earning">Earning</option>
          </select>
          <input
            type="text"
            placeholder="Notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="border p-2 rounded"
          />
        </div>
        <button
          onClick={handleSave}
          className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
        >
          💾 Save Transaction
        </button>
      </div>

      {/* Right Panel: Transaction History */}
      <div className="md:w-1/3 bg-white rounded-xl shadow-md p-6 border">
        <h2 className="text-2xl font-semibold mb-4">📜 My Transactions</h2>
        {transactions.length === 0 ? (
          <p className="text-sm text-gray-500">No transactions recorded yet.</p>
        ) : (
          <TransactionList
            transactions={transactions.slice().reverse()}
            darkMode={false}
          />
        )}
      </div>
    </div>
  );
}
