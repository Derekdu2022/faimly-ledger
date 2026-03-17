import { Repository } from 'typeorm';
import { AuditLog } from './entities/audit-log.entity';
export interface CreateAuditLogDto {
    operatorId: number;
    operatorName: string;
    action: string;
    entityType: string;
    entityId: number;
    details?: Record<string, any> | null;
}
export declare class AuditService {
    private readonly auditLogRepository;
    constructor(auditLogRepository: Repository<AuditLog>);
    log(dto: CreateAuditLogDto): Promise<void>;
}
