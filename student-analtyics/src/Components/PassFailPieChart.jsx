
import React from "react";
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer
} from "recharts";

function PassFailPieChart({ data, onSelect }) {
  const colors = ["#16a34a", "#ef4444"];

  return (
    <div className="chart-card">
      <h3>Pass / Fail Distribution</h3>

      {data.every(item => item.value === 0) ? (
        <p>No data available.</p>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label
              onClick={entry => onSelect(entry.name)}
            >
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={colors[index]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default PassFailPieChart;
