// Аудиторияларды іздеу және сыйымдылығы бойынша сүзгілеу.

export function searchRooms(rooms, query) {
  const normalizedQuery = String(query).toLowerCase();

  return rooms.filter(room =>
    room.name.toLowerCase().includes(normalizedQuery) ||
    String(room.id) === String(query)
  );
}

export function filterByCapacity(rooms, minCapacity) {
  return rooms.filter(room => room.capacity >= minCapacity);
}
