// Брондау логикасы: қолжетімділікті тексеру, брондау және жою.

function toMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function isRoomAvailable(bookings, candidate) {
  const newStart = toMinutes(candidate.startTime);
  const newEnd = toMinutes(candidate.endTime);

  return !bookings.some(booking => {
    if (
      booking.roomId !== candidate.roomId ||
      booking.date !== candidate.date
    ) {
      return false;
    }

    const oldStart = toMinutes(booking.startTime);
    const oldEnd = toMinutes(booking.endTime);

    // Шекаралары түйісетін интервалдарға рұқсат етіледі.
    return newStart < oldEnd && newEnd > oldStart;
  });
}

export function createBooking(rooms, bookings, candidate) {
  const roomExists = rooms.some(room => room.id === candidate.roomId);

  if (!roomExists) {
    return {
      success: false,
      bookings,
      error: "Аудитория табылмады"
    };
  }

  if (toMinutes(candidate.startTime) >= toMinutes(candidate.endTime)) {
    return {
      success: false,
      bookings,
      error: "Уақыт аралығы дұрыс емес"
    };
  }

  const idExists = bookings.some(booking => booking.id === candidate.id);

  if (idExists) {
    return {
      success: false,
      bookings,
      error: "Брондау ID қайталанады"
    };
  }

  if (!isRoomAvailable(bookings, candidate)) {
    return {
      success: false,
      bookings,
      error: "Уақыт аралықтары қабаттасады"
    };
  }

  return {
    success: true,
    bookings: [...bookings, candidate],
    error: null
  };
}

export function cancelBooking(bookings, id) {
  const exists = bookings.some(booking => booking.id === id);

  if (!exists) {
    return bookings;
  }

  return bookings.filter(booking => booking.id !== id);
}

export function findAvailableRooms(
  rooms,
  bookings,
  minCapacity,
  date,
  startTime,
  endTime,
  filterByCapacity
) {
  if (toMinutes(startTime) >= toMinutes(endTime)) {
    return [];
  }

  const suitableRooms = filterByCapacity(rooms, minCapacity);

  return suitableRooms.filter(room =>
    isRoomAvailable(bookings, {
      roomId: room.id,
      date,
      startTime,
      endTime
    })
  );
}
