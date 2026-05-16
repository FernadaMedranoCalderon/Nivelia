import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { emailSchema, passwordSchema } from '@nivelia/shared';
import * as bcrypt from 'bcrypt';
import { createHash } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto, RegisterDto } from './dto/auth.dto';

const LOCK_THRESHOLD = 5;
const LOCK_MINUTES = 15;

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService
  ) {}

  async register(dto: RegisterDto) {
    const email = emailSchema.parse(dto.email.toLowerCase().trim());
    passwordSchema.parse(dto.password);
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) {
      throw new BadRequestException('No fue posible crear la cuenta con los datos ingresados.');
    }
    const passwordHash = await bcrypt.hash(dto.password, 12);
    const user = await this.prisma.user.create({ data: { email, passwordHash } });
    return this.issueToken(user.id, user.email);
  }

  async login(dto: LoginDto, ip?: string) {
    const email = dto.email.toLowerCase().trim();
    const user = await this.prisma.user.findUnique({ where: { email } });
    const genericError = new UnauthorizedException('Credenciales inválidas.');
    if (!user) {
      await this.logAttempt(null, email, false, ip);
      throw genericError;
    }
    if (user.lockedUntil && user.lockedUntil > new Date()) {
      await this.logAttempt(user.id, email, false, ip);
      throw new UnauthorizedException('La cuenta está bloqueada temporalmente. Intenta más tarde.');
    }
    const valid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!valid) {
      const failedLoginCount = user.failedLoginCount + 1;
      const lockedUntil = failedLoginCount >= LOCK_THRESHOLD ? new Date(Date.now() + LOCK_MINUTES * 60 * 1000) : null;
      await this.prisma.user.update({ where: { id: user.id }, data: { failedLoginCount, lockedUntil } });
      await this.logAttempt(user.id, email, false, ip);
      if (lockedUntil) {
        throw new UnauthorizedException('La cuenta está bloqueada temporalmente. Intenta más tarde.');
      }
      throw genericError;
    }
    await this.prisma.user.update({ where: { id: user.id }, data: { failedLoginCount: 0, lockedUntil: null } });
    await this.logAttempt(user.id, email, true, ip);
    return this.issueToken(user.id, user.email);
  }

  async requestPasswordReset(emailInput: string) {
    const email = emailInput.toLowerCase().trim();
    const user = await this.prisma.user.findUnique({ where: { email } });
    await this.logAttempt(user?.id ?? null, email, true);
    return {
      ok: true,
      message: 'Si el correo existe, se enviarán instrucciones para recuperar el acceso.'
    };
  }

  private async issueToken(id: string, email: string) {
    const signOptions = {
      secret: this.config.get<string>('JWT_SECRET') ?? 'local-dev-secret',
      expiresIn: this.config.get<string>('JWT_EXPIRES_IN') ?? '1d'
    } as Parameters<JwtService['signAsync']>[1];
    const accessToken = await this.jwt.signAsync(
      { sub: id, email },
      signOptions
    );
    return { accessToken, user: { id, email } };
  }

  private async logAttempt(userId: string | null, email: string, success: boolean, ip?: string) {
    await this.prisma.authAttempt.create({
      data: {
        userId,
        emailHash: createHash('sha256').update(email).digest('hex'),
        success,
        ip
      }
    });
  }
}
