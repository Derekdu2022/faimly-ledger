import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GiftRecord } from '../ledger/entities/gift-record.entity';
import { Role } from '../common/enums/role.enum';
import { Direction } from '../common/enums/direction.enum';

export interface OverviewResult {
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
}

export interface ByCategoryItem {
  categoryId: number;
  categoryName: string;
  incomeTotal: number;
  expenseTotal: number;
  recordCount: number;
}

export interface ByContactItem {
  contactId: number;
  contactName: string;
  incomeTotal: number;
  expenseTotal: number;
  netBalance: number;
}

export interface TrendItem {
  year: number;
  month: number;
  incomeTotal: number;
  expenseTotal: number;
}

@Injectable()
export class StatisticsService {
  constructor(
    @InjectRepository(GiftRecord)
    private readonly giftRecordRepository: Repository<GiftRecord>,
  ) {}

  async getOverview(
    userId: number,
    role: Role,
    startDate?: string,
    endDate?: string,
  ): Promise<OverviewResult> {
    const qb = this.giftRecordRepository
      .createQueryBuilder('record')
      .select('record.direction', 'direction')
      .addSelect('SUM(record.amount)', 'total');

    if (role === Role.MEMBER) {
      qb.andWhere('record.createdBy = :userId', { userId });
    }
    if (startDate) {
      qb.andWhere('record.occurredAt >= :startDate', { startDate });
    }
    if (endDate) {
      qb.andWhere('record.occurredAt <= :endDate', { endDate });
    }

    qb.groupBy('record.direction');

    const rows: { direction: string; total: string }[] = await qb.getRawMany();

    let totalIncome = 0;
    let totalExpense = 0;
    for (const row of rows) {
      if (row.direction === Direction.INCOME) {
        totalIncome = Number(row.total) || 0;
      } else if (row.direction === Direction.EXPENSE) {
        totalExpense = Number(row.total) || 0;
      }
    }

    return {
      totalIncome,
      totalExpense,
      netBalance: totalIncome - totalExpense,
    };
  }

  async getByCategory(
    userId: number,
    role: Role,
    startDate?: string,
    endDate?: string,
  ): Promise<ByCategoryItem[]> {
    const qb = this.giftRecordRepository
      .createQueryBuilder('record')
      .innerJoin('record.category', 'category')
      .select('record.categoryId', 'categoryId')
      .addSelect('category.name', 'categoryName')
      .addSelect(
        `SUM(CASE WHEN record.direction = '${Direction.INCOME}' THEN record.amount ELSE 0 END)`,
        'incomeTotal',
      )
      .addSelect(
        `SUM(CASE WHEN record.direction = '${Direction.EXPENSE}' THEN record.amount ELSE 0 END)`,
        'expenseTotal',
      )
      .addSelect('COUNT(record.id)', 'recordCount');

    if (role === Role.MEMBER) {
      qb.andWhere('record.createdBy = :userId', { userId });
    }
    if (startDate) {
      qb.andWhere('record.occurredAt >= :startDate', { startDate });
    }
    if (endDate) {
      qb.andWhere('record.occurredAt <= :endDate', { endDate });
    }

    qb.groupBy('record.categoryId').addGroupBy('category.name');

    const rows = await qb.getRawMany();
    return rows.map((r) => ({
      categoryId: Number(r.categoryId),
      categoryName: r.categoryName,
      incomeTotal: Number(r.incomeTotal) || 0,
      expenseTotal: Number(r.expenseTotal) || 0,
      recordCount: Number(r.recordCount) || 0,
    }));
  }

