import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CreateStoreDto } from "./dto/store.dto";

@Injectable()
export class StoresService {
  constructor(private readonly prisma: PrismaService) {}

  async create(ownerId: string, dto: CreateStoreDto) {
    const slugBase = dto.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const slug = `${slugBase}-${Date.now()}`;

    return this.prisma.store.create({
      data: {
        ownerId,
        name: dto.name,
        slug,
        logoUrl: dto.logoUrl,
        description: dto.description,
      },
    });
  }

  listApproved() {
    return this.prisma.store.findMany({
      where: { status: "APPROVED" },
      orderBy: { createdAt: "desc" },
    });
  }

  listMine(ownerId: string) {
    return this.prisma.store.findMany({
      where: { ownerId },
      orderBy: { createdAt: "desc" },
    });
  }
}
