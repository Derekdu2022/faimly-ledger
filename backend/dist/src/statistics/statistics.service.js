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
exports.StatisticsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const gift_record_entity_1 = require("../ledger/entities/gift-record.entity");
const role_enum_1 = require("../common/enums/role.enum");
const direction_enum_1 = require("../common/enums/direction.enum");
let StatisticsService = class StatisticsService {
    giftRecordRepository;
    constructor(giftRecordRepository) {
        this.giftRecordRepository = giftRecordRepository;
    }
    async getOverview(userId, role, startDate, endDate) {
        const qb = this.giftRecordRepository
            .createQueryBuilder('record')
            .select('record.direction', 'direction')
            .addSelect('SUM(record.amount)', 'total');
        if (role === role_enum_1.Role.MEMBER) {
            qb.andWhere('record.createdBy = :userId', { userId });
        }
        if (startDate) {
            qb.andWhere('record.occurredAt >= :startDate', { startDate });
        }
        if (endDate) {
            qb.andWhere('record.occurredAt <= :endDate', { endDate });
        }
        qb.groupBy('record.direction');
        const rows = await qb.getRawMany();
        let totalIncome = 0;
        let totalExpense = 0;
        for (const row of rows) {
            if (row.direction === direction_enum_1.Direction.INCOME) {
                totalIncome = Number(row.total) || 0;
            }
            else if (row.direction === direction_enum_1.Direction.EXPENSE) {
                totalExpense = Number(row.total) || 0;
            }
        }
        return {
            totalIncome,
            totalExpense,
            netBalance: totalIncome - totalExpense,
        };
    }
    async getByCategory(userId, role, startDate, endDate) {
        const qb = this.giftRecordRepository
            .createQueryBuilder('record')
            .innerJoin('record.category', 'category')
            .select('record.categoryId', 'categoryId')
            .addSelect('category.name', 'categoryName')
            .addSelect(`SUM(CASE WHEN record.direction = '${direction_enum_1.Direction.INCOME}' THEN record.amount ELSE 0 END)`, 'incomeTotal')
            .addSelect(`SUM(CASE WHEN record.direction = '${direction_enum_1.Direction.EXPENSE}' THEN record.amount ELSE 0 END)`, 'expenseTotal')
            .addSelect('COUNT(record.id)', 'recordCount');
        if (role === role_enum_1.Role.MEMBER) {
            qb.andWhere('record.createdBy = :userId', { userId });
        }
        if (startDate) {
            qb.andWhere('record.occurredAt >= :startDate', { startDate });
        }
        if (endDate) {
            qb.andWhere('record.occurredAt <= :endDate', { endDate });
        }
        qb.groupBy('record.categoryId').addGroupBy('category.name');
        const rows = await qb.getRawMany();
        return rows.map((r) => ({
            categoryId: Number(r.categoryId),
            categoryName: r.categoryName,
            incomeTotal: Number(r.incomeTotal) || 0,
            expenseTotal: Number(r.expenseTotal) || 0,
            recordCount: Number(r.recordCount) || 0,
        }));
    }
    async getByContact(userId, role, startDate, endDate) {
        const qb = this.giftRecordRepository
            .createQueryBuilder('record')
            .innerJoin('record.contact', 'contact')
            .select('record.contactId', 'contactId')
            .addSelect('contact.name', 'contactName')
            .addSelect(`SUM(CASE WHEN record.direction = '${direction_enum_1.Direction.INCOME}' THEN record.amount ELSE 0 END)`, 'incomeTotal')
            .addSelect(`SUM(CASE WHEN record.direction = '${direction_enum_1.Direction.EXPENSE}' THEN record.amount ELSE 0 END)`, 'expenseTotal');
        if (role === role_enum_1.Role.MEMBER) {
            qb.andWhere('record.createdBy = :userId', { userId });
        }
        if (startDate) {
            qb.andWhere('record.occurredAt >= :startDate', { startDate });
        }
        if (endDate) {
            qb.andWhere('record.occurredAt <= :endDate', { endDate });
        }
        qb.groupBy('record.contactId')
            .addGroupBy('contact.name')
            .orderBy(`SUM(CASE WHEN record.direction = '${direction_enum_1.Direction.INCOME}' THEN record.amount ELSE 0 END) - SUM(CASE WHEN record.direction = '${direction_enum_1.Direction.EXPENSE}' THEN record.amount ELSE 0 END)`, 'DESC');
        const rows = await qb.getRawMany();
        return rows.map((r) => {
            const incomeTotal = Number(r.incomeTotal) || 0;
            const expenseTotal = Number(r.expenseTotal) || 0;
            return {
                contactId: Number(r.contactId),
                contactName: r.contactName,
                incomeTotal,
                expenseTotal,
                netBalance: incomeTotal - expenseTotal,
            };
        });
    }
    async getTrend(userId, role, year) {
        const qb = this.giftRecordRepository
            .createQueryBuilder('record')
            .select('YEAR(record.occurredAt)', 'year')
            .addSelect('MONTH(record.occurredAt)', 'month')
            .addSelect(`SUM(CASE WHEN record.direction = '${direction_enum_1.Direction.INCOME}' THEN record.amount ELSE 0 END)`, 'incomeTotal')
            .addSelect(`SUM(CASE WHEN record.direction = '${direction_enum_1.Direction.EXPENSE}' THEN record.amount ELSE 0 END)`, 'expenseTotal');
        if (role === role_enum_1.Role.MEMBER) {
            qb.andWhere('record.createdBy = :userId', { userId });
        }
        if (year) {
            qb.andWhere('YEAR(record.occurredAt) = :year', { year });
        }
        qb.groupBy('YEAR(record.occurredAt)')
            .addGroupBy('MONTH(record.occurredAt)')
            .orderBy('YEAR(record.occurredAt)', 'ASC')
            .addOrderBy('MONTH(record.occurredAt)', 'ASC');
        const rows = await qb.getRawMany();
        return rows.map((r) => ({
            year: Number(r.year),
            month: Number(r.month),
            incomeTotal: Number(r.incomeTotal) || 0,
            expenseTotal: Number(r.expenseTotal) || 0,
        }));
    }
    async exportCsv(userId, role, startDate, endDate) {
        const [overview, byCategory, byContact, trend] = await Promise.all([
            this.getOverview(userId, role, startDate, endDate),
            this.getByCategory(userId, role, startDate, endDate),
            this.getByContact(userId, role, startDate, endDate),
            this.getTrend(userId, role),
        ]);
        const sections = [];
        sections.push('=== 总览统计 ===');
        sections.push('总收入,总支出,净差额');
        sections.push(`${overview.totalIncome},${overview.totalExpense},${overview.netBalance}`);
        sections.push('');
        sections.push('=== 按分类汇总 ===');
        sections.push('分类ID,分类名称,收入合计,支出合计,记录条数');
        for (const item of byCategory) {
            sections.push(`${item.categoryId},${escapeCsvValue(item.categoryName)},${item.incomeTotal},${item.expenseTotal},${item.recordCount}`);
        }
        sections.push('');
        sections.push('=== 按联系人汇总 ===');
        sections.push('联系人ID,联系人姓名,累计收入,累计支出,净差额');
        for (const item of byContact) {
            sections.push(`${item.contactId},${escapeCsvValue(item.contactName)},${item.incomeTotal},${item.expenseTotal},${item.netBalance}`);
        }
        sections.push('');
        sections.push('=== 月度趋势 ===');
        sections.push('年,月,收入合计,支出合计');
        for (const item of trend) {
            sections.push(`${item.year},${item.month},${item.incomeTotal},${item.expenseTotal}`);
        }
        const csvString = sections.join('\n');
        const bom = Buffer.from([0xef, 0xbb, 0xbf]);
        return Buffer.concat([bom, Buffer.from(csvString, 'utf-8')]);
    }
};
exports.StatisticsService = StatisticsService;
exports.StatisticsService = StatisticsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(gift_record_entity_1.GiftRecord)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], StatisticsService);
function escapeCsvValue(value) {
    if (value === null || value === undefined)
        return '';
    const str = String(value);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return '"' + str.replace(/"/g, '""') + '"';
    }
    return str;
}
//# sourceMappingURL=statistics.service.js.map