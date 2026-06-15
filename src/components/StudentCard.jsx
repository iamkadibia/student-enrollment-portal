const StudentCard = ({
  id,
  firstName,
  lastName,
  email,
  track,
  score,
  isActive,
  avatar,
}) => {
  const getGrade = (score) => {
    if (score >= 80) return "A";
    if (score >= 70) return "B";
    if (score >= 60) return "C";
    if (score >= 50) return "D";
    return "F";
  };

  return (
    <div className={`card ${!isActive ? "inactive" : ""}`}>
      <img src={avatar} alt="avatar" />
      <h3>
        {firstName} {lastName}
      </h3>
      <p>
        {track} · {email}
      </p>
      <p>
        Score: {score} (Grade: {getGrade(score)}){" "}
        {isActive ? "· Active" : "· Inactive"}
      </p>
    </div>
  );
};

export default StudentCard;