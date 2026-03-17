import { Repository } from 'typeorm';
import { SystemConfig } from './entities/system-config.entity';
import { AuditLog } from '../audit/entities/audit-log.entity';
import { UpdateConfigDto } from './dto/update-config.dto';
import { QueryAuditLogDto } from './dto/query-audit-log.dto';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface';
export declare class AdminService {
    private readonly configRepository;
    private readonly auditLogRepository;
    constructor(configRepository: Repository<SystemConfig>, auditLogRepository: Repository<AuditLog>);
    getAllConfigs(): Promise<SystemConfig[]>;
    updateConfig(dto: UpdateConfigDto): Promise<SystemConfig>;
    getAuditLogs(query: QueryAuditLogDto): Promise<PaginatedResponse<AuditLog>>;
}
