import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { toTrimmedLowercase } from '../../common/validation/transforms';

export class LoginDto {
  @ApiProperty({ example: 'rahim@example.com' })
  @Transform(toTrimmedLowercase)
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'secret123' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(72)
  password: string;
}
