import { PaginationDto } from '../../common/dto/pagination.dto';
import { Direction } from '../../common/enums/direction.enum';
export declare class QueryGiftRecordDto extends PaginationDto {
    contactId?: number;
    familyMemberId?: number;
    categoryId?: number;
    eventId?: number;
    direction?: Direction;
    startDate?: string;
    endDate?: string;
    minAmount?: number;
    maxAmount?: number;
    order?: 'ASC' | 'DESC';
}
