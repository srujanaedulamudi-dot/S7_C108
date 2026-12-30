
import React from "react";

function StudentDrilldown({ students, title, onClose }) {
  return (
    <div className="drilldown">
      <div className="drilldown-header">
        <h3>{title}</h3>
        <button onClick={onClose}>Close</button>
      </div>

      {students.length === 0 ? (
        <p>No matching records.</p>
      ) : (
        students.map(student => (
          <div className="drilldown-item" key={student.id}>
            <strong>{student.name}</strong>
            <span>{student.regNo}</span>
            <span>{student.department}</span>
            <span>Semester {student.semester}</span>
            <span>{student.marks} marks</span>
            <span>{student.status}</span>
          </div>
        ))
      )}
    </div>
  );
}

export default StudentDrilldown;
