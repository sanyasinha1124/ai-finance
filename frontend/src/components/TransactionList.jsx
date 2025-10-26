// import React from "react";

// export default function TransactionList({ transactions }) {
//   return (
//     <div>
//       <h2 className="text-lg font-bold mb-4">Transactions</h2>
//       {transactions.length === 0 ? (
//         <p className="text-gray-500">No transactions yet.</p>
//       ) : (
//         <div className="space-y-3 max-h-[500px] overflow-y-auto">
//           {transactions.map((tx, index) => (
//             <div
//               key={index}
//               className="border p-3 rounded shadow-sm bg-gray-50"
//             >
//               <div className="font-semibold">{tx.vendor}</div>
//               <div className="text-sm text-gray-700">
//                 ₹{tx.amount} on {tx.date}
//               </div>
//               <div className="text-xs text-gray-500">
//                 Category: {tx.category} | Source: {tx.source}
//               </div>
//               {tx.notes && (
//                 <div className="text-sm text-gray-600 mt-1">{tx.notes}</div>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
import React from "react";

export default function TransactionList({ transactions }) {
  if (transactions.length === 0) {
    return <p className="text-gray-500 mt-4">No transactions saved yet.</p>;
  }

  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold mb-4 text-blue-700">
        💰 Saved Transactions
      </h2>
      <ul className="space-y-4">
        {transactions.map((txn, index) => (
          <li key={index} className="border rounded p-4 shadow-sm bg-white">
            <p>
              <strong>Vendor:</strong> {txn.name}
            </p>
            <p>
              <strong>Amount:</strong> ₹{Math.abs(txn.amount)} ({txn.type})
            </p>
            <p>
              <strong>Date:</strong> {txn.date}
            </p>
            <p>
              <strong>Category:</strong> {txn.category || "—"}
            </p>
            <p>
              <strong>Notes:</strong> {txn.notes || "—"}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
