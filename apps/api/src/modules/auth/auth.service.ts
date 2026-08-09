import { ForbiddenException, Injectable } from '@nestjs/common';
import { UserRole } from 'src/generated/prisma/enums';
import { PrismaService } from 'src/prisma.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwtService: JwtService,) { }

  async loginWithGoogle(user: {
    email: string;
    firstName: string;
    lastName: string
  }): Promise<{ accessToken: string, refreshToken: string }> {
    const existingUser = await this.prisma.user.findUnique({
      where: {
        email: user.email
      }
    });

    if (!existingUser) {
      const newUser = await this.prisma.user.create({
        data: {
          email: user.email,
          firstName: user.firstName,
          lastName: user?.lastName,
        }
      });
      const tokens = await this.getTokens(newUser.id, user.email, UserRole.USER);
      const hashedRefreshToken = await bcrypt.hash(tokens.refreshToken, 10);
      await this.prisma.user.update({
        where: {
          id: newUser.id
        }, data: {
          hashedRefreshToken
        }
      })
      return tokens;
    }

    return await this.getTokens(existingUser.id, user.email, existingUser.role)
  }


  async getTokens(userId: number, email: string, role: UserRole) {
    const jwtPayload = { sub: userId, email, role };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(jwtPayload, {
        secret: process.env.JWT_ACCESS_SECRET,
        expiresIn: parseInt(process.env.JWT_ACCESS_EXPIRES_IN || '900', 10),
      }),
      this.jwtService.signAsync(jwtPayload, {
        secret: process.env.JWT_REFRESH_SECRET,
        expiresIn: parseInt(process.env.JWT_REFRESH_EXPIRES_IN || '604800', 10),
      }),
    ]);

    return {
      accessToken: accessToken,
      refreshToken: refreshToken,
    };
  }

  async login(user: { id: number, email: string }) {
    const tokens = await this.getTokens(user.id, user.email, UserRole.USER);
    await this.updateRefreshTokenHash(user.id, tokens.refreshToken);
    return tokens;
  }

  async updateRefreshTokenHash(userId: number, refreshToken: string) {
    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
    await this.prisma.user.update({
      where: {
        id: userId
      }, data: {
        hashedRefreshToken
      }
    })
  }

  async refreshTokens(userId: number, refreshToken: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user || !user.hashedRefreshToken) {
      throw new ForbiddenException('Access Denied');
    }

    const refreshTokenMatches = await bcrypt.compare(
      refreshToken,
      user.hashedRefreshToken,
    );

    if (!refreshTokenMatches) {
      throw new ForbiddenException('Access Denied');
    }

    // Issue new pair of tokens and update DB (Token Rotation)
    const tokens = await this.getTokens(user.id, user.email, user.role);
    await this.updateRefreshTokenHash(user.id, tokens.refreshToken);
    return tokens;
  }
}
