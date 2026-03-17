import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  Request,
  Res,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Response } from 'express';
import { LedgerService } from './ledger.service';
import { ImportService } from './import.service';
import { ExportService } from './export.service';
import { CreateGiftRecordDto } from './dto/create-gift-record.dto';
import { UpdateGiftRecordDto } from './dto/update-gift-record.dto';
import { QueryGiftRecordDto } from './dto/query-gift-record.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@Controller('gift-records')
@Roles(Role.ADMIN, Role.MEMBER)
export class LedgerController {
  constructor(
    private readonly ledgerService: LedgerService,
    private readonly importService: ImportService,
    private readonly exportService: ExportService,
  ) {}

  @Get('export')
  async exportCsv(
    @Query() query: QueryGiftRecordDto,
    @Request() req: any,
    @Res() res: Response,
  ) {
    const buffer = await this.exportService.exportCsv(
      query,
      req.user.userId,
      req.user.role,
    );
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="gift-records.csv"',
    );
    res.send(buffer);
  }

  @Post('import')
  @UseInterceptors(FileInterceptor('file'))
  async importCsv(
    @UploadedFile() file: Express.Multer.File,
    @Request() req: any,
  ) {
    return this.importService.importCsv(file.buffer, req.user.userId);
  }

  @Get()
  findAll(@Query() query: QueryGiftRecordDto, @Request() req: any) {
    return this.ledgerService.findAll(query, req.user.userId, req.user.role);
  }

  @Post()
  create(@Body() dto: CreateGiftRecordDto, @Request() req: any) {
    return this.ledgerService.create(dto, req.user.userId);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateGiftRecordDto,
    @Request() req: any,
  ) {
    return this.ledgerService.update(id, dto, req.user.userId, req.user.role);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  softDelete(@Param('id', ParseIntPipe) id: number, @Request() req: any) {
    return this.ledgerService.softDelete(id, req.user.userId, req.user.role);
  }
}
