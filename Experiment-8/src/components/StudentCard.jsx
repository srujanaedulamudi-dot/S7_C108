
import React from "react";

function StudentCard({ student, onViewDetails }) {
  return (
    <div className="student-card">
      <h3>{student.name}</h3>

      <p>
        <strong>Register No:</strong> {student.regNo}
      </p>

      <p>
        <strong>Department:</strong> {student.department}
      </p>

      <p>
        <strong>CGPA:</strong> {student.cgpa}
      </p>

      <button onClick={() => onViewDetails(student)}>
        View Details
      </button>
    </div>
  );
}

export default StudentCard;
