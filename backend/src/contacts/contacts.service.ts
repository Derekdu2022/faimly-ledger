import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contact } from './entities/contact.entity';
import { GiftRecord } from '../ledger/entities/gift-record.entity';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { QueryContactDto } from './dto/query-contact.dto';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface';

@Injectable()
export class ContactsService {
  constructor(
    @InjectRepository(Contact)
    private readonly contactRepository: Repository<Contact>,
    @InjectRepository(GiftRecord)
    private readonly giftRecordRepository: Repository<GiftRecord>,
  ) {}

  async findAll(query: QueryContactDto): Promise<PaginatedResponse<Contact>> {
    const { page, pageSize, keyword, relationTag } = query;

    const qb = this.contactRepository.createQueryBuilder('contact');

    if (keyword) {
      qb.andWhere(
        '(contact.name LIKE :keyword OR contact.relationTag LIKE :keyword)',
        { keyword: `%${keyword}%` },
      );
    }

    if (relationTag) {
      qb.andWhere('contact.relationTag LIKE :relationTag', {
        relationTag: `%${relationTag}%`,
      });
    }

    qb.orderBy('contact.createdAt', 'DESC')
      .skip((page - 1) * pageSize)
      .take(pageSize);

    const [data, total] = await qb.getManyAndCount();
    return { data, total, page, pageSize };
  }

  async findOne(id: number): Promise<Contact> {
    const contact = await this.contactRepository.findOne({ where: { id } });
    if (!contact) {
      throw new NotFoundException('联系人不存在');
    }
    return contact;
  }

  async create(dto: CreateContactDto): Promise<Contact> {
    const contact = this.contactRepository.create(dto);
    return this.contactRepository.save(contact);
  }

  async update(id: number, dto: UpdateContactDto): Promise<Contact> {
    const contact = await this.findOne(id);
    Object.assign(contact, dto);
    return this.contactRepository.save(contact);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);

    const associatedCount = await this.giftRecordRepository.count({
      where: { contactId: id },
      withDeleted: true,
    });

    if (associatedCount > 0) {
      throw new ConflictException('该联系人存在关联的记账记录，无法删除');
    }

    await this.contactRepository.delete(id);
  }
}
