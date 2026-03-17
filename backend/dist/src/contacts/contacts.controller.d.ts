import { ContactsService } from './contacts.service';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { QueryContactDto } from './dto/query-contact.dto';
export declare class ContactsController {
    private readonly contactsService;
    constructor(contactsService: ContactsService);
    findAll(query: QueryContactDto): Promise<import("../common").PaginatedResponse<import("./entities/contact.entity").Contact>>;
    create(dto: CreateContactDto): Promise<import("./entities/contact.entity").Contact>;
    update(id: number, dto: UpdateContactDto): Promise<import("./entities/contact.entity").Contact>;
    remove(id: number): Promise<void>;
}
