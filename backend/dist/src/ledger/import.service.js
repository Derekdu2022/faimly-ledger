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
exports.ImportService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const gift_record_entity_1 = require("./entities/gift-record.entity");
const direction_enum_1 = require("../common/enums/direction.enum");
let ImportService = class ImportService {
    giftRecordRepository;
    constructor(giftRecordRepository) {
        this.giftRecordRepository = giftRecordRepository;
    }
    async importCsv(fileBuffer, userId) {
        const content = fileBuffer.toString('utf-8').replace(/^\uFEFF/, '');
        const lines = content.split(/\r?\n/).filter((line) => line.trim() !== '');
        const failures = [];
        const validRecords = [];
        for (let i = 1; i < lines.length; i++) {
            const rowNumber = i + 1;
            const line = lines[i];
            const cols = line.split(',');
            const [rawContactId, rawAmount, rawDirection, rawCategoryId, rawOccurredAt, rawEventId, rawFamilyMemberId, rawRemark,] = cols.map((c) => c.trim());
            const contactId = parseInt(rawContactId, 10);
            if (!rawContactId || isNaN(contactId) || contactId <= 0) {
                failures.push({ row: rowNumber, reason: 'contactId 必填且须为正整数' });
                continue;
            }
            const amount = parseInt(rawAmount, 10);
            if (!rawAmount || isNaN(amount) || amount <= 0) {
                failures.push({ row: rowNumber, reason: 'amount 必填且须为正整数' });
                continue;
            }
            if (!rawDirection ||
                (rawDirection !== direction_enum_1.Direction.INCOME && rawDirection !== direction_enum_1.Direction.EXPENSE)) {
                failures.push({
                    row: rowNumber,
                    reason: 'direction 必填且须为 INCOME 或 EXPENSE',
                });
                continue;
            }
            const categoryId = parseInt(rawCategoryId, 10);
            if (!rawCategoryId || isNaN(categoryId) || categoryId <= 0) {
                failures.push({
                    row: rowNumber,
                    reason: 'categoryId 必填且须为正整数',
                });
                continue;
            }
            if (!rawOccurredAt || !/^\d{4}-\d{2}-\d{2}$/.test(rawOccurredAt)) {
                failures.push({
                    row: rowNumber,
                    reason: 'occurredAt 必填且须为 YYYY-MM-DD 格式',
                });
                continue;
            }
            const dateObj = new Date(rawOccurredAt);
            if (isNaN(dateObj.getTime())) {
                failures.push({ row: rowNumber, reason: 'occurredAt 日期无效' });
                continue;
            }
            let eventId = null;
            if (rawEventId && rawEventId !== '') {
                eventId = parseInt(rawEventId, 10);
                if (isNaN(eventId) || eventId <= 0) {
                    failures.push({ row: rowNumber, reason: 'eventId 须为正整数' });
                    continue;
                }
            }
            let familyMemberId = null;
            if (rawFamilyMemberId && rawFamilyMemberId !== '') {
                familyMemberId = parseInt(rawFamilyMemberId, 10);
                if (isNaN(familyMemberId) || familyMemberId <= 0) {
                    failures.push({ row: rowNumber, reason: 'familyMemberId 须为正整数' });
                    continue;
                }
            }
            let remark = null;
            if (rawRemark && rawRemark !== '') {
                if (rawRemark.length > 500) {
                    failures.push({ row: rowNumber, reason: 'remark 不得超过 500 字符' });
                    continue;
                }
                remark = rawRemark;
            }
            validRecords.push({
                contactId,
                amount,
                direction: rawDirection,
                categoryId,
                occurredAt: rawOccurredAt,
                eventId,
                familyMemberId,
                remark,
                createdBy: userId,
            });
        }
        if (validRecords.length > 0) {
            await this.giftRecordRepository.save(validRecords);
        }
        return {
            successCount: validRecords.length,
            failCount: failures.length,
            failures,
        };
    }
};
exports.ImportService = ImportService;
exports.ImportService = ImportService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(gift_record_entity_1.GiftRecord)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ImportService);
//# sourceMappingURL=import.service.js.map