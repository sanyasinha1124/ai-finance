// import React, { useState } from "react";
// import TransactionList from "../components/TransactionList";
// import ChartPanel from "../components/ChartPanel";

// export default function Dashboard({ transactions }) {
//   const [darkMode, setDarkMode] = useState(false);
//   const [chartType, setChartType] = useState("line");

//   const theme = darkMode
//     ? {
//         bg: "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white",
//         card: "bg-gray-800 border-gray-600 text-blue-300",
//         heading: "text-blue-400",
//       }
//     : {
//         bg: "bg-gradient-to-br from-blue-100 via-white to-blue-200 text-gray-900",
//         card: "bg-blue-50 border-blue-200 text-blue-800",
//         heading: "text-blue-700",
//       };

//   // Summary calculations
//   const totalSpending = transactions
//     .filter((t) => t.type === "spending")
//     .reduce((sum, t) => sum + Math.abs(t.amount), 0);

//   const totalEarning = transactions
//     .filter((t) => t.type === "earning")
//     .reduce((sum, t) => sum + Math.abs(t.amount), 0);

//   const balance = totalEarning - totalSpending;

//   return (
//     <div className={`min-h-screen ${theme.bg} p-6 transition-all duration-500`}>
//       <div className="flex justify-between items-center mb-6">
//         <h1 className={`text-4xl font-bold ${theme.heading}`}>
//           💼 Finance Dashboard
//         </h1>
//         <button
//           onClick={() => setDarkMode(!darkMode)}
//           className="px-4 py-2 rounded-full bg-indigo-600 text-white shadow hover:bg-indigo-700 transition"
//         >
//           {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
//         </button>
//       </div>

//       {/* Hero Image */}
//       <div className="flex justify-center mb-8">
//         <img
//           src="https://img.freepik.com/premium-vector/flat-business-people-analyzing-monitoring-financial-investment-report-dashboard-monitor-concept-outline-design-style-minimal-vector-illustration_269730-1817.jpg?w=2000"
//           alt="Finance dashboard illustration"
//           className="w-full max-w-4xl rounded-xl shadow-lg"
//         />
//       </div>

//       <div className="flex flex-col md:flex-row gap-6">
//         {/* Left Panel */}
//         <div className={`md:w-2/3 rounded-xl shadow-md p-6 border ${theme.card}`}>
//           <h2 className="text-2xl font-semibold mb-4">📈 Spending Overview</h2>

//           {/* Summary */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//             <div className="p-4 rounded bg-opacity-10 bg-green-500">
//               <p className="font-semibold">Total Earnings</p>
//               <p className="text-lg font-bold">₹{totalEarning.toFixed(2)}</p>
//             </div>
//             <div className="p-4 rounded bg-opacity-10 bg-red-500">
//               <p className="font-semibold">Total Spending</p>
//               <p className="text-lg font-bold">₹{totalSpending.toFixed(2)}</p>
//             </div>
//             <div className="p-4 rounded bg-opacity-10 bg-blue-500">
//               <p className="font-semibold">Balance</p>
//               <p className="text-lg font-bold">₹{balance.toFixed(2)}</p>
//             </div>
//           </div>

//           {/* Chart Type Selector */}
//           <div className="mb-4">
//             <label className="block mb-2 font-medium">Select Chart Type:</label>
//             <select
//               value={chartType}
//               onChange={(e) => setChartType(e.target.value)}
//               className="p-2 rounded border bg-white text-black"
//             >
//               <option value="line">Line Chart</option>
//               <option value="bar">Bar Chart</option>
//               <option value="pie">Pie Chart</option>
//             </select>
//           </div>

//           <ChartPanel
//             transactions={transactions}
//             darkMode={darkMode}
//             chartType={chartType}
//           />
//         </div>

//         {/* Right Panel */}
//         <div className={`md:w-1/3 rounded-xl shadow-md p-6 border ${theme.card} h-fit`}>
//           <h2 className="text-2xl font-semibold mb-4">💰 Recent Transactions</h2>
//           {transactions.length === 0 ? (
//             <p className="text-sm text-gray-500">No transactions recorded yet.</p>
//           ) : (
//             <TransactionList transactions={transactions} darkMode={darkMode} />
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import TransactionList from "../components/TransactionList";
import ChartPanel from "../components/ChartPanel";

