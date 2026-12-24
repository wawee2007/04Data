
import {
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';
//Pipe มีไว้ตรวจสอบและแปลงข้อมูลก่อนส่งเข้า Controller ว่าข้อมูลที่ส่งมาถูกต้องตาม schema หรือไม่
//Pipe ส่งข้อมูลไปตรวจด้วย Zod Schema
import { ZodType } from 'zod';

@Injectable()
export class ZodValidationPipe implements PipeTransform {
  constructor(private schema: ZodType) {}

  transform(value: unknown) {
    const result = this.schema.safeParse(value);

    if (!result.success) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'Validation failed',
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        })),
      });
    }//ไว้ตรวจสอบความถูกต้องของข้อมูลที่ส่งเข้ามาในคำขอ (request) โดยใช้ Zod schema ที่กำหนดไว้ หากข้อมูลไม่ถูกต้อง จะโยนข้อผิดพลาด 
    //BadRequestException พร้อมรายละเอียดของข้อผิดพลาด

    return result.data;
  }
}//ตัวกลางที่นำข้อมูลไปตรวจschemaก่อนส่งเข้าController
//ถ้าข้อมูลไม่ผ่านมันก้จะส่งError 400กลับไปให้ผู้ใช้