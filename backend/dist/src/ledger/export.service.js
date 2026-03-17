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
exports.ExportService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const gift_record_entity_1 = require("./entities/gift-record.entity");
const role_enum_1 = require("../common/enums/role.enum");
let ExportService = class ExportService {
    giftRecordRepository;
    constructor(giftRecordRepository) {
        this.giftRecordRepository = giftRecordRepository;
    }
    async exportCsv(query, userId, role) {
        const { contactId, familyMemberId, categoryId, eventId, direction, startDate, endDate, minAmount, maxAmount, order = 'DESC', } = query;
        const qb = this.giftRecordRepository
            .createQueryBuilder('record')
            .leftJoinAndSelect('record.contact', 'contact')
            .leftJoinAndSelect('record.category', 'category')
            .leftJoinAndSelect('record.event', 'event')
            .leftJoinAndSelect('record.familyMember', 'familyMember');
        if (role === role_enum_1.Role.MEMBER) {
            qb.andWhere('record.createdBy = :userId', { userId });
        }
        if (contactId) {
            qb.andWhere('record.contactId = :contactId', { contactId });
        }
        if (familyMemberId) {
            qb.andWhere('record.familyMemberId = :familyMemberId', { familyMemberId });
        }
        if (categoryId) {
            qb.andWhere('record.categoryId = :categoryId', { categoryId });
        }
        if (eventId) {
            qb.andWhere('record.eventId = :eventId', { eventId });
        }
        if (direction) {
            qb.andWhere('record.direction = :direction', { direction });
        }
        if (startDate) {
            qb.andWhere('record.occurredAt >= :startDate', { startDate });
        }
        if (endDate) {
            qb.andWhere('record.occurredAt <= :endDate', { endDate });
        }
        if (minAmount) {
            qb.andWhere('record.amount >= :minAmount', { minAmount });
        }
        if (maxAmount) {
            qb.andWhere('record.amount <= :maxAmount', { maxAmount });
        }
        qb.orderBy('record.occurredAt', order);
        const records = await qb.getMany();
        const header = 'id,contactId,contactName,familyMemberId,familyMemberName,categoryId,categoryName,eventId,eventName,amount,direction,occurredAt,remark,createdBy,createdAt';
        const rows = records.map((r) => {
            return [
                r.id,
                r.contactId,
                escapeCsvValue(r.contact?.name ?? ''),
                r.familyMemberId ?? '',
                escapeCsvValue(r.familyMember?.name ?? ''),
                r.categoryId,
                escapeCsvValue(r.category?.name ?? ''),
                r.eventId ?? '',
                escapeCsvValue(r.event?.name ?? ''),
                r.amount,
                r.direction,
                r.occurredAt,
                escapeCsvValue(r.remark ?? ''),
                r.createdBy,
                r.createdAt ? r.createdAt.toISOString() : '',
            ].join(',');
        });
        const csvString = [header, ...rows].join('\n');
        const bom = Buffer.from([0xef, 0xbb, 0xbf]);
        return Buffer.concat([bom, Buffer.from(csvString, 'utf-8')]);
    }
};
exports.ExportService = ExportService;
exports.ExportService = ExportService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(gift_record_entity_1.GiftRecord)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ExportService);
function escapeCsvValue(value) {
    if (value === null || value === undefined)
        return '';
    const str = String(value);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return '"' + str.replace(/"/g, '""') + '"';
    }
    return str;
}
//# sourceMappingURL=export.service.js.map