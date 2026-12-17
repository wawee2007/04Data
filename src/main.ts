
import { NestFactory } from '@nestjs/core';
import { VersioningType } from '@nestjs/common';
import { z } from 'zod';

import { AppModule } from './app.module.js';

async function bootstrap() {
  // ตั้งค่าข้อความ Validation เป็นภาษาไทย
  z.config(z.locales.th());

  const app = await NestFactory.create(AppModule);

  // เปิดใช้งาน URI Versioning
  app.enableVersioning({
    type: VersioningType.URI,
  });

  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();
