
import React, { useState } from "react";

import Header from "./components/Header";
import StudentList from "./components/StudentList";
import StudentDetails from "./components/StudentDetails";
import Modal from "./components/Modal";

function App() {
  // State for selected student
  const [selectedStudent, setSelectedStudent] = useState(null);

  // State for modal visibility
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Student records
  const students = [
    {
      name: "Rahul Kumar",
      regNo: "230001",
      department: "CSE",
      cgpa: 9.2,
      status: "Excellent"
    },
    {
      name: "Priya Sharma",
      regNo: "230002",
      department: "ECE",
      cgpa: 8.5,
      status: "Good"
    },
    {
      name: "Arjun Reddy",
      regNo: "230003",
      department: "IT",
      cgpa: 7.8,
      status: "Average"
    },
    {
      name: "Sneha Patel",
      regNo: "230004",
      department: "CSE",
      cgpa: 9.5,
      status: "Excellent"
    }
  ];

  // Open modal and select student
  const handleViewDetails = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  // Close modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedStudent(null);
  };

  return (
    <div className="app">

      {/* Application Header */}
      <Header />

      {/* Display Student Records */}
      <StudentList
        students={students}
        onViewDetails={handleViewDetails}
      />

      {/* Student Details Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Student Academic Details"
      >
        {selectedStudent && (
          <StudentDetails student={selectedStudent} />
        )}
      </Modal>

    </div>
  );
}

export default App;
