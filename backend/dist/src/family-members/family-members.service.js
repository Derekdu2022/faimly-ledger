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
exports.FamilyMembersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const family_member_entity_1 = require("./entities/family-member.entity");
let FamilyMembersService = class FamilyMembersService {
    familyMemberRepository;
    constructor(familyMemberRepository) {
        this.familyMemberRepository = familyMemberRepository;
    }
    async findAll(pagination) {
        const { page, pageSize } = pagination;
        const [data, total] = await this.familyMemberRepository.findAndCount({
            order: { createdAt: 'DESC' },
            skip: (page - 1) * pageSize,
            take: pageSize,
        });
        return { data, total, page, pageSize };
    }
    async findOne(id) {
        const member = await this.familyMemberRepository.findOne({ where: { id } });
        if (!member) {
            throw new common_1.NotFoundException('家庭成员不存在');
        }
        return member;
    }
    async create(dto) {
        const member = this.familyMemberRepository.create(dto);
        return this.familyMemberRepository.save(member);
    }
    async update(id, dto) {
        const member = await this.findOne(id);
        Object.assign(member, dto);
        return this.familyMemberRepository.save(member);
    }
    async updateStatus(id, dto) {
        const member = await this.findOne(id);
        member.status = dto.status;
        return this.familyMemberRepository.save(member);
    }
};
exports.FamilyMembersService = FamilyMembersService;
exports.FamilyMembersService = FamilyMembersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(family_member_entity_1.FamilyMember)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], FamilyMembersService);
//# sourceMappingURL=family-members.service.js.map