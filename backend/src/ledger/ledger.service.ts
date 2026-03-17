import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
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

@Injectable()
export class LedgerService {
  constructor(
    @InjectRepository(GiftRecord)
    private readonly giftRecordRepository: Repository<GiftRecord>,
    @InjectRepository(Contact)
    private readonly contactRepository: Repository<Contact>,
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
    @InjectRepository(Event)
    private readonly eventRepository: Repository<Event>,
    @InjectRepository(FamilyMember)
    private readonly familyMemberRepository: Repository<FamilyMember>,
  ) {}

  async create(dto: CreateGiftRecordDto, userId: number): Promise<GiftRecord> {
    // Validate required FK existence
    const contact = await this.contactRepository.findOne({
      where: { id: dto.contactId },
    });
    if (!contact) {
      throw new NotFoundException('联系人不存在');
    }

    const category = await this.categoryRepository.findOne({
      where: { id: dto.categoryId },
    });
    if (!category) {
      throw new NotFoundException('分类不存在');
    }

    // Validate optional FKs
    if (dto.eventId) {
      const event = await this.eventRepository.findOne({
        where: { id: dto.eventId },
      });
      if (!event) {
        throw new NotFoundException('事件不存在');
      }
    }

    if (dto.familyMemberId) {
      const familyMember = await this.familyMemberRepository.findOne({
        where: { id: dto.familyMemberId },
      });
      if (!familyMember) {
        throw new NotFoundException('家庭成员不存在');
      }
    }

    const record = this.giftRecordRepository.create({
      ...dto,
      createdBy: userId,
    });
    return this.giftRecordRepository.save(record);
  }

  async findAll(
    query: QueryGiftRecordDto,
    userId: number,
    role: Role,
  ): Promise<PaginatedResponse<GiftRecord>> {
    const {
      page,
      pageSize,
      contactId,
      familyMemberId,
      categoryId,
      eventId,
      direction,
      startDate,
      endDate,
      minAmount,
      maxAmount,
      order = 'DESC',
    } = query;

    const qb = this.giftRecordRepository
      .createQueryBuilder('record')
      .leftJoinAndSelect('record.contact', 'contact')
      .leftJoinAndSelect('record.category', 'category')
      .leftJoinAndSelect('record.event', 'event')
      .leftJoinAndSelect('record.familyMember', 'familyMember');

    // MEMBER can only see their own records
    if (role === Role.MEMBER) {
      qb.andWhere('record.createdBy = :userId', { userId });
    }

    if (contactId) {
      qb.andWhere('record.contactId = :contactId', { contactId });
    }

    if (familyMemberId) {
      qb.andWhere('record.familyMemberId = :familyMemberId', { familyMemberId });
    }

    if (categoryId) {
      qb.andWhere('record.categoryId = :categoryId', { categoryId });
    }

    if (eventId) {
      qb.andWhere('record.eventId = :eventId', { eventId });
    }

    if (direction) {
      qb.andWhere('record.direction = :direction', { direction });
    }

    if (startDate) {
      qb.andWhere('record.occurredAt >= :startDate', { startDate });
    }

    if (endDate) {
      qb.andWhere('record.occurredAt <= :endDate', { endDate });
    }

    if (minAmount) {
      qb.andWhere('record.amount >= :minAmount', { minAmount });
    }

    if (maxAmount) {
      qb.andWhere('record.amount <= :maxAmount', { maxAmount });
    }

    qb.orderBy('record.occurredAt', order)
      .skip((page - 1) * pageSize)
      .take(pageSize);

    const [data, total] = await qb.getManyAndCount();
    return { data, total, page, pageSize };
  }

  async findOne(id: number): Promise<GiftRecord> {
    const record = await this.giftRecordRepository.findOne({
      where: { id },
      relations: ['contact', 'category', 'event', 'familyMember'],
    });
    if (!record) {
      throw new NotFoundException('记账记录不存在');
    }
    return record;
  }

  async update(
    id: number,
    dto: UpdateGiftRecordDto,
    userId: number,
    role: Role,
  ): Promise<GiftRecord> {
    const record = await this.findOne(id);

    if (role !== Role.ADMIN && record.createdBy !== userId) {
      throw new ForbiddenException('无权限编辑此记录');
    }

    // Validate optional FK updates
    if (dto.contactId) {
      const contact = await this.contactRepository.findOne({
        where: { id: dto.contactId },
      });
      if (!contact) {
        throw new NotFoundException('联系人不存在');
      }
    }

    if (dto.categoryId) {
      const category = await this.categoryRepository.findOne({
        where: { id: dto.categoryId },
      });
      if (!category) {
        throw new NotFoundException('分类不存在');
      }
    }

    if (dto.eventId) {
      const event = await this.eventRepository.findOne({
        where: { id: dto.eventId },
      });
      if (!event) {
        throw new NotFoundException('事件不存在');
      }
    }

    if (dto.familyMemberId) {
      const familyMember = await this.familyMemberRepository.findOne({
        where: { id: dto.familyMemberId },
      });
      if (!familyMember) {
        throw new NotFoundException('家庭成员不存在');
      }
    }

    Object.assign(record, dto);
    return this.giftRecordRepository.save(record);
  }

  async softDelete(id: number, userId: number, role: Role): Promise<void> {
    const record = await this.findOne(id);

    if (role !== Role.ADMIN && record.createdBy !== userId) {
      throw new ForbiddenException('无权限删除此记录');
    }

    await this.giftRecordRepository.softDelete(id);
  }
}
