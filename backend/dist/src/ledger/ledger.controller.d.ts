import type { Response } from 'express';
import { LedgerService } from './ledger.service';
import { ImportService } from './import.service';
import { ExportService } from './export.service';
import { CreateGiftRecordDto } from './dto/create-gift-record.dto';
import { UpdateGiftRecordDto } from './dto/update-gift-record.dto';
import { QueryGiftRecordDto } from './dto/query-gift-record.dto';
export declare class LedgerController {
    private readonly ledgerService;
    private readonly importService;
    private readonly exportService;
    constructor(ledgerService: LedgerService, importService: ImportService, exportService: ExportService);
    exportCsv(query: QueryGiftRecordDto, req: any, res: Response): Promise<void>;
    importCsv(file: Express.Multer.File, req: any): Promise<import("./import.service").ImportResult>;
    findAll(query: QueryGiftRecordDto, req: any): Promise<import("../common").PaginatedResponse<import("./entities/gift-record.entity").GiftRecord>>;
    create(dto: CreateGiftRecordDto, req: any): Promise<import("./entities/gift-record.entity").GiftRecord>;
    update(id: number, dto: UpdateGiftRecordDto, req: any): Promise<import("./entities/gift-record.entity").GiftRecord>;
    softDelete(id: number, req: any): Promise<void>;
}
