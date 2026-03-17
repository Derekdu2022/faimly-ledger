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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditInterceptor = void 0;
const common_1 = require("@nestjs/common");
const operators_1 = require("rxjs/operators");
const audit_service_1 = require("./audit.service");
const METHOD_ACTION_MAP = {
    POST: 'CREATE',
    PUT: 'UPDATE',
    PATCH: 'UPDATE',
    DELETE: 'DELETE',
};
function extractEntityType(url) {
    const path = url.split('?')[0];
    const segments = path.split('/').filter(Boolean);
    const resourceSegment = segments.find((s) => s !== 'api' && !/^\d+$/.test(s));
    if (!resourceSegment)
        return 'Unknown';
    const pascal = resourceSegment
        .split('-')
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join('');
    return pascal.endsWith('s') ? pascal.slice(0, -1) : pascal;
}
function extractEntityId(params, body) {
    if (params?.id && !isNaN(Number(params.id))) {
        return Number(params.id);
    }
    if (body?.id && !isNaN(Number(body.id))) {
        return Number(body.id);
    }
    return 0;
}
let AuditInterceptor = class AuditInterceptor {
    auditService;
    constructor(auditService) {
        this.auditService = auditService;
    }
    intercept(context, next) {
        const request = context.switchToHttp().getRequest();
        const method = request.method?.toUpperCase();
        if (!METHOD_ACTION_MAP[method]) {
            return next.handle();
        }
        const action = METHOD_ACTION_MAP[method];
        const user = request.user;
        if (!user?.userId) {
            return next.handle();
        }
        const entityType = extractEntityType(request.url);
        const params = request.params ?? {};
        return next.handle().pipe((0, operators_1.tap)((responseBody) => {
            const entityId = extractEntityId(params, responseBody);
            const operatorName = user.username ?? String(user.userId);
            this.auditService
                .log({
                operatorId: user.userId,
                operatorName,
                action,
                entityType,
                entityId,
                details: null,
            })
                .catch(() => {
            });
        }));
    }
};
exports.AuditInterceptor = AuditInterceptor;
exports.AuditInterceptor = AuditInterceptor = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [audit_service_1.AuditService])
], AuditInterceptor);
//# sourceMappingURL=audit.interceptor.js.map