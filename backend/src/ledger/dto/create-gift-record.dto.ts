import {
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';
import { Direction } from '../../common/enums/direction.enum';

export class CreateGiftRecordDto {
  @IsInt()
  @IsNotEmpty()
  contactId: number;

  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  amount: number;

  @IsEnum(Direction)
  @IsNotEmpty()
  direction: Direction;

  @IsInt()
  @IsNotEmpty()
  categoryId: number;

  @IsDateString()
  @IsNotEmpty()
  occurredAt: string;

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
