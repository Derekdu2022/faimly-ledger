import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateFamilyMemberDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  name: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  relation: string;

  @IsString()
  @IsOptional()
  @MaxLength(20)
  phone?: string;
}
