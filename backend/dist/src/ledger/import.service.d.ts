import { Repository } from 'typeorm';
import { GiftRecord } from './entities/gift-record.entity';
export interface ImportResult {
    successCount: number;
    failCount: number;
    failures: {
        row: number;
        reason: string;
    }[];
}
export declare class ImportService {
    private readonly giftRecordRepository;
    constructor(giftRecordRepository: Repository<GiftRecord>);
    importCsv(fileBuffer: Buffer, userId: number): Promise<ImportResult>;
}
