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
exports.EventsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const event_entity_1 = require("./entities/event.entity");
let EventsService = class EventsService {
    eventRepository;
    constructor(eventRepository) {
        this.eventRepository = eventRepository;
    }
    async findAll(query) {
        const { page, pageSize, keyword, startDate, endDate } = query;
        const qb = this.eventRepository.createQueryBuilder('event');
        if (keyword) {
            qb.andWhere('event.name LIKE :keyword', { keyword: `%${keyword}%` });
        }
        if (startDate) {
            qb.andWhere('event.eventDate >= :startDate', { startDate });
        }
        if (endDate) {
            qb.andWhere('event.eventDate <= :endDate', { endDate });
        }
        qb.orderBy('event.eventDate', 'DESC')
            .skip((page - 1) * pageSize)
            .take(pageSize);
        const [data, total] = await qb.getManyAndCount();
        return { data, total, page, pageSize };
    }
    async findOne(id) {
        const event = await this.eventRepository.findOne({ where: { id } });
        if (!event) {
            throw new common_1.NotFoundException('事件不存在');
        }
        return event;
    }
    async create(dto) {
        const event = this.eventRepository.create(dto);
        return this.eventRepository.save(event);
    }
    async update(id, dto) {
        const event = await this.findOne(id);
        Object.assign(event, dto);
        return this.eventRepository.save(event);
    }
    async archive(id) {
        const event = await this.findOne(id);
        event.status = 'ARCHIVED';
        return this.eventRepository.save(event);
    }
};
exports.EventsService = EventsService;
exports.EventsService = EventsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(event_entity_1.Event)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EventsService);
//# sourceMappingURL=events.service.js.map