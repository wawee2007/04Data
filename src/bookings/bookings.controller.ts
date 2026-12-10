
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

import { BookingsService } from './bookings.service.js';
import { Booking } from './bookings.data.js';

@Controller('v1/bookings')
export class BookingsController {
  constructor(
    private readonly bookingsService: BookingsService,
  ) {}

  @Get()
  findAll(
    @Query('page') page = '1',
    @Query('limit') limit = '10',
    @Query('room') room?: string,
    @Query('date') date?: string,
  ) {
    return this.bookingsService.findAll(
      Number(page),
      Number(limit),
      room,
      date,
    );
  }

  @Get('search')
  search(@Query('q') q: string) {
    return this.bookingsService.search(q);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  create(@Body() body: Omit<Booking, 'id'>) {
    return this.bookingsService.create(body);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: Partial<Omit<Booking, 'id'>>,
  ) {
    return this.bookingsService.update(id, body);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.remove(id);
  }
}
