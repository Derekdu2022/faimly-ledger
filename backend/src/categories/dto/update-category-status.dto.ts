import { IsEnum, IsNotEmpty } from 'class-validator';

export class UpdateCategoryStatusDto {
  @IsEnum(['ACTIVE', 'INACTIVE'])
  @IsNotEmpty()
  status: 'ACTIVE' | 'INACTIVE';
}
