function StudentCard({ student, onView }) {
  return (
    <div className="student-card">
      <h3>{student.name}</h3>

      <p><b>Register No:</b> {student.regNo}</p>

      <p><b>Department:</b> {student.department}</p>

      <p><b>CGPA:</b> {student.cgpa}</p>

      <p>
        <b>Status:</b> {student.status}
      </p>

      <button onClick={onView}>
        View Details
      </button>
    </div>
  );
}

export default StudentCard;