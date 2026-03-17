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
exports.LedgerService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const gift_record_entity_1 = require("./entities/gift-record.entity");
const contact_entity_1 = require("../contacts/entities/contact.entity");
const category_entity_1 = require("../categories/entities/category.entity");
const event_entity_1 = require("../events/entities/event.entity");
const family_member_entity_1 = require("../family-members/entities/family-member.entity");
const role_enum_1 = require("../common/enums/role.enum");
let LedgerService = class LedgerService {
    giftRecordRepository;
    contactRepository;
    categoryRepository;
    eventRepository;
    familyMemberRepository;
    constructor(giftRecordRepository, contactRepository, categoryRepository, eventRepository, familyMemberRepository) {
        this.giftRecordRepository = giftRecordRepository;
        this.contactRepository = contactRepository;
        this.categoryRepository = categoryRepository;
        this.eventRepository = eventRepository;
        this.familyMemberRepository = familyMemberRepository;
    }
    async create(dto, userId) {
        const contact = await this.contactRepository.findOne({
            where: { id: dto.contactId },
        });
        if (!contact) {
            throw new common_1.NotFoundException('联系人不存在');
        }
        const category = await this.categoryRepository.findOne({
            where: { id: dto.categoryId },
        });
        if (!category) {
            throw new common_1.NotFoundException('分类不存在');
        }
        if (dto.eventId) {
            const event = await this.eventRepository.findOne({
                where: { id: dto.eventId },
            });
            if (!event) {
                throw new common_1.NotFoundException('事件不存在');
            }
        }
        if (dto.familyMemberId) {
            const familyMember = await this.familyMemberRepository.findOne({
                where: { id: dto.familyMemberId },
            });
            if (!familyMember) {
                throw new common_1.NotFoundException('家庭成员不存在');
            }
        }
        const record = this.giftRecordRepository.create({
            ...dto,
            createdBy: userId,
        });
        return this.giftRecordRepository.save(record);
    }
    async findAll(query, userId, role) {
        const { page, pageSize, contactId, familyMemberId, categoryId, eventId, direction, startDate, endDate, minAmount, maxAmount, order = 'DESC', } = query;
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
        qb.orderBy('record.occurredAt', order)
            .skip((page - 1) * pageSize)
            .take(pageSize);
        const [data, total] = await qb.getManyAndCount();
        return { data, total, page, pageSize };
    }
    async findOne(id) {
        const record = await this.giftRecordRepository.findOne({
            where: { id },
            relations: ['contact', 'category', 'event', 'familyMember'],
        });
        if (!record) {
            throw new common_1.NotFoundException('记账记录不存在');
        }
        return record;
    }
    async update(id, dto, userId, role) {
        const record = await this.findOne(id);
        if (role !== role_enum_1.Role.ADMIN && record.createdBy !== userId) {
            throw new common_1.ForbiddenException('无权限编辑此记录');
        }
        if (dto.contactId) {
            const contact = await this.contactRepository.findOne({
                where: { id: dto.contactId },
            });
            if (!contact) {
                throw new common_1.NotFoundException('联系人不存在');
            }
        }
        if (dto.categoryId) {
            const category = await this.categoryRepository.findOne({
                where: { id: dto.categoryId },
            });
            if (!category) {
                throw new common_1.NotFoundException('分类不存在');
            }
        }
        if (dto.eventId) {
            const event = await this.eventRepository.findOne({
                where: { id: dto.eventId },
            });
            if (!event) {
                throw new common_1.NotFoundException('事件不存在');
            }
        }
        if (dto.familyMemberId) {
            const familyMember = await this.familyMemberRepository.findOne({
                where: { id: dto.familyMemberId },
            });
            if (!familyMember) {
                throw new common_1.NotFoundException('家庭成员不存在');
            }
        }
        Object.assign(record, dto);
        return this.giftRecordRepository.save(record);
    }
    async softDelete(id, userId, role) {
        const record = await this.findOne(id);
        if (role !== role_enum_1.Role.ADMIN && record.createdBy !== userId) {
            throw new common_1.ForbiddenException('无权限删除此记录');
        }
        await this.giftRecordRepository.softDelete(id);
    }
};
exports.LedgerService = LedgerService;
exports.LedgerService = LedgerService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(gift_record_entity_1.GiftRecord)),
    __param(1, (0, typeorm_1.InjectRepository)(contact_entity_1.Contact)),
    __param(2, (0, typeorm_1.InjectRepository)(category_entity_1.Category)),
    __param(3, (0, typeorm_1.InjectRepository)(event_entity_1.Event)),
    __param(4, (0, typeorm_1.InjectRepository)(family_member_entity_1.FamilyMember)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], LedgerService);
//# sourceMappingURL=ledger.service.js.map