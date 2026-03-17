import { Repository } from 'typeorm';
import { Event } from './entities/event.entity';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { QueryEventDto } from './dto/query-event.dto';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface';
export declare class EventsService {
    private readonly eventRepository;
    constructor(eventRepository: Repository<Event>);
    findAll(query: QueryEventDto): Promise<PaginatedResponse<Event>>;
    findOne(id: number): Promise<Event>;
    create(dto: CreateEventDto): Promise<Event>;
    update(id: number, dto: UpdateEventDto): Promise<Event>;
    archive(id: number): Promise<Event>;
}
