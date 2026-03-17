import { IsEnum, IsNotEmpty } from 'class-validator';

export class UpdateFamilyMemberStatusDto {
  @IsEnum(['ACTIVE', 'INACTIVE'])
  @IsNotEmpty()
  status: 'ACTIVE' | 'INACTIVE';
}
