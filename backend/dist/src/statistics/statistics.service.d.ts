import { Repository } from 'typeorm';
import { GiftRecord } from '../ledger/entities/gift-record.entity';
import { Role } from '../common/enums/role.enum';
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
export declare class StatisticsService {
    private readonly giftRecordRepository;
    constructor(giftRecordRepository: Repository<GiftRecord>);
    getOverview(userId: number, role: Role, startDate?: string, endDate?: string): Promise<OverviewResult>;
    getByCategory(userId: number, role: Role, startDate?: string, endDate?: string): Promise<ByCategoryItem[]>;
    getByContact(userId: number, role: Role, startDate?: string, endDate?: string): Promise<ByContactItem[]>;
    getTrend(userId: number, role: Role, year?: number): Promise<TrendItem[]>;
    exportCsv(userId: number, role: Role, startDate?: string, endDate?: string): Promise<Buffer>;
}
