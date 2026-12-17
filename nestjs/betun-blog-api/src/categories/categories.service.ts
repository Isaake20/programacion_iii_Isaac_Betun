import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  // ── CREATE ──────────────────────────────────────────
  async create(dto: CreateCategoryDto): Promise<Category> {
    const name = dto.name.trim();
    const slug = dto.slug ?? this.generarSlug(name);
    await this.validarRepetidos(name, slug);
    const category = this.categoryRepository.create({
      name,
      slug,
      description: dto.description ?? null,
    });
    return this.categoryRepository.save(category);
  }

  // ── READ ────────────────────────────────────────────
  async findAll(): Promise<Category[]> {
    return this.categoryRepository.find({ order: { name: 'ASC' } });
  }

  async findOne(id: string): Promise<Category> {
    const category = await this.categoryRepository.findOne({ where: { id } });
    if (!category) {
      throw new NotFoundException(`No existe una categoría con el id ${id}`);
    }
    return category;
  }

  async findBySlug(slug: string): Promise<Category> {
    const category = await this.categoryRepository.findOne({ where: { slug } });
    if (!category) {
      throw new NotFoundException(
        `No existe una categoría con el slug ${slug}`,
      );
    }
    return category;
  }

  // ── UPDATE ──────────────────────────────────────────
  async update(id: string, dto: UpdateCategoryDto): Promise<Category> {
    const category = await this.findOne(id);

    if (dto.name !== undefined) {
      category.name = dto.name.trim();
      category.slug = this.generarSlug(category.name); // se regenera
    }
    if (dto.slug) category.slug = dto.slug;
    if (dto.description !== undefined) {
      category.description = dto.description;
    }

    await this.validarRepetidos(category.name, category.slug, id);
    return this.categoryRepository.save(category);
  }

  // ── DELETE ──────────────────────────────────────────
  async remove(id: string): Promise<void> {
    const category = await this.findOne(id);
    await this.categoryRepository.remove(category);
  }

  /** "Programación Web" → "programacion-web" */
  private generarSlug(texto: string): string {
    const slug = texto
      .normalize('NFD') // separa la letra de su tilde
      .replace(/[\u0300-\u036f]/g, '') // quita las tildes
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    if (!slug) {
      throw new BadRequestException('El nombre debe tener letras o números');
    }
    return slug;
  }

  private async validarRepetidos(name: string, slug: string, id?: string) {
    const repetidas = await this.categoryRepository.find({
      where: [{ name }, { slug }], // OR
    });
    const otra = repetidas.find((category) => category.id !== id);
    if (otra) {
      throw new ConflictException(
        otra.name === name
          ? 'Ya existe una categoría con ese nombre'
          : 'Ya existe una categoría con ese slug',
      );
    }
  }
}
