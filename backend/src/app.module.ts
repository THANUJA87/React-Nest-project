import { Module } from "@nestjs/common";
import { RolesGuard } from "./common/guards/roles.guard";
import { AuthModule } from "./modules/auth/auth.module";
import { ProductsModule } from "./modules/products/products.module";
import { StoresModule } from "./modules/stores/stores.module";
import { PrismaModule } from "./prisma/prisma.module";

@Module({
  imports: [PrismaModule, AuthModule, StoresModule, ProductsModule],
  providers: [RolesGuard],
})
export class AppModule {}
