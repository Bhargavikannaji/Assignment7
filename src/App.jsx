import { useState } from "react";

import Header from "./assets/components/Header";
import StudentList from "./assets/components/StudentList";
import StudentDetails from "./assets/components/StudentDetails";
import Modal from "./assets/components/Modal";

function App() {

  const [students] = useState([
    {
      name: "Rahul Kumar",
      regNo: "101",
      department: "Computer Science",
      cgpa: 9.2,
      status: "Excellent"
    },

    {
      name: "Priya Sharma",
      regNo: "102",
      department: "Information Technology",
      cgpa: 8.7,
      status: "Good"
    },

    {
      name: "Arjun Reddy",
      regNo: "103",
      department: "Electronics",
      cgpa: 7.5,
      status: "Average"
    },

    {
      name: "Sneha Patel",
      regNo: "104",
      department: "Computer Science",
      cgpa: 9.5,
      status: "Excellent"
    },

    {
      name: "Kiran Kumar",
      regNo: "105",
      department: "Mechanical",
      cgpa: 6.8,
      status: "Needs Improvement"
    }
  ]);

  const [selectedStudent, setSelectedStudent] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleSelect(student) {
    setSelectedStudent(student);
    setIsModalOpen(true);
  }

  function handleClose() {
    setIsModalOpen(false);
    setSelectedStudent(null);
  }

  return (
    <div>

      <Header />

      <main className="container">

        <h2>Student Records</h2>

        <StudentList
          students={students}
          onSelect={handleSelect}
        />

      </main>

      <Modal
        isOpen={isModalOpen}
        onClose={handleClose}
      >

        <StudentDetails
          student={selectedStudent}
          onClose={handleClose}
        />

      </Modal>

    </div>
  );
}

export default App;