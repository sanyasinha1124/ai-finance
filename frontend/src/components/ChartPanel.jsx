// import React from "react";
// import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

// const COLORS = ["#10B981", "#EF4444"]; // green for earnings, red for spendings

// export default function ChartPanel({ transactions }) {
//   const earnings = transactions
//     .filter((tx) => tx.amount > 0)
//     .reduce((sum, tx) => sum + tx.amount, 0);

//   const spendings = transactions
//     .filter((tx) => tx.amount < 0)
//     .reduce((sum, tx) => sum + Math.abs(tx.amount), 0);

//   const data = [
//     { name: "Earnings", value: earnings },
//     { name: "Spendings", value: spendings },
//   ];

//   return (
//     <div className="bg-white p-4 rounded shadow">
//       <h2 className="text-xl font-semibold mb-4">Earnings vs Spendings</h2>
//       <PieChart width={300} height={250}>
//         <Pie
//           data={data}
//           cx="50%"
//           cy="50%"
//           labelLine={false}
//           outerRadius={80}
//           fill="#8884d8"
//           dataKey="value"
//           label={({ name, percent }) =>
//             `${name}: ${(percent * 100).toFixed(0)}%`
//           }
//         >
//           {data.map((entry, index) => (
//             <Cell key={`cell-${index}`} fill={COLORS[index]} />
//           ))}
//         </Pie>
//         <Tooltip />
//         <Legend />
//       </PieChart>
//     </div>
//   );
// }

import React from "react";
import {
  Line,
  Bar,
  Pie,
} from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

export default function ChartPanel({ transactions, darkMode, chartType }) {
  const labels = transactions.map((tx) => tx.date);
  const amounts = transactions.map((tx) => tx.amount);

  const data = {
    labels,
    datasets: [
      {
        label: "Transaction Amount",
        data: amounts,
        backgroundColor: darkMode ? "#60A5FA" : "#3B82F6",
        borderColor: darkMode ? "#93C5FD" : "#2563EB",
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: chartType !== "pie" },
    },
  };

  return (
    <div className="w-full">
      {chartType === "line" && <Line data={data} options={options} />}
      {chartType === "bar" && <Bar data={data} options={options} />}
      {chartType === "pie" && (
        <Pie
          data={{
            labels,
            datasets: [
              {
                data: amounts,
                backgroundColor: [
                  "#3B82F6",
                  "#60A5FA",
                  "#93C5FD",
                  "#BFDBFE",
                  "#DBEAFE",
                ],
              },
            ],
          }}
        />
      )}
    </div>
  );
}
