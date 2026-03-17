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
exports.ContactsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const contact_entity_1 = require("./entities/contact.entity");
const gift_record_entity_1 = require("../ledger/entities/gift-record.entity");
let ContactsService = class ContactsService {
    contactRepository;
    giftRecordRepository;
    constructor(contactRepository, giftRecordRepository) {
        this.contactRepository = contactRepository;
        this.giftRecordRepository = giftRecordRepository;
    }
    async findAll(query) {
        const { page, pageSize, keyword, relationTag } = query;
        const qb = this.contactRepository.createQueryBuilder('contact');
        if (keyword) {
            qb.andWhere('(contact.name LIKE :keyword OR contact.relationTag LIKE :keyword)', { keyword: `%${keyword}%` });
        }
        if (relationTag) {
            qb.andWhere('contact.relationTag LIKE :relationTag', {
                relationTag: `%${relationTag}%`,
            });
        }
        qb.orderBy('contact.createdAt', 'DESC')
            .skip((page - 1) * pageSize)
            .take(pageSize);
        const [data, total] = await qb.getManyAndCount();
        return { data, total, page, pageSize };
    }
    async findOne(id) {
        const contact = await this.contactRepository.findOne({ where: { id } });
        if (!contact) {
            throw new common_1.NotFoundException('联系人不存在');
        }
        return contact;
    }
    async create(dto) {
        const contact = this.contactRepository.create(dto);
        return this.contactRepository.save(contact);
    }
    async update(id, dto) {
        const contact = await this.findOne(id);
        Object.assign(contact, dto);
        return this.contactRepository.save(contact);
    }
    async remove(id) {
        await this.findOne(id);
        const associatedCount = await this.giftRecordRepository.count({
            where: { contactId: id },
            withDeleted: true,
        });
        if (associatedCount > 0) {
            throw new common_1.ConflictException('该联系人存在关联的记账记录，无法删除');
        }
        await this.contactRepository.delete(id);
    }
};
exports.ContactsService = ContactsService;
exports.ContactsService = ContactsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(contact_entity_1.Contact)),
    __param(1, (0, typeorm_1.InjectRepository)(gift_record_entity_1.GiftRecord)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], ContactsService);
//# sourceMappingURL=contacts.service.js.map