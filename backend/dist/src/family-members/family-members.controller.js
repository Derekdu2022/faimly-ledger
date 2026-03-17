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
exports.FamilyMembersController = void 0;
const common_1 = require("@nestjs/common");
const family_members_service_1 = require("./family-members.service");
const create_family_member_dto_1 = require("./dto/create-family-member.dto");
const update_family_member_dto_1 = require("./dto/update-family-member.dto");
const update_family_member_status_dto_1 = require("./dto/update-family-member-status.dto");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const role_enum_1 = require("../common/enums/role.enum");
const pagination_dto_1 = require("../common/dto/pagination.dto");
let FamilyMembersController = class FamilyMembersController {
    familyMembersService;
    constructor(familyMembersService) {
        this.familyMembersService = familyMembersService;
    }
    findAll(pagination) {
        return this.familyMembersService.findAll(pagination);
    }
    create(dto) {
        return this.familyMembersService.create(dto);
    }
    update(id, dto) {
        return this.familyMembersService.update(id, dto);
    }
    updateStatus(id, dto) {
        return this.familyMembersService.updateStatus(id, dto);
    }
};
exports.FamilyMembersController = FamilyMembersController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pagination_dto_1.PaginationDto]),
    __metadata("design:returntype", void 0)
], FamilyMembersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_family_member_dto_1.CreateFamilyMemberDto]),
    __metadata("design:returntype", void 0)
], FamilyMembersController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_family_member_dto_1.UpdateFamilyMemberDto]),
    __metadata("design:returntype", void 0)
], FamilyMembersController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)(':id/status'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_family_member_status_dto_1.UpdateFamilyMemberStatusDto]),
    __metadata("design:returntype", void 0)
], FamilyMembersController.prototype, "updateStatus", null);
exports.FamilyMembersController = FamilyMembersController = __decorate([
    (0, common_1.Controller)('family-members'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.ADMIN),
    __metadata("design:paramtypes", [family_members_service_1.FamilyMembersService])
], FamilyMembersController);
//# sourceMappingURL=family-members.controller.js.map