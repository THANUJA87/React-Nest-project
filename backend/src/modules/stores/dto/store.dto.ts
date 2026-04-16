import { IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CreateStoreDto {
  @IsString()
  @MinLength(2)
  @MaxLength(80)
  name!: string;

  @IsOptional()
  @IsString()
  logoUrl?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;
}
