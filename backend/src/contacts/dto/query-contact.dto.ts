import { IsOptional, IsString, MaxLength } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto';

export class QueryContactDto extends PaginationDto {
  @IsString()
  @IsOptional()
  @MaxLength(100)
  keyword?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  relationTag?: string;
}
