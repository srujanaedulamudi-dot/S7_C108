
import React from "react";
import {
  LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

function SemesterLineChart({ data, onSelect }) {
  return (
    <div className="chart-card">
      <h3>Semester-wise Performance Trends</h3>

      {data.length === 0 ? (
        <p>No data available.</p>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <LineChart
            data={data}
            onClick={event => {
              const semester = event?.activePayload?.[0]?.payload?.semesterNumber;
              if (semester !== undefined) onSelect(semester);
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="semester" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="average"
              stroke="#8b5cf6"
              strokeWidth={3}
              dot={{ r: 5 }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default SemesterLineChart;
