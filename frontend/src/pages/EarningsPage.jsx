// import React from "react";

// export default function EarningsPage({ transactions }) {
//   const earnings = transactions.filter((tx) => tx.amount > 0);

//   return (
//     <div className="p-4">
//       <h2 className="text-2xl font-bold mb-4">Earnings</h2>
//       {earnings.length === 0 ? (
//         <p>No earnings yet.</p>
//       ) : (
//         earnings.map((tx, i) => (
//           <div key={i} className="border p-3 mb-2 rounded bg-green-50">
//             <p>
//               <strong>{tx.vendor}</strong> - ₹{tx.amount}
//             </p>
//             <p>
//               {tx.date} | {tx.category}
//             </p>
//             <p className="text-sm text-gray-600">{tx.notes}</p>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function EarningsPage() {
  const [earnings, setEarnings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchEarnings = async () => {
      try {
        const res = await axios.get("http://localhost:5000/transactions", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const filtered = res.data.filter((t) => t.category === "earning");
        setEarnings(filtered.reverse());
      } catch (err) {
        setError("Failed to load earnings.");
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchEarnings();
    } else {
      setError("User not authenticated.");
      setLoading(false);
    }
  }, [token]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">💰 Earnings</h2>

      {loading ? (
        <p>Loading earnings...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : earnings.length === 0 ? (
        <p>No earnings recorded yet.</p>
      ) : (
        <ul className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
          {earnings.map((t, i) => (
            <li key={i} className="border p-3 rounded bg-green-50">
              <strong>{t.vendor_name}</strong> — ₹{t.amount} on {t.date}
              {t.notes && (
                <p className="text-sm text-gray-600 mt-1">📝 {t.notes}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
