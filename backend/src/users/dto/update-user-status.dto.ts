import { IsEnum, IsNotEmpty } from 'class-validator';

export class UpdateUserStatusDto {
  @IsEnum(['ACTIVE', 'DISABLED'])
  @IsNotEmpty()
  status: 'ACTIVE' | 'DISABLED';
}
