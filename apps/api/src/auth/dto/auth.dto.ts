import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, Matches, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'demo@nivelia.local' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'Nivelia1!' })
  @IsString()
  @MinLength(8)
  @Matches(/[A-Z]/)
  @Matches(/[a-z]/)
  @Matches(/[0-9]/)
  @Matches(/[^A-Za-z0-9]/)
  password!: string;
}

export class LoginDto {
  @ApiProperty({ example: 'demo@nivelia.local' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'Nivelia1!' })
  @IsString()
  password!: string;
}

export class PasswordResetRequestDto {
  @ApiProperty({ example: 'demo@nivelia.local' })
  @IsEmail()
  email!: string;
}
