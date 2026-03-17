import { PaginationDto } from '../../common/dto/pagination.dto';
export declare class QueryEventDto extends PaginationDto {
    keyword?: string;
    startDate?: string;
    endDate?: string;
}
