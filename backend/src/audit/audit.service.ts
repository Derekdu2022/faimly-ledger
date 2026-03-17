import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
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

@Injectable()
export class AuditService {
  constructor(
    @InjectRepository(AuditLog)
    private readonly auditLogRepository: Repository<AuditLog>,
  ) {}

  async log(dto: CreateAuditLogDto): Promise<void> {
    const auditLog = this.auditLogRepository.create({
      operatorId: dto.operatorId,
      operatorName: dto.operatorName,
      action: dto.action,
      entityType: dto.entityType,
      entityId: dto.entityId,
      details: dto.details ?? null,
    });
    await this.auditLogRepository.save(auditLog);
  }
}
