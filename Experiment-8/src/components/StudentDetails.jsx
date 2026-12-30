
import React from "react";

function StudentDetails({ student }) {
  return (
    <div className="student-details">
      <p>
        <strong>Name:</strong> {student.name}
      </p>

      <p>
        <strong>Register Number:</strong> {student.regNo}
      </p>

      <p>
        <strong>Department:</strong> {student.department}
      </p>

      <p>
        <strong>CGPA:</strong> {student.cgpa}
      </p>

      <p>
        <strong>Academic Status:</strong> {student.status}
      </p>
    </div>
  );
}

export default StudentDetails;
