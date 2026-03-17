import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateFamilyMemberDto {
  @IsString()
  @IsOptional()
  @MaxLength(50)
  name?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  relation?: string;

  @IsString()
  @IsOptional()
  @MaxLength(20)
  phone?: string;
}
