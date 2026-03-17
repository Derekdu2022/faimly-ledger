"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const system_config_entity_1 = require("./entities/system-config.entity");
const audit_log_entity_1 = require("../audit/entities/audit-log.entity");
let AdminService = class AdminService {
    configRepository;
    auditLogRepository;
    constructor(configRepository, auditLogRepository) {
        this.configRepository = configRepository;
        this.auditLogRepository = auditLogRepository;
    }
    async getAllConfigs() {
        return this.configRepository.find({ order: { configKey: 'ASC' } });
    }
    async updateConfig(dto) {
        let config = await this.configRepository.findOne({
            where: { configKey: dto.configKey },
        });
        if (!config) {
            throw new common_1.NotFoundException(`配置项 "${dto.configKey}" 不存在`);
        }
        config.configValue = dto.configValue;
        return this.configRepository.save(config);
    }
    async getAuditLogs(query) {
        const { page, pageSize, action, entityType, operatorId, startDate, endDate } = query;
        const where = {};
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
            where.createdAt = (0, typeorm_2.Between)(new Date(startDate), new Date(endDate));
        }
        else if (startDate) {
            where.createdAt = (0, typeorm_2.MoreThanOrEqual)(new Date(startDate));
        }
        else if (endDate) {
            where.createdAt = (0, typeorm_2.LessThanOrEqual)(new Date(endDate));
        }
        const [data, total] = await this.auditLogRepository.findAndCount({
            where,
            order: { createdAt: 'DESC' },
            skip: (page - 1) * pageSize,
            take: pageSize,
        });
        return { data, total, page, pageSize };
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(system_config_entity_1.SystemConfig)),
    __param(1, (0, typeorm_1.InjectRepository)(audit_log_entity_1.AuditLog)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], AdminService);
//# sourceMappingURL=admin.service.js.map