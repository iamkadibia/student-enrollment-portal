const Header = ({ title, studentCount, averageScore }) => {
  return (
    <div>
      <h1>{title}</h1>
      <p>
        {studentCount} Students Enrolled | Class Average: {averageScore}%
      </p>
    </div>
  );
};

export default Header;