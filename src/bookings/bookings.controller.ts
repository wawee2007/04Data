
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { BookingsService } from './bookings.service.js';

import {
  CreateBookingSchema,
  QueryBookingsSchema,
  SearchBookingsSchema,
  UpdateBookingSchema,
  type CreateBookingDto,
  type QueryBookingsDto,
  type SearchBookingsDto,
  type UpdateBookingDto,
} from './schemas/booking.schema.js';

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(
    private readonly bookingsService: BookingsService,
  ) {}

  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryBookingsSchema))
    query: QueryBookingsDto,
  ) {
    return this.bookingsService.findAll(
      query.page,
      query.limit,
      query.room,
      query.date,
    );
  }//อ่านข้อมูลทั้งหมดของการจอง โดยสามารถกรองข้อมูลตามหน้า (page), จำนวนรายการต่อหน้า (limit), ห้อง (room), และวันที่ (date) ได้

  @Get('search')
  async search(
    @Query(new ZodValidationPipe(SearchBookingsSchema))
    query: SearchBookingsDto,
  ) {
    return {
      data: await this.bookingsService.search(query.q),
    };
  }

  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  create(
    @Body(new ZodValidationPipe(CreateBookingSchema))
    dto: CreateBookingDto,
  ) {
    return this.bookingsService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateBookingSchema))
    dto: UpdateBookingDto,
  ) {
    return this.bookingsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    return this.bookingsService.remove(id);
  }
}//เมื่อลบข้อมูลการจองแล้ว จะส่งสถานะ HTTP 204 (No Content) กลับไปยังผู้เรียก
