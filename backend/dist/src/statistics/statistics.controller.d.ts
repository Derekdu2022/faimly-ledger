import type { Response } from 'express';
import { StatisticsService } from './statistics.service';
import { QueryStatisticsDto, QueryTrendDto } from './dto/query-statistics.dto';
export declare class StatisticsController {
    private readonly statisticsService;
    constructor(statisticsService: StatisticsService);
    getOverview(query: QueryStatisticsDto, req: any): Promise<import("./statistics.service").OverviewResult>;
    getByCategory(query: QueryStatisticsDto, req: any): Promise<import("./statistics.service").ByCategoryItem[]>;
    getByContact(query: QueryStatisticsDto, req: any): Promise<import("./statistics.service").ByContactItem[]>;
    getTrend(query: QueryTrendDto, req: any): Promise<import("./statistics.service").TrendItem[]>;
    exportCsv(query: QueryStatisticsDto, req: any, res: Response): Promise<void>;
}
