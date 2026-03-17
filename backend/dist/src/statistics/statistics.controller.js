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
exports.StatisticsController = void 0;
const common_1 = require("@nestjs/common");
const statistics_service_1 = require("./statistics.service");
const query_statistics_dto_1 = require("./dto/query-statistics.dto");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const role_enum_1 = require("../common/enums/role.enum");
let StatisticsController = class StatisticsController {
    statisticsService;
    constructor(statisticsService) {
        this.statisticsService = statisticsService;
    }
    getOverview(query, req) {
        return this.statisticsService.getOverview(req.user.userId, req.user.role, query.startDate, query.endDate);
    }
    getByCategory(query, req) {
        return this.statisticsService.getByCategory(req.user.userId, req.user.role, query.startDate, query.endDate);
    }
    getByContact(query, req) {
        return this.statisticsService.getByContact(req.user.userId, req.user.role, query.startDate, query.endDate);
    }
    getTrend(query, req) {
        return this.statisticsService.getTrend(req.user.userId, req.user.role, query.year);
    }
    async exportCsv(query, req, res) {
        const buffer = await this.statisticsService.exportCsv(req.user.userId, req.user.role, query.startDate, query.endDate);
        res.setHeader('Content-Type', 'text/csv; charset=utf-8');
        res.setHeader('Content-Disposition', 'attachment; filename="statistics.csv"');
        res.send(buffer);
    }
};
exports.StatisticsController = StatisticsController;
__decorate([
    (0, common_1.Get)('overview'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_statistics_dto_1.QueryStatisticsDto, Object]),
    __metadata("design:returntype", void 0)
], StatisticsController.prototype, "getOverview", null);
__decorate([
    (0, common_1.Get)('by-category'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_statistics_dto_1.QueryStatisticsDto, Object]),
    __metadata("design:returntype", void 0)
], StatisticsController.prototype, "getByCategory", null);
__decorate([
    (0, common_1.Get)('by-contact'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_statistics_dto_1.QueryStatisticsDto, Object]),
    __metadata("design:returntype", void 0)
], StatisticsController.prototype, "getByContact", null);
__decorate([
    (0, common_1.Get)('trend'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_statistics_dto_1.QueryTrendDto, Object]),
    __metadata("design:returntype", void 0)
], StatisticsController.prototype, "getTrend", null);
__decorate([
    (0, common_1.Get)('export'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_statistics_dto_1.QueryStatisticsDto, Object, Object]),
    __metadata("design:returntype", Promise)
], StatisticsController.prototype, "exportCsv", null);
exports.StatisticsController = StatisticsController = __decorate([
    (0, common_1.Controller)('statistics'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.ADMIN, role_enum_1.Role.MEMBER),
    __metadata("design:paramtypes", [statistics_service_1.StatisticsService])
], StatisticsController);
//# sourceMappingURL=statistics.controller.js.map