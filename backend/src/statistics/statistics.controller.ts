import {
  Controller,
  Get,
  Query,
  Request,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import { StatisticsService } from './statistics.service';
import { QueryStatisticsDto, QueryTrendDto } from './dto/query-statistics.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@Controller('statistics')
@Roles(Role.ADMIN, Role.MEMBER)
export class StatisticsController {
  constructor(private readonly statisticsService: StatisticsService) {}

  @Get('overview')
  getOverview(@Query() query: QueryStatisticsDto, @Request() req: any) {
    return this.statisticsService.getOverview(
      req.user.userId,
      req.user.role,
      query.startDate,
      query.endDate,
    );
  }

  @Get('by-category')
  getByCategory(@Query() query: QueryStatisticsDto, @Request() req: any) {
    return this.statisticsService.getByCategory(
      req.user.userId,
      req.user.role,
      query.startDate,
      query.endDate,
    );
  }

  @Get('by-contact')
  getByContact(@Query() query: QueryStatisticsDto, @Request() req: any) {
    return this.statisticsService.getByContact(
      req.user.userId,
      req.user.role,
      query.startDate,
      query.endDate,
    );
  }

  @Get('trend')
  getTrend(@Query() query: QueryTrendDto, @Request() req: any) {
    return this.statisticsService.getTrend(
      req.user.userId,
      req.user.role,
      query.year,
    );
  }

  @Get('export')
  async exportCsv(
    @Query() query: QueryStatisticsDto,
    @Request() req: any,
    @Res() res: Response,
  ) {
    const buffer = await this.statisticsService.exportCsv(
      req.user.userId,
      req.user.role,
      query.startDate,
      query.endDate,
    );
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="statistics.csv"',
    );
    res.send(buffer);
  }
}
