
import React from "react";
import StudentCard from "./StudentCard";

function StudentList({ students, onViewDetails }) {
  return (
    <div className="container">
      <h2>Student Records</h2>

      <div className="student-list">
        {students.map((student) => (
          <StudentCard
            key={student.regNo}
            student={student}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>
    </div>
  );
}

export default StudentList;
