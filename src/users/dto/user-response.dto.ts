import { ApiProperty } from '@nestjs/swagger';
import type { User } from '../user.entity';

export class UserResponseDto {
  @ApiProperty({ example: '3f6c2a9e-8b1d-4c7a-9e2f-1a2b3c4d5e6f' })
  id: string;

  @ApiProperty({ example: 'Rahim Uddin' })
  name: string;

  @ApiProperty({ example: 'rahim@example.com' })
  email: string;

  @ApiProperty({ example: 'BDT' })
  currency: string;

  @ApiProperty({ example: '2026-12-10T08:30:00.000Z' })
  createdAt: Date;

  static from(user: User): UserResponseDto {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      currency: user.currency,
      createdAt: user.createdAt,
    };
  }
}