export default function Dashboard({ transactions }) {
  const [darkMode, setDarkMode] = useState(false);
  const [chartType, setChartType] = useState("line");

  const theme = darkMode
    ? {
        bg: "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white",
        card: "bg-gray-800 border-gray-600 text-blue-300",
        heading: "text-blue-400",
      }
    : {
        bg: "bg-gradient-to-br from-blue-100 via-white to-blue-200 text-gray-900",
        card: "bg-blue-50 border-blue-200 text-blue-800",
        heading: "text-blue-700",
      };

  // Summary calculations
  const earnings = transactions.filter((t) => t.type === "earning");
  const spendings = transactions.filter((t) => t.type === "spending");

  const totalEarning = earnings.reduce((sum, t) => sum + Math.abs(t.amount), 0);
  const totalSpending = spendings.reduce(
    (sum, t) => sum + Math.abs(t.amount),
    0
  );
  const balance = totalEarning - totalSpending;

  // Recent transactions (limit to 5 each)
  const recentEarnings = earnings.slice(-5).reverse();
  const recentSpendings = spendings.slice(-5).reverse();

  return (
    <div className={`min-h-screen ${theme.bg} p-6 transition-all duration-500`}>
      <div className="flex justify-between items-center mb-6">
        <h1 className={`text-4xl font-bold ${theme.heading}`}>
          💼 Finance Dashboard
        </h1>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 rounded-full bg-indigo-600 text-white shadow hover:bg-indigo-700 transition"
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      {/* Hero Image */}
      <div className="flex justify-center mb-8">
        <img
          src="https://img.freepik.com/premium-vector/flat-business-people-analyzing-monitoring-financial-investment-report-dashboard-monitor-concept-outline-design-style-minimal-vector-illustration_269730-1817.jpg?w=2000"
          alt="Finance dashboard illustration"
          className="w-full max-w-4xl rounded-xl shadow-lg"
        />
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Left Panel */}
        <div
          className={`md:w-2/3 rounded-xl shadow-md p-6 border ${theme.card}`}
        >
          <h2 className="text-2xl font-semibold mb-4">📈 Spending Overview</h2>

          {/* Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded bg-opacity-10 bg-green-500">
              <p className="font-semibold">Total Earnings</p>
              <p className="text-lg font-bold">₹{totalEarning.toFixed(2)}</p>
            </div>
            <div className="p-4 rounded bg-opacity-10 bg-red-500">
              <p className="font-semibold">Total Spending</p>
              <p className="text-lg font-bold">₹{totalSpending.toFixed(2)}</p>
            </div>
            <div className="p-4 rounded bg-opacity-10 bg-blue-500">
              <p className="font-semibold">Balance</p>
              <p className="text-lg font-bold">₹{balance.toFixed(2)}</p>
            </div>
          </div>

          {/* Chart Type Selector */}
          <div className="mb-4">
            <label className="block mb-2 font-medium">Select Chart Type:</label>
            <select
              value={chartType}
              onChange={(e) => setChartType(e.target.value)}
              className="p-2 rounded border bg-white text-black"
            >
              <option value="line">Line Chart</option>
              <option value="bar">Bar Chart</option>
              <option value="pie">Pie Chart</option>
            </select>
          </div>

          <ChartPanel
            transactions={transactions}
            darkMode={darkMode}
            chartType={chartType}
          />
        </div>

        {/* Right Panel */}
        <div
          className={`md:w-1/3 rounded-xl shadow-md p-6 border ${theme.card} h-fit`}
        >
          <h2 className="text-2xl font-semibold mb-4">
            💰 Recent Transactions
          </h2>

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">🟢 Earnings</h3>
            {recentEarnings.length === 0 ? (
              <p className="text-sm text-gray-500">No earnings recorded yet.</p>
            ) : (
              <TransactionList
                transactions={recentEarnings}
                darkMode={darkMode}
              />
            )}
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">🔴 Spendings</h3>
            {recentSpendings.length === 0 ? (
              <p className="text-sm text-gray-500">
                No spendings recorded yet.
              </p>
            ) : (
              <TransactionList
                transactions={recentSpendings}
                darkMode={darkMode}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
