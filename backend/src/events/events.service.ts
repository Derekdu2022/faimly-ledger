import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Event } from './entities/event.entity';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { QueryEventDto } from './dto/query-event.dto';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event)
    private readonly eventRepository: Repository<Event>,
  ) {}

  async findAll(query: QueryEventDto): Promise<PaginatedResponse<Event>> {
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

  async findOne(id: number): Promise<Event> {
    const event = await this.eventRepository.findOne({ where: { id } });
    if (!event) {
      throw new NotFoundException('事件不存在');
    }
    return event;
  }

  async create(dto: CreateEventDto): Promise<Event> {
    const event = this.eventRepository.create(dto);
    return this.eventRepository.save(event);
  }

  async update(id: number, dto: UpdateEventDto): Promise<Event> {
    const event = await this.findOne(id);
    Object.assign(event, dto);
    return this.eventRepository.save(event);
  }

  async archive(id: number): Promise<Event> {
    const event = await this.findOne(id);
    event.status = 'ARCHIVED';
    return this.eventRepository.save(event);
  }
}
