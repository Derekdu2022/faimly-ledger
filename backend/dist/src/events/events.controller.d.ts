import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { QueryEventDto } from './dto/query-event.dto';
export declare class EventsController {
    private readonly eventsService;
    constructor(eventsService: EventsService);
    findAll(query: QueryEventDto): Promise<import("../common").PaginatedResponse<import("./entities/event.entity").Event>>;
    create(dto: CreateEventDto): Promise<import("./entities/event.entity").Event>;
    update(id: number, dto: UpdateEventDto): Promise<import("./entities/event.entity").Event>;
    archive(id: number): Promise<import("./entities/event.entity").Event>;
}
