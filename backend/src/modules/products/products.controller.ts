import { Body, Controller, Get, Post, Query, Req, UseGuards } from "@nestjs/common";
import { Role } from "../../common/enums/role.enum";
import { RolesGuard } from "../../common/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { CreateProductDto, ProductListQueryDto } from "./dto/product.dto";
import { ProductsService } from "./products.service";

type AuthRequest = {
  user: { sub: string; email: string; role: Role };
};

@Controller("products")
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  list(@Query() query: ProductListQueryDto) {
    return this.productsService.list(query);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SELLER, Role.ADMIN)
  @Post()
  create(@Body() dto: CreateProductDto, @Req() req: AuthRequest) {
    return this.productsService.create(req.user, dto);
  }
}
