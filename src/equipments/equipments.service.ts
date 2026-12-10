
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { equipments, Equipment } from './equipments.data.js';

const MAX_LIMIT = 50;

const VALID_TYPES = ['camera', 'laptop', 'sensor', 'projector'];
const VALID_STATUSES = ['available', 'borrowed', 'repair'];

@Injectable()
export class EquipmentsService {
  // GET: แสดงรายการอุปกรณ์ทั้งหมด พร้อมกรองและแบ่งหน้า
  findAll(
    page = 1,
    limit = 10,
    type?: string,
    status?: string,
  ) {
    if (!Number.isInteger(page) || page < 1) {
      throw new BadRequestException('Invalid page');
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > MAX_LIMIT) {
      throw new BadRequestException('Invalid limit');
    }

    if (type && !VALID_TYPES.includes(type)) {
      throw new BadRequestException('Invalid type');
    }

    if (status && !VALID_STATUSES.includes(status)) {
      throw new BadRequestException('Invalid status');
    }

    let result = [...equipments];

    if (type) {
      result = result.filter((item) => item.type === type);
    }

    if (status) {
      result = result.filter((item) => item.status === status);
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

  // GET: ค้นหาจากชื่ออุปกรณ์
  search(q: string) {
    if (!q || !q.trim()) {
      throw new BadRequestException('Search query is required');
    }

    return equipments.filter((item) =>
      item.name.toLowerCase().includes(q.trim().toLowerCase()),
    );
  }

  // GET: แสดงอุปกรณ์ตาม ID
  findOne(id: number) {
    const equipment = equipments.find((item) => item.id === id);

    if (!equipment) {
      throw new NotFoundException('Equipment not found');
    }

    return equipment;
  }

  // POST: เพิ่มอุปกรณ์
  create(body: Record<string, unknown>) {
    this.validateEquipment(body, true);

    const newEquipment: Equipment = {
      id: Math.max(...equipments.map((item) => item.id)) + 1,
      name: body.name as string,
      type: body.type as Equipment['type'],
      status: body.status as Equipment['status'],
      pricePerDay: body.pricePerDay as number,
      year: body.year as number,
    };

    equipments.push(newEquipment);

    return newEquipment;
  }

  // PATCH: แก้ไขข้อมูลอุปกรณ์บางส่วน
  update(id: number, body: Record<string, unknown>) {
    const equipment = this.findOne(id);

    this.validateEquipment(body, false);

    Object.assign(equipment, body);

    return equipment;
  }

  // DELETE: ลบอุปกรณ์
  remove(id: number) {
    const index = equipments.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new NotFoundException('Equipment not found');
    }

    equipments.splice(index, 1);
  }

  // ตรวจสอบข้อมูลก่อนเพิ่มหรือแก้ไข
  private validateEquipment(
    body: Record<string, unknown>,
    isCreate: boolean,
  ) {
    const allowedFields = [
      'name',
      'type',
      'status',
      'pricePerDay',
      'year',
    ];

    for (const key of Object.keys(body)) {
      if (!allowedFields.includes(key)) {
        throw new BadRequestException(`Invalid field: ${key}`);
      }
    }

    if (isCreate) {
      for (const key of allowedFields) {
        if (!(key in body)) {
          throw new BadRequestException(`${key} is required`);
        }
      }
    }

    if ('name' in body) {
      if (
        typeof body.name !== 'string' ||
        body.name.trim().length < 1 ||
        body.name.length > 120
      ) {
        throw new BadRequestException('Invalid name');
      }
    }

    if ('type' in body) {
      if (
        typeof body.type !== 'string' ||
        !VALID_TYPES.includes(body.type)
      ) {
        throw new BadRequestException('Invalid type');
      }
    }

    if ('status' in body) {
      if (
        typeof body.status !== 'string' ||
        !VALID_STATUSES.includes(body.status)
      ) {
        throw new BadRequestException('Invalid status');
      }
    }

    if ('pricePerDay' in body) {
      if (
        !Number.isInteger(body.pricePerDay) ||
        (body.pricePerDay as number) < 0 ||
        (body.pricePerDay as number) > 5000
      ) {
        throw new BadRequestException('Invalid pricePerDay');
      }
    }

    if ('year' in body) {
      if (
        !Number.isInteger(body.year) ||
        (body.year as number) < 2550 ||
        (body.year as number) > 2569
      ) {
        throw new BadRequestException('Invalid year');
      }
    }
  }
}
