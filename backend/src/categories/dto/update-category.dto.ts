import { IsNumber, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class UpdateCategoryDto {
  @IsString()
  @IsOptional()
  @MaxLength(50)
  name?: string;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  icon?: string;

  @IsNumber()
  @IsOptional()
  @Min(0)
  sortOrder?: number;
}
