import { courts, overlaps } from "../data/courts";

export const getAvailability = (bookings) => {11``
  const booked = new Set(bookings);
  const blocked = new Set();

  bookings.forEach((court) => {
    overlaps[court]?.forEach((overlap) => {
      if (!booked.has(overlap)) {
        blocked.add(overlap);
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