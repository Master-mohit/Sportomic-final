import { useState } from "react";
import "./App.css";
import CourtCard from "./components/CourtCard";
import ResultPanel from "./components/ResultPanel";

const courts = [
  "5v5_A",
  "5v5_B",
  "5v5_C",
  "7v7_A",
  "7v7_B",
];

const overlaps = {
  "7v7_A": ["5v5_A", "5v5_B"],
  "7v7_B": ["5v5_B", "5v5_C"],

  "5v5_A": ["7v7_A"],
  "5v5_B": ["7v7_A", "7v7_B"],
  "5v5_C": ["7v7_B"],
};

function App() {
  const [bookings, setBookings] = useState([]);

  const getAvailability = () => {
    const booked = new Set(bookings);
    const blocked = new Set();

    bookings.forEach((court) => {
      overlaps[court]?.forEach((c) => {
        if (!booked.has(c)) {
          blocked.add(c);
        }
      });
    });

    const available = courts.filter(
      (court) =>
        !booked.has(court) &&
        !blocked.has(court)
    );

    return {
      booked: [...booked],
      blocked: [...blocked],
      available,
    };
  };

  const result = getAvailability();

  const handleCourtClick = (court) => {
    if (result.blocked.includes(court)) return;

    setBookings((prev) =>
      prev.includes(court)
        ? prev.filter((c) => c !== court)
        : [...prev, court]
    );
  };

  const getStatus = (court) => {
    if (result.booked.includes(court))
      return "booked";

    if (result.blocked.includes(court))
      return "blocked";

    return "available";
  };

  return (
    <div className="container">
      <h1>Parent Child Arena Booking</h1>

      <div className="court-grid">
        {courts.map((court) => (
          <div
            key={court}
            className={`court-card ${getStatus(
              court
            )}`}
            onClick={() =>
              handleCourtClick(court)
            }
          >
            <h3>{court}</h3>
            <p>{getStatus(court)}</p>
          </div>
        ))}
      </div>

      <div className="result-section">
        <div className="panel">
          <h2>Booked</h2>

          {result.booked.map((court) => (
            <p key={court}>{court}</p>
          ))}
        </div>

        <div className="panel">
          <h2>Blocked</h2>

          {result.blocked.map((court) => (
            <p key={court}>{court}</p>
          ))}
        </div>

        <div className="panel">
          <h2>Available</h2>

          {result.available.map((court) => (
            <p key={court}>{court}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;