import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  const prisma = {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn()
    },
    authAttempt: {
      create: jest.fn()
    }
  };

  let service: AuthService;

  beforeEach(async () => {
    jest.clearAllMocks();
    const module = await Test.createTestingModule({
      providers: [
        AuthService,
        JwtService,
        { provide: PrismaService, useValue: prisma },
        { provide: ConfigService, useValue: { get: (key: string) => (key === 'JWT_SECRET' ? 'test-secret' : '1d') } }
      ]
    })
      .compile();

    service = module.get(AuthService);
  });

  it('registers users with a hashed password', async () => {
    prisma.user.findUnique.mockResolvedValue(null);
    prisma.user.create.mockResolvedValue({ id: 'u1', email: 'demo@nivelia.local' });
    const result = await service.register({ email: 'demo@nivelia.local', password: 'Nivelia1!' });
    expect(result.accessToken).toEqual(expect.any(String));
    expect(prisma.user.create.mock.calls[0][0].data.passwordHash).not.toBe('Nivelia1!');
  });

  it('locks an account after five failed attempts', async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: 'u1',
      email: 'demo@nivelia.local',
      passwordHash: await bcrypt.hash('Nivelia1!', 4),
      failedLoginCount: 4,
      lockedUntil: null
    });
    await expect(service.login({ email: 'demo@nivelia.local', password: 'Wrong1!' })).rejects.toThrow('bloqueada');
    expect(prisma.user.update.mock.calls[0][0].data.lockedUntil).toBeInstanceOf(Date);
  });
});
