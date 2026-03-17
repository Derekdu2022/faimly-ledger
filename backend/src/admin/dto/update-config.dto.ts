import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class UpdateConfigDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  configKey: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  configValue: string;
}
