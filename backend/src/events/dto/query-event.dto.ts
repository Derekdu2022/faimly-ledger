import { IsDateString, IsOptional, IsString, MaxLength } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto';

export class QueryEventDto extends PaginationDto {
  @IsString()
  @IsOptional()
  @MaxLength(100)
  keyword?: string;

  @IsDateString()
  @IsOptional()
  startDate?: string;

  @IsDateString()
  @IsOptional()
  endDate?: string;
}
