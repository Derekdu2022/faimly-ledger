import { PaginationDto } from '../../common/dto/pagination.dto';
export declare class QueryAuditLogDto extends PaginationDto {
    action?: string;
    entityType?: string;
    operatorId?: number;
    startDate?: string;
    endDate?: string;
}
