import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class AssessmentAttemptDto {
  @ApiProperty({ example: 'El criterio principal es comprobar la consistencia del resultado.' })
  @IsString()
  answer!: string;

  @ApiProperty({ required: false, example: 32000 })
  @IsOptional()
  @IsInt()
  @Min(0)
  responseTimeMs?: number;
}
