import { z } from 'zod';

const BookingRoomSchema = z.enum(['R301', 'R302', 'R401', 'R402']);

export const CreateBookingSchema = z.object({
  room: BookingRoomSchema,
  bookedBy: z.string().trim().min(1).max(80),
  date: z.iso.date(),
  startHour: z.number().int().min(8).max(18),
  hours: z.number().int().min(1).max(4),
});

export const UpdateBookingSchema = CreateBookingSchema.partial()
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
