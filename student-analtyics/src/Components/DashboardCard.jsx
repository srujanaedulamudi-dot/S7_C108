
import React from "react";

function DashboardCards({ students }) {
  const total = students.length;

  const average = total
    ? (students.reduce((sum, s) => sum + s.marks, 0) / total).toFixed(1)
    : "0.0";

  const passed = students.filter(s => s.status === "Pass").length;
  const failed = students.filter(s => s.status === "Fail").length;

  const cards = [
    { title: "Total Students", value: total, color: "blue" },
    { title: "Average Marks", value: average, color: "purple" },
    { title: "Passed Students", value: passed, color: "green" },
    { title: "Failed Students", value: failed, color: "red" }
  ];

  return (
    <div className="dashboard-cards">
      {cards.map(card => (
        <div className={`stat-card ${card.color}`} key={card.title}>
          <h3>{card.title}</h3>
          <h2>{card.value}</h2>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;
