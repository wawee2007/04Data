import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { Menu, menus } from './menus.data.js';

@Injectable()
export class MenusService {
  private readonly menus = menus;

  findAll(page: number, limit: number, shop?: string, maxPrice?: string) {
    if (!Number.isInteger(page) || page < 1) {
      throw new BadRequestException('page must be a positive integer');
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > 50) {
      throw new BadRequestException('limit must be between 1 and 50');
    }

    let result = [...this.menus];

    if (shop) {
      result = result.filter((menu) =>
        menu.shop.toLowerCase().includes(shop.toLowerCase()),
      );
    }

    if (maxPrice !== undefined) {
      const price = Number(maxPrice);

      if (!Number.isInteger(price) || price < 0) {
        throw new BadRequestException('maxPrice must be an integer >= 0');
      }

      result = result.filter((menu) => menu.price <= price);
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
      throw new BadRequestException('q is required');
    }

    const keyword = q.toLowerCase();

    return this.menus.filter(
      (menu) =>
        menu.name.toLowerCase().includes(keyword) ||
        menu.shop.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number) {
    const menu = this.menus.find((item) => item.id === id);

    if (!menu) {
      throw new NotFoundException('Menu not found');
    }

    return menu;
  }

  create(body: Omit<Menu, 'id'>) {
    this.validateMenu(body);

    const newId =
      this.menus.length > 0
        ? Math.max(...this.menus.map((menu) => menu.id)) + 1
        : 1;

    const newMenu: Menu = {
      id: newId,
      ...body,
    };

    this.menus.push(newMenu);
    return newMenu;
  }

  update(id: number, body: Partial<Omit<Menu, 'id'>>) {
    const menu = this.findOne(id);

    this.validateMenu(body, true);

    Object.assign(menu, body);
    return menu;
  }

  remove(id: number) {
    const index = this.menus.findIndex((menu) => menu.id === id);

    if (index === -1) {
      throw new NotFoundException('Menu not found');
    }

    this.menus.splice(index, 1);
  }

  private validateMenu(body: Partial<Omit<Menu, 'id'>>, isUpdate = false) {
    const allowedCategories = ['rice', 'noodle', 'drink', 'dessert'];

    if (!isUpdate) {
      if (
        body.name === undefined ||
        body.shop === undefined ||
        body.category === undefined ||
        body.price === undefined ||
        body.spicyLevel === undefined
      ) {
        throw new BadRequestException('All fields are required');
      }
    }

    if (
      body.name !== undefined &&
      (typeof body.name !== 'string' ||
        body.name.length < 1 ||
        body.name.length > 120)
    ) {
      throw new BadRequestException('name must be 1-120 characters');
    }

    if (
      body.shop !== undefined &&
      (typeof body.shop !== 'string' ||
        body.shop.length < 1 ||
        body.shop.length > 60)
    ) {
      throw new BadRequestException('shop must be 1-60 characters');
    }

    if (
      body.category !== undefined &&
      !allowedCategories.includes(body.category)
    ) {
      throw new BadRequestException('Invalid category');
    }

    if (
      body.price !== undefined &&
      (!Number.isInteger(body.price) || body.price < 10 || body.price > 500)
    ) {
      throw new BadRequestException('price must be an integer between 10 and 500');
    }

    if (
      body.spicyLevel !== undefined &&
      (!Number.isInteger(body.spicyLevel) ||
        body.spicyLevel < 0 ||
        body.spicyLevel > 5)
    ) {
      throw new BadRequestException('spicyLevel must be an integer between 0 and 5');
    }
  }
}