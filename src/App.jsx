import { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import StudentList from "./components/StudentList";
import EnrollForm from "./components/EnrollForm";
import StatusMessage from "./components/StatusMessage";
import Button from "./components/Button";
import ClassButton from "./components/ClassButton";

const TRACKS = ["Frontend", "Backend", "Mobile", "Data"];

const SEED_STUDENTS = [
  {
    id: "seed-1",
    firstName: "Amara",
    lastName: "Johnson",
    email: "amara@kodecamp.dev",
    track: "Frontend",
    score: 92,
    isActive: true,
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    id: "seed-2",
    firstName: "Chidi",
    lastName: "Okafor",
    email: "chidi@kodecamp.dev",
    track: "Backend",
    score: 67,
    isActive: false,
    avatar: "https://i.pravatar.cc/150?img=3",
  },
];

const App = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getGrade = (score) => {
    if (score >= 80) return "A";
    if (score >= 70) return "B";
    if (score >= 60) return "C";
    if (score >= 50) return "D";
    return "F";
  };

  const getAverage = (list) =>
    list.length
      ? (list.reduce((sum, s) => sum + s.score, 0) / list.length).toFixed(1)
      : 0;

  const fetchStudents = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("https://randomuser.me/api/?results=6&nat=us,gb");

      if (!res.ok) throw new Error("Failed to fetch");

      const data = await res.json();

      const mapped = data.results.map((user, i) => ({
        id: user.login.uuid,
        firstName: user.name.first,
        lastName: user.name.last,
        email: user.email,
        avatar: user.picture.thumbnail,
        track: TRACKS[i % TRACKS.length],
        score: Math.floor(Math.random() * 60) + 40,
        isActive: true,
      }));

      setStudents([...SEED_STUDENTS, ...mapped]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleEnroll = (newStudent) => {
    setStudents((prev) => [newStudent, ...prev]);
  };

  return (
    <div className="container">
      <Header
        title="KodeCamp 6.0 — Enrollment Portal"
        studentCount={students.length}
        averageScore={getAverage(students)}
      />

      <EnrollForm tracks={TRACKS} onEnroll={handleEnroll} />

      {loading && <StatusMessage type="loading" />}
      {error && <StatusMessage type="error" />}

      {!loading && !error && (
        <StudentList students={students} title="Student Roster">
          <p>End of roster — {students.length} total</p>
        </StudentList>
      )}

      <ClassButton title="Refresh" onClick={fetchStudents} />
    </div>
  );
};

export default App;
