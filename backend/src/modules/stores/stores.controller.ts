import { Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { Role } from "../../common/enums/role.enum";
import { Roles } from "../../common/decorators/roles.decorator";
import { RolesGuard } from "../../common/guards/roles.guard";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { StoresService } from "./stores.service";
import { CreateStoreDto } from "./dto/store.dto";

type AuthRequest = {
  user: { sub: string; role: Role };
};

@Controller("stores")
export class StoresController {
  constructor(private readonly storesService: StoresService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SELLER, Role.ADMIN)
  @Get(["mine", "me"])
  listMine(@Req() req: AuthRequest) {
    return this.storesService.listMine(req.user.sub);
  }

  @Get()
  listApproved() {
    return this.storesService.listApproved();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SELLER, Role.ADMIN)
  @Post()
  create(@Body() dto: CreateStoreDto, @Req() req: AuthRequest) {
    return this.storesService.create(req.user.sub, dto);
  }
}
