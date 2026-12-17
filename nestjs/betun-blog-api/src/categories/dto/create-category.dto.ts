import {
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

export class CreateCategoryDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre de la categoría es obligatorio' })
  @MaxLength(100)
  name!: string;

  // Si no se envía, se genera a partir del nombre
  @IsOptional()
  @IsString()
  @MaxLength(120)
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'El slug solo acepta minúsculas, números y guiones',
  })
  slug?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string | null;
}
