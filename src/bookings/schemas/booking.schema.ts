
import { z } from 'zod';

const BookingRoomSchema = z.enum(['R301', 'R302', 'R401', 'R402']);

export const CreateBookingSchema = z
  .object({
    room: BookingRoomSchema,
    bookingCode: z.string().trim().min(1).max(20),
    bookedBy: z.string().trim().min(1).max(100),
    date: z.iso.date(),
    startHour: z.number().int().min(8).max(20),
    hours: z.number().int().min(1).max(4),
  })
  .refine((data) => data.startHour + data.hours <= 20, {
    message: 'startHour + hours must not exceed 20',
    path: ['hours'],
  });

export const UpdateBookingSchema = z
  .object({
    room: BookingRoomSchema.optional(),
    bookingCode: z.string().trim().min(1).max(20).optional(),
    bookedBy: z.string().trim().min(1).max(100).optional(),
    date: z.iso.date().optional(),
    startHour: z.number().int().min(8).max(20).optional(),
    hours: z.number().int().min(1).max(4).optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  });

export const QueryBookingsSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
  room: BookingRoomSchema.optional(),
  date: z.iso.date().optional(),
});

export const SearchBookingsSchema = z.object({
  q: z.string().trim().min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;
export type SearchBookingsDto = z.infer<typeof SearchBookingsSchema>;
