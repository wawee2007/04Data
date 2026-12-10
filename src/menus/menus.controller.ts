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

import { MenusService } from './menus.service.js';
import { Menu } from './menus.data.js';

@Controller('v1/menus')
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Get()
  findAll(
    @Query('page') page = '1',
    @Query('limit') limit = '10',
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPrice?: string,
  ) {
    return this.menusService.findAll(
      Number(page),
      Number(limit),
      shop,
      maxPrice,
    );
  }

  @Get('search')
  search(@Query('q') q: string) {
    return this.menusService.search(q);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  @Post()
  create(@Body() body: Omit<Menu, 'id'>) {
    return this.menusService.create(body);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: Partial<Omit<Menu, 'id'>>,
  ) {
    return this.menusService.update(id, body);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.remove(id);
  }
}