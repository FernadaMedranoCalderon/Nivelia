import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateRouteDto {
  @ApiProperty({ example: 'Dominar límites y derivadas básicas' })
  @IsString()
  @MinLength(10)
  objectives!: string;

  @ApiProperty({ example: 'Explica paso a paso y agrega ejemplos aplicados.' })
  @IsString()
  @MinLength(1)
  @MaxLength(1000)
  instructions!: string;

  @ApiProperty({ required: false, example: true })
  @IsOptional()
  @IsBoolean()
  withoutSources?: boolean;
}

export class UpdateRouteDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  name?: string;

  @IsOptional()
  @IsString()
  @MinLength(10)
  objectives?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  instructions?: string;
}
