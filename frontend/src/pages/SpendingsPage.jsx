// import React from "react";

// export default function SpendingsPage({ transactions }) {
//   const spendings = transactions.filter((tx) => tx.amount < 0);

//   return (
//     <div className="p-4">
//       <h2 className="text-2xl font-bold mb-4">Spendings</h2>
//       {spendings.length === 0 ? (
//         <p>No spendings yet.</p>
//       ) : (
//         spendings.map((tx, i) => (
//           <div key={i} className="border p-3 mb-2 rounded bg-red-50">
//             <p><strong>{tx.vendor}</strong> - ₹{Math.abs(tx.amount)}</p>
//             <p>{tx.date} | {tx.category}</p>
//             <p className="text-sm text-gray-600">{tx.notes}</p>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function SpendingsPage() {
  const [spendings, setSpendings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchSpendings = async () => {
      try {
        const res = await axios.get("http://localhost:5000/transactions", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const filtered = res.data.filter((t) => t.category === "spending");
        setSpendings(filtered.reverse());
      } catch (err) {
        setError("Failed to load spendings.");
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchSpendings();
    } else {
      setError("User not authenticated.");
      setLoading(false);
    }
  }, [token]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">💸 Spendings</h2>

      {loading ? (
        <p>Loading spendings...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : spendings.length === 0 ? (
        <p>No spendings recorded yet.</p>
      ) : (
        <ul className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
          {spendings.map((t, i) => (
            <li key={i} className="border p-3 rounded bg-red-50">
              <strong>{t.vendor_name}</strong> — ₹{t.amount} on {t.date}
              {t.notes && <p className="text-sm text-gray-600 mt-1">📝 {t.notes}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
