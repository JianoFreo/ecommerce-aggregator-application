import { Transform, TransformFnParams } from 'class-transformer';
import { IsArray, IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';

export class ProductQueryDto {
  @IsOptional()
  @IsString()
  q?: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @Transform(({ value }: TransformFnParams) => Number(value))
  @IsNumber()
  @Min(1)
  @Max(50)
  limit = 24;

  @IsOptional()
  @Transform(({ value }: TransformFnParams) => (Array.isArray(value) ? value : [value]))
  @IsArray()
  sources?: string[];
}
