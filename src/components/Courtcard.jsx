function CourtCard({
  court,
  status,
  onClick,
}) {
  return (
    <div
      className={`court-card ${status}`}
      onClick={onClick}
    >
      <h3>{court}</h3>
      <p>{status.toUpperCase()}</p>
    </div>
  );
}



export default CourtCard;