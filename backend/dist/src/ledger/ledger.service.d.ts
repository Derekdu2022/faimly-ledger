import { Repository } from 'typeorm';
import { GiftRecord } from './entities/gift-record.entity';
import { Contact } from '../contacts/entities/contact.entity';
import { Category } from '../categories/entities/category.entity';
import { Event } from '../events/entities/event.entity';
import { FamilyMember } from '../family-members/entities/family-member.entity';
import { CreateGiftRecordDto } from './dto/create-gift-record.dto';
import { UpdateGiftRecordDto } from './dto/update-gift-record.dto';
import { QueryGiftRecordDto } from './dto/query-gift-record.dto';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface';
import { Role } from '../common/enums/role.enum';
export declare class LedgerService {
    private readonly giftRecordRepository;
    private readonly contactRepository;
    private readonly categoryRepository;
    private readonly eventRepository;
    private readonly familyMemberRepository;
    constructor(giftRecordRepository: Repository<GiftRecord>, contactRepository: Repository<Contact>, categoryRepository: Repository<Category>, eventRepository: Repository<Event>, familyMemberRepository: Repository<FamilyMember>);
    create(dto: CreateGiftRecordDto, userId: number): Promise<GiftRecord>;
    findAll(query: QueryGiftRecordDto, userId: number, role: Role): Promise<PaginatedResponse<GiftRecord>>;
    findOne(id: number): Promise<GiftRecord>;
    update(id: number, dto: UpdateGiftRecordDto, userId: number, role: Role): Promise<GiftRecord>;
    softDelete(id: number, userId: number, role: Role): Promise<void>;
}
