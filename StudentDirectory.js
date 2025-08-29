import { useEffect, useState } from "react";

function StudentDirectory() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch student data from backend
    fetch("http://localhost:5000/api/students")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching students:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading students...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>📘 Student Directory</h1>
      <ul>
        {students.map((student) => (
          <li key={student.id}>
            <strong>{student.name}</strong> (Age: {student.age})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentDirectory;
