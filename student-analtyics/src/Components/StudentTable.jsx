
import React from "react";

function StudentTable({ students }) {
  return (
    <div className="table-card">
      <h3>Student Performance Records</h3>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Register Number</th>
              <th>Department</th>
              <th>Semester</th>
              <th>Marks</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {students.map(student => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.regNo}</td>
                <td>{student.department}</td>
                <td>{student.semester}</td>
                <td>{student.marks}</td>
                <td>
                  <span className={student.status === "Pass" ? "pass" : "fail"}>
                    {student.status}
                  </span>
                </td>
              </tr>
            ))}

            {students.length === 0 && (
              <tr>
                <td colSpan="6">No student records found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentTable;