  async getByContact(
    userId: number,
    role: Role,
    startDate?: string,
    endDate?: string,
  ): Promise<ByContactItem[]> {
    const qb = this.giftRecordRepository
      .createQueryBuilder('record')
      .innerJoin('record.contact', 'contact')
      .select('record.contactId', 'contactId')
      .addSelect('contact.name', 'contactName')
      .addSelect(
        `SUM(CASE WHEN record.direction = '${Direction.INCOME}' THEN record.amount ELSE 0 END)`,
        'incomeTotal',
      )
      .addSelect(
        `SUM(CASE WHEN record.direction = '${Direction.EXPENSE}' THEN record.amount ELSE 0 END)`,
        'expenseTotal',
      );

    if (role === Role.MEMBER) {
      qb.andWhere('record.createdBy = :userId', { userId });
    }
    if (startDate) {
      qb.andWhere('record.occurredAt >= :startDate', { startDate });
    }
    if (endDate) {
      qb.andWhere('record.occurredAt <= :endDate', { endDate });
    }

    qb.groupBy('record.contactId')
      .addGroupBy('contact.name')
      .orderBy(
        `SUM(CASE WHEN record.direction = '${Direction.INCOME}' THEN record.amount ELSE 0 END) - SUM(CASE WHEN record.direction = '${Direction.EXPENSE}' THEN record.amount ELSE 0 END)`,
        'DESC',
      );

    const rows = await qb.getRawMany();
    return rows.map((r) => {
      const incomeTotal = Number(r.incomeTotal) || 0;
      const expenseTotal = Number(r.expenseTotal) || 0;
      return {
        contactId: Number(r.contactId),
        contactName: r.contactName,
        incomeTotal,
        expenseTotal,
        netBalance: incomeTotal - expenseTotal,
      };
    });
  }

  async getTrend(
    userId: number,
    role: Role,
    year?: number,
  ): Promise<TrendItem[]> {
    const qb = this.giftRecordRepository
      .createQueryBuilder('record')
      .select('YEAR(record.occurredAt)', 'year')
      .addSelect('MONTH(record.occurredAt)', 'month')
      .addSelect(
        `SUM(CASE WHEN record.direction = '${Direction.INCOME}' THEN record.amount ELSE 0 END)`,
        'incomeTotal',
      )
      .addSelect(
        `SUM(CASE WHEN record.direction = '${Direction.EXPENSE}' THEN record.amount ELSE 0 END)`,
        'expenseTotal',
      );

    if (role === Role.MEMBER) {
      qb.andWhere('record.createdBy = :userId', { userId });
    }
    if (year) {
      qb.andWhere('YEAR(record.occurredAt) = :year', { year });
    }

    qb.groupBy('YEAR(record.occurredAt)')
      .addGroupBy('MONTH(record.occurredAt)')
      .orderBy('YEAR(record.occurredAt)', 'ASC')
      .addOrderBy('MONTH(record.occurredAt)', 'ASC');

    const rows = await qb.getRawMany();
    return rows.map((r) => ({
      year: Number(r.year),
      month: Number(r.month),
      incomeTotal: Number(r.incomeTotal) || 0,
      expenseTotal: Number(r.expenseTotal) || 0,
    }));
  }

  async exportCsv(
    userId: number,
    role: Role,
    startDate?: string,
    endDate?: string,
  ): Promise<Buffer> {
    const [overview, byCategory, byContact, trend] = await Promise.all([
      this.getOverview(userId, role, startDate, endDate),
      this.getByCategory(userId, role, startDate, endDate),
      this.getByContact(userId, role, startDate, endDate),
      this.getTrend(userId, role),
    ]);

    const sections: string[] = [];

    // Overview section
    sections.push('=== 总览统计 ===');
    sections.push('总收入,总支出,净差额');
    sections.push(
      `${overview.totalIncome},${overview.totalExpense},${overview.netBalance}`,
    );
    sections.push('');

    // By category section
    sections.push('=== 按分类汇总 ===');
    sections.push('分类ID,分类名称,收入合计,支出合计,记录条数');
    for (const item of byCategory) {
      sections.push(
        `${item.categoryId},${escapeCsvValue(item.categoryName)},${item.incomeTotal},${item.expenseTotal},${item.recordCount}`,
      );
    }
    sections.push('');

    // By contact section
    sections.push('=== 按联系人汇总 ===');
    sections.push('联系人ID,联系人姓名,累计收入,累计支出,净差额');
    for (const item of byContact) {
      sections.push(
        `${item.contactId},${escapeCsvValue(item.contactName)},${item.incomeTotal},${item.expenseTotal},${item.netBalance}`,
      );
    }
    sections.push('');

    // Trend section
    sections.push('=== 月度趋势 ===');
    sections.push('年,月,收入合计,支出合计');
    for (const item of trend) {
      sections.push(
        `${item.year},${item.month},${item.incomeTotal},${item.expenseTotal}`,
      );
    }

    const csvString = sections.join('\n');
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
