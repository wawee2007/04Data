export interface Booking {
  id: number;
  room: 'R301' | 'R302' | 'R401' | 'R402';
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}

export const bookings: Booking[] = [
  {
    id: 1,
    room: 'R301',
    bookedBy: 'สมชาย',
    date: '2026-12-10',
    startHour: 9,
    hours: 2,
  },
  {
    id: 2,
    room: 'R302',
    bookedBy: 'สมหญิง',
    date: '2026-12-10',
    startHour: 13,
    hours: 1,
  },
  {
    id: 3,
    room: 'R401',
    bookedBy: 'วิชัย',
    date: '2026-12-11',
    startHour: 10,
    hours: 3,
  },
  {
    id: 4,
    room: 'R402',
    bookedBy: 'มาลี',
    date: '2026-12-11',
    startHour: 14,
    hours: 2,
  },
  {
    id: 5,
    room: 'R301',
    bookedBy: 'อนันต์',
    date: '2026-12-12',
    startHour: 8,
    hours: 1,
  },
  {
    id: 6,
    room: 'R302',
    bookedBy: 'สุดา',
    date: '2026-12-12',
    startHour: 15,
    hours: 2,
  },
  {
    id: 7,
    room: 'R401',
    bookedBy: 'กมล',
    date: '2026-12-13',
    startHour: 11,
    hours: 4,
  },
  {
    id: 8,
    room: 'R402',
    bookedBy: 'นที',
    date: '2026-12-13',
    startHour: 16,
    hours: 1,
  },
  {
    id: 9,
    room: 'R301',
    bookedBy: 'อรทัย',
    date: '2026-12-14',
    startHour: 10,
    hours: 2,
  },
  {
    id: 10,
    room: 'R302',
    bookedBy: 'ปรีชา',
    date: '2026-12-14',
    startHour: 13,
    hours: 3,
  },
];