import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, MoreThanOrEqual, LessThanOrEqual } from 'typeorm';
import { SystemConfig } from './entities/system-config.entity';
import { AuditLog } from '../audit/entities/audit-log.entity';
import { UpdateConfigDto } from './dto/update-config.dto';
import { QueryAuditLogDto } from './dto/query-audit-log.dto';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(SystemConfig)
    private readonly configRepository: Repository<SystemConfig>,
    @InjectRepository(AuditLog)
    private readonly auditLogRepository: Repository<AuditLog>,
  ) {}

  async getAllConfigs(): Promise<SystemConfig[]> {
    return this.configRepository.find({ order: { configKey: 'ASC' } });
  }

  async updateConfig(dto: UpdateConfigDto): Promise<SystemConfig> {
    let config = await this.configRepository.findOne({
      where: { configKey: dto.configKey },
    });

    if (!config) {
      throw new NotFoundException(`配置项 "${dto.configKey}" 不存在`);
    }

    config.configValue = dto.configValue;
    return this.configRepository.save(config);
  }

  async getAuditLogs(
    query: QueryAuditLogDto,
  ): Promise<PaginatedResponse<AuditLog>> {
    const { page, pageSize, action, entityType, operatorId, startDate, endDate } = query;

    const where: Record<string, any> = {};

    if (action) {
      where.action = action;
    }
    if (entityType) {
      where.entityType = entityType;
    }
    if (operatorId) {
      where.operatorId = operatorId;
    }
    if (startDate && endDate) {
      where.createdAt = Between(new Date(startDate), new Date(endDate));
    } else if (startDate) {
      where.createdAt = MoreThanOrEqual(new Date(startDate));
    } else if (endDate) {
      where.createdAt = LessThanOrEqual(new Date(endDate));
    }

    const [data, total] = await this.auditLogRepository.findAndCount({
      where,
      order: { createdAt: 'DESC' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });

    return { data, total, page, pageSize };
  }
}
