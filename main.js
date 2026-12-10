import { rooms, bookings } from "./data/data.js";
import { searchRooms, filterByCapacity } from "./utils/roomUtils.js";
import {
  createBooking,
  cancelBooking,
  findAvailableRooms
} from "./services/bookingService.js";

console.log("=================================");
console.log(" АУДИТОРИЯЛАРДЫ БРОНДАУ ЖҮЙЕСІ");
console.log("=================================\n");

// 1. Аудиторияны іздеу
console.log("1. 301 аудиториясын іздеу:");
console.log(searchRooms(rooms, "301"));

// 2. Сыйымдылығы бойынша сүзгілеу
console.log("\n2. Сыйымдылығы 30-дан кем емес аудиториялар:");
console.log(filterByCapacity(rooms, 30));

const date = "2026-12-10";

// 3. Уақыт аралықтары қабаттасады
console.log("\n3. 301 аудиториясы, 09:30–10:30:");
let result = createBooking(rooms, bookings, {
  id: 2,
  roomId: 1,
  studentName: "Student 1",
  date,
  startTime: "09:30",
  endTime: "10:30"
});
console.log(result.success ? "Сәтті брондалды" : `Бас тарту: ${result.error}`);

// 4. Алдыңғы брондаудан кейінгі бос уақыт
console.log("\n4. 301 аудиториясы, 11:30–12:00:");
result = createBooking(rooms, bookings, {
  id: 3,
  roomId: 1,
  studentName: "Student 2",
  date,
  startTime: "11:30",
  endTime: "12:00"
});
console.log(result.success ? "Сәтті: жаңа брондау жасалды" : `Бас тарту: ${result.error}`);
console.log("Жаңа брондаулар саны:", result.bookings.length);

// 5. Басқа аудитория
console.log("\n5. 405 аудиториясы, 10:00–11:30:");
result = createBooking(rooms, bookings, {
  id: 4,
  roomId: 2,
  studentName: "Student 3",
  date,
  startTime: "10:00",
  endTime: "11:30"
});
console.log(result.success ? "Сәтті: басқа аудитория брондалды" : `Бас тарту: ${result.error}`);

// 6. Қате уақыт аралығы
console.log("\n6. 301 аудиториясы, 11:00–10:00:");
result = createBooking(rooms, bookings, {
  id: 5,
  roomId: 1,
  studentName: "Student 4",
  date,
  startTime: "11:00",
  endTime: "10:00"
});
console.log(result.success ? "Сәтті брондалды" : `Бас тарту: ${result.error}`);

// 7. Жүйеде жоқ аудитория
console.log("\n7. 999 аудиториясы:");
result = createBooking(rooms, bookings, {
  id: 6,
  roomId: 999,
  studentName: "Student 5",
  date,
  startTime: "10:00",
  endTime: "11:30"
});
console.log(result.success ? "Сәтті брондалды" : `Бас тарту: ${result.error}`);

// Қосымша тапсырма: бос аудиторияларды іздеу
console.log("\n8. 25 орыннан кем емес, 12:00–13:00 аралығындағы бос аудиториялар:");
console.log(findAvailableRooms(
  rooms,
  bookings,
  25,
  date,
  "12:00",
  "13:00",
  filterByCapacity
));

// Қосымша тапсырма: брондауды жою
console.log("\n9. ID=1 брондауын жою:");
const updatedBookings = cancelBooking(bookings, 1);
console.log("Қалған брондаулар:", updatedBookings);

console.log("\n=================================");
console.log(" БАҒДАРЛАМА СӘТТІ АЯҚТАЛДЫ!");
console.log("=================================");
