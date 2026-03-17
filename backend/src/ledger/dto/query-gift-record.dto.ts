import { Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  IsPositive,
  Min,
} from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { Direction } from '../../common/enums/direction.enum';

export class QueryGiftRecordDto extends PaginationDto {
  @IsInt()
  @IsOptional()
  @Type(() => Number)
  contactId?: number;

  @IsInt()
  @IsOptional()
  @Type(() => Number)
  familyMemberId?: number;

  @IsInt()
  @IsOptional()
  @Type(() => Number)
  categoryId?: number;

  @IsInt()
  @IsOptional()
  @Type(() => Number)
  eventId?: number;

  @IsEnum(Direction)
  @IsOptional()
  direction?: Direction;

  @IsDateString()
  @IsOptional()
  startDate?: string;

  @IsDateString()
  @IsOptional()
  endDate?: string;

  @IsInt()
  @IsPositive()
  @IsOptional()
  @Type(() => Number)
  minAmount?: number;

  @IsInt()
  @IsPositive()
  @IsOptional()
  @Type(() => Number)
  maxAmount?: number;

  @IsEnum(['ASC', 'DESC'])
  @IsOptional()
  order?: 'ASC' | 'DESC' = 'DESC';
}
