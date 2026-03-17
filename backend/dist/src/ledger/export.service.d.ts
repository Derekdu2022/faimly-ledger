import { Repository } from 'typeorm';
import { GiftRecord } from './entities/gift-record.entity';
import { QueryGiftRecordDto } from './dto/query-gift-record.dto';
import { Role } from '../common/enums/role.enum';
export declare class ExportService {
    private readonly giftRecordRepository;
    constructor(giftRecordRepository: Repository<GiftRecord>);
    exportCsv(query: QueryGiftRecordDto, userId: number, role: Role): Promise<Buffer>;
}
