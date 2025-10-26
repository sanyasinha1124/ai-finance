
// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function OCRForm({ onParsed }) {
//   const [file, setFile] = useState(null);
//   const [rawText, setRawText] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [category, setCategory] = useState("spending");

//   const [vendor, setVendor] = useState("");
//   const [amount, setAmount] = useState("");
//   const [date, setDate] = useState("");

//   const navigate = useNavigate();

//   const handleFileChange = (e) => {
//     setFile(e.target.files[0]);
//     setRawText("");
//     setError("");
//     setVendor("");
//     setAmount("");
//     setDate("");
//   };

//   const handleUpload = async () => {
//     if (!file) return;
//     setLoading(true);
//     setError("");
//     try {
//       const formData = new FormData();
//       formData.append("file", file);
//       const res = await axios.post("http://localhost:5000/upload", formData);
//       setRawText(res.data.text);

//       const { vendor_name, amount, date } = res.data.parsed || {};
//       setVendor(vendor_name || "");
//       setAmount(amount || "");
//       setDate(date || "");
//     } catch (err) {
//       setError("Failed to extract text.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSave = () => {
//     const parsedData = {
//       vendor_name: vendor,
//       amount: parseFloat(amount),
//       date,
//       type: category,
//     };

//     onParsed(parsedData);

//     if (category === "earning") {
//       navigate("/earnings");
//     } else {
//       navigate("/spendings");
//     }
//   };

//   return (
//     <div className="mb-6">
//       <input type="file" accept="image/*" onChange={handleFileChange} />
//       <select
//         value={category}
//         onChange={(e) => setCategory(e.target.value)}
//         className="mt-2 block border rounded p-2"
//       >
//         <option value="spending">Spending</option>
//         <option value="earning">Earning</option>
//       </select>
//       <button
//         onClick={handleUpload}
//         disabled={loading}
//         className="mt-2 bg-blue-600 text-white px-4 py-2 rounded"
//       >
//         {loading ? "Processing..." : "Extract & Parse"}
//       </button>

//       {error && <p className="text-red-500 mt-2">{error}</p>}

//       {rawText && (
//         <>
//           <textarea
//             className="mt-4 w-full border p-3 rounded"
//             rows={6}
//             value={rawText}
//             readOnly
//           />
//           <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
//             <input
//               type="text"
//               placeholder="Vendor Name"
//               value={vendor}
//               onChange={(e) => setVendor(e.target.value)}
//               className="border p-2 rounded"
//             />
//             <input
//               type="number"
//               placeholder="Amount"
//               value={amount}
//               onChange={(e) => setAmount(e.target.value)}
//               className="border p-2 rounded"
//             />
//             <input
//               type="date"
//               value={date}
//               onChange={(e) => setDate(e.target.value)}
//               className="border p-2 rounded"
//             />
//           </div>
//           <button
//             onClick={handleSave}
//             className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
//           >
//             💾 Save Transaction
//           </button>
//         </>
//       )}
//     </div>
//   );
// }

import React, { useState } from "react";
import axios from "axios";

export default function OCRForm({ onParsed }) {
  const [file, setFile] = useState(null);
  const [rawText, setRawText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setRawText("");
    setError("");
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await axios.post("http://localhost:5000/upload", formData);
      setRawText(res.data.text);

      const { vendor_name, amount, date, type } = res.data.parsed || {};
      const parsedData = {
        vendor_name: vendor_name || "",
        amount: amount || "",
        date: date || "",
        type: type || "spending",
      };

      onParsed(parsedData);
    } catch (err) {
      console.error("OCR error:", err.response?.data || err.message);
      setError("Failed to extract text.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-6">
      <input type="file" accept="image/*" onChange={handleFileChange} />
      <button
        onClick={handleUpload}
        disabled={loading}
        className="mt-2 bg-blue-600 text-white px-4 py-2 rounded"
      >
        {loading ? "Processing..." : "Extract & Parse"}
      </button>

      {error && <p className="text-red-500 mt-2">{error}</p>}

      {rawText && (
        <textarea
          className="mt-4 w-full border p-3 rounded"
          rows={6}
          value={rawText}
          readOnly
        />
      )}
    </div>
  );
}
