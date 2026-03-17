"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LedgerModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const ledger_controller_1 = require("./ledger.controller");
const ledger_service_1 = require("./ledger.service");
const import_service_1 = require("./import.service");
const export_service_1 = require("./export.service");
const gift_record_entity_1 = require("./entities/gift-record.entity");
const contact_entity_1 = require("../contacts/entities/contact.entity");
const category_entity_1 = require("../categories/entities/category.entity");
const event_entity_1 = require("../events/entities/event.entity");
const family_member_entity_1 = require("../family-members/entities/family-member.entity");
let LedgerModule = class LedgerModule {
};
exports.LedgerModule = LedgerModule;
exports.LedgerModule = LedgerModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([gift_record_entity_1.GiftRecord, contact_entity_1.Contact, category_entity_1.Category, event_entity_1.Event, family_member_entity_1.FamilyMember]),
        ],
        controllers: [ledger_controller_1.LedgerController],
        providers: [ledger_service_1.LedgerService, import_service_1.ImportService, export_service_1.ExportService],
        exports: [ledger_service_1.LedgerService],
    })
], LedgerModule);
//# sourceMappingURL=ledger.module.js.map