import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { envs } from '../config/envs';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  validatePassword(password: string): boolean {
    return password === envs.AUTH_PASSWORD;
  }

  generateTokens() {
    const payload = { authorized: true };
    
    const accessToken = this.jwtService.sign(payload, {
      secret: envs.JWT_SECRET,
      expiresIn: '15m',
    });
    
    const refreshToken = this.jwtService.sign(payload, {
      secret: envs.REFRESH_TOKEN_SECRET,
      expiresIn: '7d',
    });

    return {
      access_token: accessToken,
      refresh_token: refreshToken,
    };
  }

  generateToken(): string {
    const payload = { authorized: true };
    return this.jwtService.sign(payload);
  }

  validateRefreshToken(refreshToken: string): boolean {
    try {
      this.jwtService.verify(refreshToken, {
        secret: envs.REFRESH_TOKEN_SECRET,
      });
      return true;
    } catch {
      return false;
    }
  }

  refreshTokens(refreshToken: string) {
    if (!this.validateRefreshToken(refreshToken)) {
      throw new UnauthorizedException('Invalid refresh token');
    }
    
    return this.generateTokens();
  }
}