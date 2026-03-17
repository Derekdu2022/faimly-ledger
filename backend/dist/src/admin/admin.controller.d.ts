import { AdminService } from './admin.service';
import { UpdateConfigDto } from './dto/update-config.dto';
import { QueryAuditLogDto } from './dto/query-audit-log.dto';
export declare class AdminController {
    private readonly adminService;
    constructor(adminService: AdminService);
    getAllConfigs(): Promise<import("./entities/system-config.entity").SystemConfig[]>;
    updateConfig(dto: UpdateConfigDto): Promise<import("./entities/system-config.entity").SystemConfig>;
    getAuditLogs(query: QueryAuditLogDto): Promise<import("../common").PaginatedResponse<import("../audit/entities/audit-log.entity").AuditLog>>;
}
