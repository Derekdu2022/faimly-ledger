import {
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';
import { Direction } from '../../common/enums/direction.enum';

export class UpdateGiftRecordDto {
  @IsInt()
  @IsOptional()
  contactId?: number;

  @IsInt()
  @IsPositive()
  @IsOptional()
  amount?: number;

  @IsEnum(Direction)
  @IsOptional()
  direction?: Direction;

  @IsInt()
  @IsOptional()
  categoryId?: number;

  @IsDateString()
  @IsOptional()
  occurredAt?: string;

  @IsInt()
  @IsOptional()
  eventId?: number;

  @IsInt()
  @IsOptional()
  familyMemberId?: number;

  @IsString()
  @IsOptional()
  @MaxLength(500)
  remark?: string;
}
