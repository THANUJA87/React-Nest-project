import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { Role } from "../../common/enums/role.enum";
import { PrismaService } from "../../prisma/prisma.service";
import { CreateProductDto, ProductListQueryDto } from "./dto/product.dto";

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    actor: { sub: string; role: Role },
    dto: CreateProductDto
  ) {
    const store = await this.prisma.store.findUnique({
      where: { id: dto.storeId },
      select: { id: true, ownerId: true },
    });
    if (!store) throw new NotFoundException("Store not found");
    if (actor.role !== Role.ADMIN && store.ownerId !== actor.sub) {
      throw new ForbiddenException("Not allowed to manage this store");
    }

    const slugBase = dto.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const slug = `${slugBase}-${Date.now()}`;

    return this.prisma.product.create({
      data: {
        storeId: dto.storeId,
        title: dto.title,
        slug,
        description: dto.description,
        price: new Prisma.Decimal(dto.price),
        stock: dto.stock,
        imageUrl: dto.imageUrl,
      },
    });
  }

  async list(query: ProductListQueryDto) {
    const skip = (query.page - 1) * query.limit;
    const where: Prisma.ProductWhereInput = {
      isActive: true,
      ...(query.storeId ? { storeId: query.storeId } : {}),
      ...(query.q
        ? {
            OR: [
              { title: { contains: query.q, mode: "insensitive" } },
              { description: { contains: query.q, mode: "insensitive" } },
            ],
          }
        : {}),
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.product.findMany({
        where,
        skip,
        take: query.limit,
        orderBy: { createdAt: "desc" },
        include: {
          store: {
            select: { name: true },
          },
        },
      }),
      this.prisma.product.count({ where }),
    ]);

    return {
      items,
      page: query.page,
      limit: query.limit,
      total,
      totalPages: Math.ceil(total / query.limit),
    };
  }
}
