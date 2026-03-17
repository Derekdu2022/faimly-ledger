import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GiftRecord } from './entities/gift-record.entity';
import { QueryGiftRecordDto } from './dto/query-gift-record.dto';
import { Role } from '../common/enums/role.enum';

@Injectable()
export class ExportService {
  constructor(
    @InjectRepository(GiftRecord)
    private readonly giftRecordRepository: Repository<GiftRecord>,
  ) {}

  async exportCsv(
    query: QueryGiftRecordDto,
    userId: number,
    role: Role,
  ): Promise<Buffer> {
    const {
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

    qb.orderBy('record.occurredAt', order);

    const records = await qb.getMany();

    const header =
      'id,contactId,contactName,familyMemberId,familyMemberName,categoryId,categoryName,eventId,eventName,amount,direction,occurredAt,remark,createdBy,createdAt';

    const rows = records.map((r) => {
      return [
        r.id,
        r.contactId,
        escapeCsvValue(r.contact?.name ?? ''),
        r.familyMemberId ?? '',
        escapeCsvValue(r.familyMember?.name ?? ''),
        r.categoryId,
        escapeCsvValue(r.category?.name ?? ''),
        r.eventId ?? '',
        escapeCsvValue(r.event?.name ?? ''),
        r.amount,
        r.direction,
        r.occurredAt,
        escapeCsvValue(r.remark ?? ''),
        r.createdBy,
        r.createdAt ? r.createdAt.toISOString() : '',
      ].join(',');
    });

    const csvString = [header, ...rows].join('\n');
    const bom = Buffer.from([0xef, 0xbb, 0xbf]);
    return Buffer.concat([bom, Buffer.from(csvString, 'utf-8')]);
  }
}

function escapeCsvValue(value: string): string {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}
