
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { bookings, Booking } from './bookings.data.js';

@Injectable()
export class BookingsService {
  private readonly bookings = bookings;

  private readonly allowedRooms = [
    'R301',
    'R302',
    'R401',
    'R402',
  ];

  private isValidDate(value: string): boolean {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return false;
    }

    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));

    return (
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
    );
  }

  private validateBooking(data: Partial<Booking>) {
    if (
      data.room !== undefined &&
      !this.allowedRooms.includes(data.room)
    ) {
      throw new BadRequestException('Invalid room');
    }

    if (data.bookedBy !== undefined) {
      if (
        typeof data.bookedBy !== 'string' ||
        data.bookedBy.trim().length < 1 ||
        data.bookedBy.length > 80
      ) {
        throw new BadRequestException('Invalid bookedBy');
      }
    }

    if (data.date !== undefined) {
      if (
        typeof data.date !== 'string' ||
        !this.isValidDate(data.date)
      ) {
        throw new BadRequestException('Invalid date');
      }
    }

    if (data.startHour !== undefined) {
      if (
        !Number.isInteger(data.startHour) ||
        data.startHour < 8 ||
        data.startHour > 18
      ) {
        throw new BadRequestException('Invalid startHour');
      }
    }

    if (data.hours !== undefined) {
      if (
        !Number.isInteger(data.hours) ||
        data.hours < 1 ||
        data.hours > 4
      ) {
        throw new BadRequestException('Invalid hours');
      }
    }
  }

  findAll(
    page: number,
    limit: number,
    room?: string,
    date?: string,
  ) {
    if (
      !Number.isInteger(page) ||
      page < 1 ||
      !Number.isInteger(limit) ||
      limit < 1 ||
      limit > 50
    ) {
      throw new BadRequestException('Invalid page or limit');
    }

    if (
      room !== undefined &&
      !this.allowedRooms.includes(room)
    ) {
      throw new BadRequestException('Invalid room');
    }

    if (date !== undefined && !this.isValidDate(date)) {
      throw new BadRequestException('Invalid date');
    }

    let result = [...this.bookings];

    if (room !== undefined) {
      result = result.filter((booking) => booking.room === room);
    }

    if (date !== undefined) {
      result = result.filter((booking) => booking.date === date);
    }

    const total = result.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;

    return {
      data: result.slice(start, start + limit),
      meta: {
        page,
        limit,
        total,
        totalPages,
      },
    };
  }

  search(q: string) {
    if (!q || !q.trim()) {
      throw new BadRequestException('Search query is required');
    }

    return this.bookings.filter((booking) =>
      booking.bookedBy.toLowerCase().includes(q.toLowerCase()),
    );
  }

  findOne(id: number) {
    const booking = this.bookings.find((item) => item.id === id);

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    return booking;
  }

  create(data: Omit<Booking, 'id'>) {
    this.validateBooking(data);

    if (
      !data.room ||
      !data.bookedBy ||
      !data.date ||
      data.startHour === undefined ||
      data.hours === undefined
    ) {
      throw new BadRequestException('Missing required fields');
    }

    const newBooking: Booking = {
      id: Math.max(0, ...this.bookings.map((item) => item.id)) + 1,
      ...data,
    };

    this.bookings.push(newBooking);

    return newBooking;
  }

  update(id: number, data: Partial<Omit<Booking, 'id'>>) {
    const booking = this.findOne(id);

    this.validateBooking(data);

    Object.assign(booking, data);

    return booking;
  }

  remove(id: number) {
    const index = this.bookings.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new NotFoundException('Booking not found');
    }

    this.bookings.splice(index, 1);
  }
}
