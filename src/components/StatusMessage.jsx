const StatusMessage = ({ type }) => {
  return (
    <div>
      {type === "loading" && <p>Loading students...</p>}
      {type === "error" && <p>Failed to load students.</p>}
    </div>
  );
};

export default StatusMessage;
