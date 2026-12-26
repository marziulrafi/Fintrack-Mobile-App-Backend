import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsString, Length, MaxLength, MinLength } from 'class-validator';
import { toTrimmed, toTrimmedLowercase } from '../../common/validation/transforms';

export class RegisterDto {
  @ApiProperty({ example: 'Rahim Uddin', minLength: 2, maxLength: 100 })
  @Transform(toTrimmed)
  @IsString()
  @Length(2, 100)
  name: string;

  @ApiProperty({ example: 'rahim@example.com' })
  @Transform(toTrimmedLowercase)
  @IsEmail()
  @MaxLength(255)
  email: string;

  @ApiProperty({ example: 'secret123', minLength: 8, maxLength: 72 })
  @IsString()
  @MinLength(8)
  @MaxLength(72)
  password: string;
}
