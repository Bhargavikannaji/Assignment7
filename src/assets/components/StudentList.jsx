import StudentCard from "./StudentCard";

function StudentList({ students, onSelect }) {
  return (
    <div className="student-list">

      {students.map((student) => (
        <StudentCard
          key={student.regNo}
          student={student}
          onView={() => onSelect(student)}
        />
      ))}

    </div>
  );
}

export default StudentList;