import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsInt, IsOptional, IsString, IsUrl, Min } from 'class-validator';

export class CreateSourceDto {
  @ApiProperty({ enum: ['FILE', 'URL'] })
  @IsIn(['FILE', 'URL'])
  kind!: 'FILE' | 'URL';

  @ApiProperty({ required: false, example: 'calculo.pdf' })
  @IsOptional()
  @IsString()
  originalName?: string;

  @ApiProperty({ required: false, example: 204800 })
  @IsOptional()
  @IsInt()
  @Min(0)
  sizeBytes?: number;

  @ApiProperty({ required: false, example: 'application/pdf' })
  @IsOptional()
  @IsString()
  mimeType?: string;

  @ApiProperty({ required: false, example: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' })
  @IsOptional()
  @IsUrl({ require_protocol: true })
  url?: string;
}
