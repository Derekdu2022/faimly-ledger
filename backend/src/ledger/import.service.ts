import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GiftRecord } from './entities/gift-record.entity';
import { Direction } from '../common/enums/direction.enum';

export interface ImportResult {
  successCount: number;
  failCount: number;
  failures: { row: number; reason: string }[];
}

@Injectable()
export class ImportService {
  constructor(
    @InjectRepository(GiftRecord)
    private readonly giftRecordRepository: Repository<GiftRecord>,
  ) {}

  async importCsv(fileBuffer: Buffer, userId: number): Promise<ImportResult> {
    const content = fileBuffer.toString('utf-8').replace(/^\uFEFF/, '');
    const lines = content.split(/\r?\n/).filter((line) => line.trim() !== '');

    const failures: { row: number; reason: string }[] = [];
    const validRecords: Partial<GiftRecord>[] = [];

    // Skip header row (index 0), data rows start at index 1 (user-facing row 2)
    for (let i = 1; i < lines.length; i++) {
      const rowNumber = i + 1;
      const line = lines[i];
      const cols = line.split(',');

      // Expected columns: contactId,amount,direction,categoryId,occurredAt,eventId,familyMemberId,remark
      const [
        rawContactId,
        rawAmount,
        rawDirection,
        rawCategoryId,
        rawOccurredAt,
        rawEventId,
        rawFamilyMemberId,
        rawRemark,
      ] = cols.map((c) => c.trim());

      // Validate contactId
      const contactId = parseInt(rawContactId, 10);
      if (!rawContactId || isNaN(contactId) || contactId <= 0) {
        failures.push({ row: rowNumber, reason: 'contactId 必填且须为正整数' });
        continue;
      }

      // Validate amount
      const amount = parseInt(rawAmount, 10);
      if (!rawAmount || isNaN(amount) || amount <= 0) {
        failures.push({ row: rowNumber, reason: 'amount 必填且须为正整数' });
        continue;
      }

      // Validate direction
      if (
        !rawDirection ||
        (rawDirection !== Direction.INCOME && rawDirection !== Direction.EXPENSE)
      ) {
        failures.push({
          row: rowNumber,
          reason: 'direction 必填且须为 INCOME 或 EXPENSE',
        });
        continue;
      }

      // Validate categoryId
      const categoryId = parseInt(rawCategoryId, 10);
      if (!rawCategoryId || isNaN(categoryId) || categoryId <= 0) {
        failures.push({
          row: rowNumber,
          reason: 'categoryId 必填且须为正整数',
        });
        continue;
      }

      // Validate occurredAt
      if (!rawOccurredAt || !/^\d{4}-\d{2}-\d{2}$/.test(rawOccurredAt)) {
        failures.push({
          row: rowNumber,
          reason: 'occurredAt 必填且须为 YYYY-MM-DD 格式',
        });
        continue;
      }
      const dateObj = new Date(rawOccurredAt);
      if (isNaN(dateObj.getTime())) {
        failures.push({ row: rowNumber, reason: 'occurredAt 日期无效' });
        continue;
      }

      // Validate optional eventId
      let eventId: number | null = null;
      if (rawEventId && rawEventId !== '') {
        eventId = parseInt(rawEventId, 10);
        if (isNaN(eventId) || eventId <= 0) {
          failures.push({ row: rowNumber, reason: 'eventId 须为正整数' });
          continue;
        }
      }

      // Validate optional familyMemberId
      let familyMemberId: number | null = null;
      if (rawFamilyMemberId && rawFamilyMemberId !== '') {
        familyMemberId = parseInt(rawFamilyMemberId, 10);
        if (isNaN(familyMemberId) || familyMemberId <= 0) {
          failures.push({ row: rowNumber, reason: 'familyMemberId 须为正整数' });
          continue;
        }
      }

      // Validate optional remark
      let remark: string | null = null;
      if (rawRemark && rawRemark !== '') {
        if (rawRemark.length > 500) {
          failures.push({ row: rowNumber, reason: 'remark 不得超过 500 字符' });
          continue;
        }
        remark = rawRemark;
      }

      validRecords.push({
        contactId,
        amount,
        direction: rawDirection as Direction,
        categoryId,
        occurredAt: rawOccurredAt,
        eventId,
        familyMemberId,
        remark,
        createdBy: userId,
      });
    }

    if (validRecords.length > 0) {
      await this.giftRecordRepository.save(validRecords);
    }

    return {
      successCount: validRecords.length,
      failCount: failures.length,
      failures,
    };
  }
}
