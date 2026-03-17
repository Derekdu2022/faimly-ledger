import { Body, Controller, Get, Put, Query } from '@nestjs/common';
import { AdminService } from './admin.service';
import { UpdateConfigDto } from './dto/update-config.dto';
import { QueryAuditLogDto } from './dto/query-audit-log.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@Controller('admin')
@Roles(Role.ADMIN)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('config')
  getAllConfigs() {
    return this.adminService.getAllConfigs();
  }

  @Put('config')
  updateConfig(@Body() dto: UpdateConfigDto) {
    return this.adminService.updateConfig(dto);
  }

  @Get('audit-logs')
  getAuditLogs(@Query() query: QueryAuditLogDto) {
    return this.adminService.getAuditLogs(query);
  }
}
