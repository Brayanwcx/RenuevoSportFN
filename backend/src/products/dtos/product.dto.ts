import {
    IsString,
    IsNotEmpty,
    IsOptional,
    IsBoolean,
    IsNumber,
    IsInt,
    Min,
} from 'class-validator';
import { PartialType, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateProductDto {
    @IsString()
    @IsNotEmpty()
    @ApiProperty({ example: 'Camiseta Deportiva Adidas Climalite' })
    readonly name: string;

    @IsString()
    @IsOptional()
    @ApiPropertyOptional({ example: 'Camiseta deportiva de alto rendimiento' })
    readonly description?: string;

    @IsString()
    @IsOptional()
    @ApiPropertyOptional({ example: 'CAM-ADI-001' })
    readonly sku?: string;

    @IsString()
    @IsOptional()
    @ApiPropertyOptional({ example: '7702000000123' })
    readonly barcode?: string;

    @IsNumber()
    @Min(0)
    @IsOptional()
    @Type(() => Number)
    @ApiPropertyOptional({ example: 45000 })
    readonly purchasePrice?: number;

    @IsNumber()
    @Min(0)
    @Type(() => Number)
    @ApiProperty({ example: 89900 })
    readonly salePrice: number;

    @IsInt()
    @Min(0)
    @Type(() => Number)
    @ApiProperty({ example: 25 })
    readonly stock: number;

    @IsInt()
    @Min(0)
    @IsOptional()
    @Type(() => Number)
    @ApiPropertyOptional({ example: 5 })
    readonly minStock?: number;

    @IsString()
    @IsOptional()
    @ApiPropertyOptional({ example: 'M' })
    readonly size?: string;

    @IsString()
    @IsOptional()
    @ApiPropertyOptional({ example: 'Negro/Blanco' })
    readonly color?: string;

    @IsInt()
    @IsOptional()
    @Type(() => Number)
    @ApiPropertyOptional({ example: 1, description: 'ID de la categoría' })
    readonly categoryId?: number;

    @IsInt()
    @IsOptional()
    @Type(() => Number)
    @ApiPropertyOptional({ example: 1, description: 'ID de la marca' })
    readonly brandId?: number;

    @IsBoolean()
    @IsOptional()
    @ApiPropertyOptional({ default: true })
    readonly isActive?: boolean;
}

export class UpdateProductDto extends PartialType(CreateProductDto) {}
