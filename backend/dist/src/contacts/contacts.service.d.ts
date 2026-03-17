import { Repository } from 'typeorm';
import { Contact } from './entities/contact.entity';
import { GiftRecord } from '../ledger/entities/gift-record.entity';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { QueryContactDto } from './dto/query-contact.dto';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface';
export declare class ContactsService {
    private readonly contactRepository;
    private readonly giftRecordRepository;
    constructor(contactRepository: Repository<Contact>, giftRecordRepository: Repository<GiftRecord>);
    findAll(query: QueryContactDto): Promise<PaginatedResponse<Contact>>;
    findOne(id: number): Promise<Contact>;
    create(dto: CreateContactDto): Promise<Contact>;
    update(id: number, dto: UpdateContactDto): Promise<Contact>;
    remove(id: number): Promise<void>;
}
