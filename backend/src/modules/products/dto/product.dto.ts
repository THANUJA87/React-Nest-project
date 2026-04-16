import { Transform } from "class-transformer";
import { IsInt, IsNumber, IsOptional, IsString, MaxLength, Min } from "class-validator";
import { PaginationQueryDto } from "../../../common/dto/pagination-query.dto";

export class CreateProductDto {
  @IsString()
  storeId!: string;

  @IsString()
  @MaxLength(120)
  title!: string;

  @IsString()
  @MaxLength(2000)
  description!: string;

  @Transform(({ value }) => Number(value))
  @IsNumber()
  @Min(0)
  price!: number;

  @Transform(({ value }) => Number(value))
  @IsInt()
  @Min(0)
  stock!: number;

  @IsOptional()
  @IsString()
  imageUrl?: string;
}

export class ProductListQueryDto extends PaginationQueryDto {
  @IsOptional()
  @IsString()
  storeId?: string;
}
