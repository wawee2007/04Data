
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

import { EquipmentsService } from './equipments.service.js';

@Controller({ path: 'v1/equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  // GET /v1/equipments
  @Get()
  findAll(
    @Query('page') page = '1',
    @Query('limit') limit = '10',
    @Query('type') type?: string,
    @Query('status') status?: string,
  ) {
    return this.equipmentsService.findAll(
      Number(page),
      Number(limit),
      type,
      status,
    );
  }

  // GET /v1/equipments/search?q=camera
  @Get('search')
  search(@Query('q') q: string) {
    return this.equipmentsService.search(q);
  }

  // GET /v1/equipments/1
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  // POST /v1/equipments
  @Post()
  create(@Body() body: Record<string, unknown>) {
    return this.equipmentsService.create(body);
  }

  // PATCH /v1/equipments/1
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: Record<string, unknown>,
  ) {
    return this.equipmentsService.update(id, body);
  }

  // DELETE /v1/equipments/1
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number) {
    this.equipmentsService.remove(id);
  }
}
