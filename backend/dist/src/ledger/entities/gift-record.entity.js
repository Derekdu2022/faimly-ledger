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
exports.GiftRecord = void 0;
const typeorm_1 = require("typeorm");
const enums_1 = require("../../common/enums");
const contact_entity_1 = require("../../contacts/entities/contact.entity");
const family_member_entity_1 = require("../../family-members/entities/family-member.entity");
const category_entity_1 = require("../../categories/entities/category.entity");
const event_entity_1 = require("../../events/entities/event.entity");
const user_entity_1 = require("../../users/entities/user.entity");
let GiftRecord = class GiftRecord {
    id;
    contactId;
    contact;
    familyMemberId;
    familyMember;
    categoryId;
    category;
    eventId;
    event;
    amount;
    direction;
    occurredAt;
    remark;
    createdBy;
    creator;
    createdAt;
    updatedAt;
    deletedAt;
};
exports.GiftRecord = GiftRecord;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], GiftRecord.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Index)('idx_record_contact'),
    (0, typeorm_1.Column)({ type: 'int', nullable: false }),
    __metadata("design:type", Number)
], GiftRecord.prototype, "contactId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => contact_entity_1.Contact, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'contactId' }),
    __metadata("design:type", contact_entity_1.Contact)
], GiftRecord.prototype, "contact", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], GiftRecord.prototype, "familyMemberId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => family_member_entity_1.FamilyMember, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'familyMemberId' }),
    __metadata("design:type", Object)
], GiftRecord.prototype, "familyMember", void 0);
__decorate([
    (0, typeorm_1.Index)('idx_record_category'),
    (0, typeorm_1.Column)({ type: 'int', nullable: false }),
    __metadata("design:type", Number)
], GiftRecord.prototype, "categoryId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => category_entity_1.Category, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'categoryId' }),
    __metadata("design:type", category_entity_1.Category)
], GiftRecord.prototype, "category", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], GiftRecord.prototype, "eventId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => event_entity_1.Event, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'eventId' }),
    __metadata("design:type", Object)
], GiftRecord.prototype, "event", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: false }),
    __metadata("design:type", Number)
], GiftRecord.prototype, "amount", void 0);
__decorate([
    (0, typeorm_1.Index)('idx_record_direction'),
    (0, typeorm_1.Column)({ type: 'enum', enum: enums_1.Direction, nullable: false }),
    __metadata("design:type", String)
], GiftRecord.prototype, "direction", void 0);
__decorate([
    (0, typeorm_1.Index)('idx_record_occurred'),
    (0, typeorm_1.Column)({ type: 'date', nullable: false }),
    __metadata("design:type", String)
], GiftRecord.prototype, "occurredAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], GiftRecord.prototype, "remark", void 0);
__decorate([
    (0, typeorm_1.Index)('idx_record_created_by'),
    (0, typeorm_1.Column)({ type: 'int', nullable: false }),
    __metadata("design:type", Number)
], GiftRecord.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'createdBy' }),
    __metadata("design:type", user_entity_1.User)
], GiftRecord.prototype, "creator", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], GiftRecord.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], GiftRecord.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.DeleteDateColumn)(),
    __metadata("design:type", Object)
], GiftRecord.prototype, "deletedAt", void 0);
exports.GiftRecord = GiftRecord = __decorate([
    (0, typeorm_1.Entity)('gift_records'),
    (0, typeorm_1.Check)('CHK_amount_positive', 'amount > 0')
], GiftRecord);
//# sourceMappingURL=gift-record.entity.js.map