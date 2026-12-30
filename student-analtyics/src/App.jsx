import React, { useEffect, useState } from "react";

import Header from "./Components/Header.jsx";
import DashboardCards from "./Components/DashboardCards.jsx";


import DepartmentBarChart from "./Components/DepartmentBarChart.jsx";
import PassFailPieChart from "./Components/PassFailPieChart.jsx";
import SemesterLineChart from "./Components/SemesterLineChart.jsx";
import StudentTable from "./Components/StudentTable.jsx";
import StudentDrilldown from "./Components/StudentDrilldown.jsx";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [department, setDepartment] = useState("All");
  const [semester, setSemester] = useState("All");
  const [drilldown, setDrilldown] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchStudents() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:5000/students",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to fetch student data.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid student data received.");
        }

        setStudents(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchStudents();

    return () => controller.abort();
  }, []);

  const filteredStudents = students.filter(student => {
    return (
      (department === "All" || student.department === department) &&
      (semester === "All" || student.semester === Number(semester))
    );
  });

  const departmentData = ["CSE", "ECE", "IT"]
    .map(dept => {
      const records = filteredStudents.filter(
        student => student.department === dept
      );

      const average = records.length
        ? records.reduce((sum, s) => sum + s.marks, 0) / records.length
        : 0;

      return {
        department: dept,
        average: Number(average.toFixed(2))
      };
    })
    .filter(item => department === "All" || item.department === department);

  const pieData = [
    {
      name: "Pass",
      value: filteredStudents.filter(s => s.status === "Pass").length
    },
    {
      name: "Fail",
      value: filteredStudents.filter(s => s.status === "Fail").length
    }
  ];

  const semesterData = [1, 2, 3, 4]
    .map(sem => {
      const records = filteredStudents.filter(s => s.semester === sem);

      const average = records.length
        ? records.reduce((sum, s) => sum + s.marks, 0) / records.length
        : 0;

      return {
        semester: `Semester ${sem}`,
        semesterNumber: sem,
        average: Number(average.toFixed(2))
      };
    })
    .filter(item =>
      semester === "All" || item.semesterNumber === Number(semester)
    );

  const handleDepartmentSelect = dept => {
    setDrilldown({
      title: `${dept} Department Students`,
      students: filteredStudents.filter(s => s.department === dept)
    });
  };

  const handleStatusSelect = status => {
    setDrilldown({
      title: `${status} Students`,
      students: filteredStudents.filter(s => s.status === status)
    });
  };

  const handleSemesterSelect = sem => {
    const number = Number(sem);

    setDrilldown({
      title: `Semester ${number} Students`,
      students: filteredStudents.filter(s => s.semester === number)
    });
  };

  if (loading) {
    return (
      <div className="state-message">
        <h2>Loading Student Analytics...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-message error">
        <h2>Error Loading Data</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <div className="app">
      <Header />

      <main className="dashboard">

        <div className="filter-section">
          <div>
            <label htmlFor="department">Department</label>
            <select
              id="department"
              value={department}
              onChange={e => {
                setDepartment(e.target.value);
                setDrilldown(null);
              }}
            >
              <option value="All">All Departments</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="IT">IT</option>
            </select>
          </div>

          <div>
            <label htmlFor="semester">Semester</label>
            <select
              id="semester"
              value={semester}
              onChange={e => {
                setSemester(e.target.value);
                setDrilldown(null);
              }}
            >
              <option value="All">All Semesters</option>
              <option value="1">Semester 1</option>
              <option value="2">Semester 2</option>
              <option value="3">Semester 3</option>
              <option value="4">Semester 4</option>
            </select>
          </div>
        </div>

        {students.length === 0 ? (
          <div className="state-message">
            <h2>No Student Records Found</h2>
          </div>
        ) : (
          <>
            <DashboardCards students={filteredStudents} />

            {filteredStudents.length === 0 ? (
              <div className="state-message">
                <h2>No Matching Records</h2>
                <p>Try changing your filters.</p>
              </div>
            ) : (
              <>
                <div className="charts-grid">
                  <DepartmentBarChart
                    data={departmentData}
                    onSelect={handleDepartmentSelect}
                  />

                  <PassFailPieChart
                    data={pieData}
                    onSelect={handleStatusSelect}
                  />

                  <SemesterLineChart
                    data={semesterData}
                    onSelect={handleSemesterSelect}
                  />
                </div>

                {drilldown && (
                  <StudentDrilldown
                    title={drilldown.title}
                    students={drilldown.students}
                    onClose={() => setDrilldown(null)}
                  />
                )}

                <StudentTable students={filteredStudents} />
              </>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
