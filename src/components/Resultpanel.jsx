function ResultPanel({
  title,
  items,
}) {
  return (
    <div className="panel">
      <h2>{title}</h2>

      {items.length === 0 ? (
        <p>No Courts</p>
      ) : (
        <ul>
          {items.map((court) => (
            <li key={court}>
              {court}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ResultPanel;