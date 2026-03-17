import { Direction } from '../../common/enums/direction.enum';
export declare class UpdateGiftRecordDto {
    contactId?: number;
    amount?: number;
    direction?: Direction;
    categoryId?: number;
    occurredAt?: string;
    eventId?: number;
    familyMemberId?: number;
    remark?: string;
}
