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
exports.LedgerController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const ledger_service_1 = require("./ledger.service");
const import_service_1 = require("./import.service");
const export_service_1 = require("./export.service");
const create_gift_record_dto_1 = require("./dto/create-gift-record.dto");
const update_gift_record_dto_1 = require("./dto/update-gift-record.dto");
const query_gift_record_dto_1 = require("./dto/query-gift-record.dto");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const role_enum_1 = require("../common/enums/role.enum");
let LedgerController = class LedgerController {
    ledgerService;
    importService;
    exportService;
    constructor(ledgerService, importService, exportService) {
        this.ledgerService = ledgerService;
        this.importService = importService;
        this.exportService = exportService;
    }
    async exportCsv(query, req, res) {
        const buffer = await this.exportService.exportCsv(query, req.user.userId, req.user.role);
        res.setHeader('Content-Type', 'text/csv; charset=utf-8');
        res.setHeader('Content-Disposition', 'attachment; filename="gift-records.csv"');
        res.send(buffer);
    }
    async importCsv(file, req) {
        return this.importService.importCsv(file.buffer, req.user.userId);
    }
    findAll(query, req) {
        return this.ledgerService.findAll(query, req.user.userId, req.user.role);
    }
    create(dto, req) {
        return this.ledgerService.create(dto, req.user.userId);
    }
    update(id, dto, req) {
        return this.ledgerService.update(id, dto, req.user.userId, req.user.role);
    }
    softDelete(id, req) {
        return this.ledgerService.softDelete(id, req.user.userId, req.user.role);
    }
};
exports.LedgerController = LedgerController;
__decorate([
    (0, common_1.Get)('export'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_gift_record_dto_1.QueryGiftRecordDto, Object, Object]),
    __metadata("design:returntype", Promise)
], LedgerController.prototype, "exportCsv", null);
__decorate([
    (0, common_1.Post)('import'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file')),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], LedgerController.prototype, "importCsv", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_gift_record_dto_1.QueryGiftRecordDto, Object]),
    __metadata("design:returntype", void 0)
], LedgerController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_gift_record_dto_1.CreateGiftRecordDto, Object]),
    __metadata("design:returntype", void 0)
], LedgerController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_gift_record_dto_1.UpdateGiftRecordDto, Object]),
    __metadata("design:returntype", void 0)
], LedgerController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], LedgerController.prototype, "softDelete", null);
exports.LedgerController = LedgerController = __decorate([
    (0, common_1.Controller)('gift-records'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.ADMIN, role_enum_1.Role.MEMBER),
    __metadata("design:paramtypes", [ledger_service_1.LedgerService,
        import_service_1.ImportService,
        export_service_1.ExportService])
], LedgerController);
//# sourceMappingURL=ledger.controller.js.map