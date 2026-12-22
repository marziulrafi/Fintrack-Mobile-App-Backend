import { ApiProperty } from '@nestjs/swagger';
import { Matches } from 'class-validator';
import { MONTH_PATTERN } from '../validation/patterns';

export class MonthQueryDto {
  @ApiProperty({ example: '2026-12', description: 'Month in YYYY-MM format' })
  @Matches(MONTH_PATTERN, { message: 'month must be in YYYY-MM format' })
  month: string;
}
