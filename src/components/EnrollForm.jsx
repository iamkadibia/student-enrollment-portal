import { useRef, useState } from "react";
import Button from "./Button";

const EnrollForm = ({ tracks, onEnroll }) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [track, setTrack] = useState(tracks[0]);
  const [score, setScore] = useState("");

  const emailRef = useRef();
  const activeRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = emailRef.current.value;
    const isActive = activeRef.current.checked;

    if (!firstName || !lastName) return;
    if (!email.includes("@")) return;
    if (score < 0 || score > 100) return;

    const newStudent = {
      id: crypto.randomUUID(),
      firstName,
      lastName,
      email,
      track,
      score: Number(score),
      isActive,
      avatar: `https://i.pravatar.cc/150?u=${email}`,
    };

    onEnroll(newStudent);

    setFirstName("");
    setLastName("");
    setTrack(tracks[0]);
    setScore("");

    emailRef.current.value = "";
    activeRef.current.checked = false;
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        placeholder="First Name"
      />

      <input
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
        placeholder="Last Name"
      />

      <select value={track} onChange={(e) => setTrack(e.target.value)}>
        {tracks.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>

      <input
        type="number"
        value={score}
        onChange={(e) => setScore(e.target.value)}
        placeholder="Score"
      />

      {/* UNCONTROLLED */}
      <input ref={emailRef} placeholder="Email" />
      <label>
        Active <input type="checkbox" ref={activeRef} />
      </label>

      <p>
        Preview: {firstName} {lastName} — {track} ({score})
      </p>

      <Button title="Enroll" />
    </form>
  );
};

export default EnrollForm;