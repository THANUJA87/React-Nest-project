import { ConflictException, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Role } from "../../common/enums/role.enum";
import { PrismaService } from "../../prisma/prisma.service";
import { LoginDto, RefreshTokenDto, RegisterDto } from "./dto/auth.dto";
import * as bcrypt from "bcrypt";
import { createHash } from "crypto";

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (existing) throw new ConflictException("Email already in use");

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: { email: dto.email, passwordHash, role: dto.role },
    });

    const tokens = this.issueTokens(user.id, user.email, user.role as Role);
    await this.storeRefreshToken(user.id, tokens.refreshToken);
    return tokens;
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) throw new UnauthorizedException("Invalid credentials");

    const match = await bcrypt.compare(dto.password, user.passwordHash);
    if (!match) throw new UnauthorizedException("Invalid credentials");

    const tokens = this.issueTokens(user.id, user.email, user.role as Role);
    await this.storeRefreshToken(user.id, tokens.refreshToken);
    return tokens;
  }

  async refresh(dto: RefreshTokenDto) {
    const payload = await this.jwt.verifyAsync<{
      sub: string;
      email: string;
      role: Role;
    }>(dto.refreshToken, {
      secret: process.env.JWT_SECRET || "dev-secret",
    });

    const tokenHash = this.hashToken(dto.refreshToken);
    const existing = await this.prisma.refreshToken.findFirst({
      where: {
        userId: payload.sub,
        tokenHash,
        revokedAt: null,
        expiresAt: { gt: new Date() },
      },
    });
    if (!existing) throw new UnauthorizedException("Invalid refresh token");

    await this.prisma.refreshToken.update({
      where: { id: existing.id },
      data: { revokedAt: new Date() },
    });

    const tokens = this.issueTokens(payload.sub, payload.email, payload.role);
    await this.storeRefreshToken(payload.sub, tokens.refreshToken);
    return tokens;
  }

  async logout(dto: RefreshTokenDto) {
    const tokenHash = this.hashToken(dto.refreshToken);
    await this.prisma.refreshToken.updateMany({
      where: { tokenHash, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    return { success: true };
  }

  private issueTokens(userId: string, email: string, role: Role) {
    const payload = { sub: userId, email, role };
    return {
      accessToken: this.jwt.sign(payload, { expiresIn: "15m" }),
      refreshToken: this.jwt.sign(payload, { expiresIn: "7d" }),
    };
  }

  private async storeRefreshToken(userId: string, refreshToken: string) {
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await this.prisma.refreshToken.create({
      data: {
        userId,
        tokenHash: this.hashToken(refreshToken),
        expiresAt,
      },
    });
  }

  private hashToken(token: string) {
    return createHash("sha256").update(token).digest("hex");
  }
}
