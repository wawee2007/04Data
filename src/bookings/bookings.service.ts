
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';//ตัวกลางที่ใช้เชื่อมกับฐานข้อมูล MySQL ผ่าน Prisma
import type {
  CreateBookingDto,
  UpdateBookingDto,
} from './schemas/booking.schema.js';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}//จัดการข้อมูลการจอง โดยใช้ PrismaService เพื่อเข้าถึงฐานข้อมูล

  private readonly allowedRooms = [
    'R301',
    'R302',
    'R401',
    'R402',
  ];

  private isValidDate(value: string): boolean {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return false;
    }//ตรวจสอบรูปแบบของวันที่ว่าตรงตามรูปแบบ YYYY-MM-DD หรือไม่ หากไม่ตรงจะส่งค่ากลับเป็น false

    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));

    return (
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
    );//ตรวจสอบว่าค่าปี เดือน และวันที่ได้จาก Date ตรงกับค่าที่ส่งเข้ามาหรือไม่ หากตรงจะส่งค่ากลับเป็น true
  }

  private validateBooking(data: {
    room?: string;
    bookingCode?: string;
    bookedBy?: string;
    date?: string;
    startHour?: number;
    hours?: number;//ตรวจสอบความถูกต้องของข้อมูลการจองที่ส่งเข้ามา โดยตรวจสอบค่าของห้อง รหัสการจอง ชื่อผู้จอง วันที่ ชั่วโมงเริ่มต้น และจำนวนชั่วโมง 
    //หากไม่ถูกต้องจะส่งข้อผิดพลาด BadRequestException กลับไป
  }) {
    if (
      data.room !== undefined &&
      !this.allowedRooms.includes(data.room)
    ) {
      throw new BadRequestException('Invalid room');
    }//ตรวจสอบว่าห้องที่ส่งเข้ามาอยู่ในรายการห้องที่อนุญาตหรือไม่ หากไม่อยู่จะส่งข้อผิดพลาด BadRequestException กลับไป

    if (
      data.bookingCode !== undefined &&
      (!data.bookingCode.trim() || data.bookingCode.length > 20)
    ) {
      throw new BadRequestException('Invalid bookingCode');
    }//ตรวจสอบว่ารหัสการจองที่ส่งเข้ามาไม่ว่างและมีความยาวไม่เกิน 20 ตัวอักษร หากไม่ตรงตามเงื่อนไขจะส่งข้อผิดพลาด BadRequestException กลับไป

    if (
      data.bookedBy !== undefined &&
      (!data.bookedBy.trim() || data.bookedBy.length > 100)
    ) {
      throw new BadRequestException('Invalid bookedBy');
    }//ตรวจสอบว่าชื่อผู้จองที่ส่งเข้ามาไม่ว่างและมีความยาวไม่เกิน 100 ตัวอักษร หากไม่ตรงตามเงื่อนไขจะส่งข้อผิดพลาด BadRequestException กลับไป

    if (
      data.date !== undefined &&
      !this.isValidDate(data.date)
    ) {
      throw new BadRequestException('Invalid date');
    }//ตรวจสอบว่าค่าวันที่ที่ส่งเข้ามาตรงตามรูปแบบ YYYY-MM-DD หรือไม่ หากไม่ตรงจะส่งข้อผิดพลาด BadRequestException กลับไป

    if (
      data.startHour !== undefined &&
      (!Number.isInteger(data.startHour) ||
        data.startHour < 8 ||
        data.startHour > 20)
    ) {
      throw new BadRequestException('Invalid startHour');
    }//ตรวจสอบว่าชั่วโมงเริ่มต้นที่ส่งเข้ามาเป็นจำนวนเต็มและอยู่ในช่วง 8 ถึง 20 หรือไม่ หากไม่ตรงตามเงื่อนไขจะส่งข้อผิดพลาด BadRequestException กลับไป

    if (
      data.hours !== undefined &&
      (!Number.isInteger(data.hours) ||
        data.hours < 1 ||
        data.hours > 4)
    ) {
      throw new BadRequestException('Invalid hours');
    }
  }

  private validateEndHour(startHour: number, hours: number) {
    if (startHour + hours > 20) {
      throw new BadRequestException(
        'startHour + hours must not exceed 20',
      );//ตรวจสอบว่าชั่วโมงเริ่มต้นบวกกับจำนวนชั่วโมงที่จองไม่เกิน 20 หรือไม่ หากเกินจะส่งข้อผิดพลาด BadRequestException กลับไป
    }
  }

  private handlePrismaError(error: unknown): never {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 'P2002'
    ) {
      throw new ConflictException({
        message: 'bookingCode already exists',
        field: 'bookingCode',
      });//ตรวจสอบว่าข้อผิดพลาดที่เกิดขึ้นเป็นข้อผิดพลาดที่เกี่ยวข้องกับการซ้ำของ bookingCode หรือไม่ หากใช่จะส่งข้อผิดพลาด ConflictException กลับไป
    }

    throw error;
  }

  async findAll(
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

    this.validateBooking({ room, date });

    const where: { room?: string; date?: string } = {};

    if (room !== undefined) where.room = room;
    if (date !== undefined) where.date = date;

    const [data, total] = await Promise.all([
      this.prisma.booking.findMany({
        where,
        orderBy: { id: 'asc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.booking.count({ where }),
    ]);//ดึงข้อมูลการจองจากฐานข้อมูล โดยสามารถกรองข้อมูลตามห้องและวันที่ได้ และนับจำนวนรายการทั้งหมดที่ตรงกับเงื่อนไขการกรอง

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };//ส่งกลับข้อมูลการจองพร้อมกับข้อมูลเมตาที่เกี่ยวข้อง เช่น หน้า จำนวนรายการต่อหน้า จำนวนรายการทั้งหมด และจำนวนหน้าทั้งหมด
  }

  async search(q: string) {
    if (!q || !q.trim()) {
      throw new BadRequestException('Search query is required');
    }

    return this.prisma.booking.findMany({
      where: {
        bookedBy: {
          contains: q.trim(),
        },
      },
      orderBy: { id: 'asc' },
    });//ค้นหาข้อมูลการจองจากฐานข้อมูล โดยกรองข้อมูลตามชื่อผู้จองที่มีคำค้น (q) อยู่ในนั้น หากไม่มีคำค้นจะส่งข้อผิดพลาด BadRequestException กลับไป
  }

  async findOne(id: number) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }//ตรวจสอบว่ามีข้อมูลการจองที่ตรงกับ ID ที่ระบุหรือไม่ หากไม่มีจะส่งข้อผิดพลาด NotFoundException กลับไป

    return booking;//ส่งกลับข้อมูลการจองที่ตรงกับ ID ที่ระบุ
  }

  async create(data: CreateBookingDto) {
    this.validateBooking(data);
    this.validateEndHour(data.startHour, data.hours);

    try {
      return await this.prisma.booking.create({
        data,
      });
    } catch (error) {
      this.handlePrismaError(error);
    }
  }

  async update(id: number, data: UpdateBookingDto) {
    const booking = await this.findOne(id);

    this.validateBooking(data);

    const startHour = data.startHour ?? booking.startHour;
    const hours = data.hours ?? booking.hours;

    this.validateEndHour(startHour, hours);

    try {
      return await this.prisma.booking.update({
        where: { id },
        data,
      });//อัปเดตข้อมูลการจองตาม ID ที่ระบุ โดยตรวจสอบว่ามีข้อมูลการจองนั้นอยู่หรือไม่ 
      //หากไม่มีจะส่งข้อผิดพลาด NotFoundException กลับไป และตรวจสอบความถูกต้องของข้อมูลที่ส่งเข้ามาก่อนทำการอัปเดต
    } catch (error) {
      this.handlePrismaError(error);
    }
  }//ลบข้อมูลการจองตาม ID ที่ระบุ โดยตรวจสอบว่ามีข้อมูลการจองนั้นอยู่หรือไม่ หากไม่มีจะส่งข้อผิดพลาด NotFoundException กลับไป

  async remove(id: number): Promise<void> {
    await this.findOne(id);

    await this.prisma.booking.delete({
      where: { id },
    });//ลบข้อมูลการจองตาม ID ที่ระบุ โดยตรวจสอบว่ามีข้อมูลการจองนั้นอยู่หรือไม่ หากไม่มีจะส่งข้อผิดพลาด NotFoundException กลับไป
  }
}
