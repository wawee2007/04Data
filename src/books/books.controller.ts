
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Query,
  Body,
  ParseIntPipe,
  HttpCode,
} from '@nestjs/common';

import { BooksService } from './books.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';

import {
  CreateBookSchema,
  UpdateBookSchema,
  QueryBooksSchema,
  SearchBooksSchema,
  type CreateBookDto,
  type UpdateBookDto,
  type QueryBooksDto,
  type SearchBooksDto,
} from './schemas/book.schema.js';

@Controller({ path: 'books', version: '1' })
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  // GET /v1/books
  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryBooksSchema))
    query: QueryBooksDto,
  ) {
    return this.booksService.findAll(
      query.category,
      query.page,
      query.limit,
    );
  }

  // GET /v1/books/search?q=keyword
  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchBooksSchema))
    query: SearchBooksDto,
  ) {
    return {
      data: this.booksService.search(query.q),
    };
  }

  // GET /v1/books/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.findOne(id);
  }

  // POST /v1/books
  @Post()
  create(
    @Body(new ZodValidationPipe(CreateBookSchema))
    dto: CreateBookDto,
  ) {
    return this.booksService.create(dto);
  }

  // PATCH /v1/books/:id
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateBookSchema))
    dto: UpdateBookDto,
  ) {
    return this.booksService.update(id, dto);
  }

  // DELETE /v1/books/:id
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.booksService.remove(id);
  }
}
