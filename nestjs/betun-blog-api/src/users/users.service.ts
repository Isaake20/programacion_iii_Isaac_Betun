import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './user.entity';

const RONDAS_BCRYPT = 10;

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // ── CREATE ──────────────────────────────────────────
  async create(dto: CreateUserDto): Promise<User> {
    const email = dto.email.trim().toLowerCase();
    const username = dto.username.trim();
    const existente = await this.userRepository.findOne({
      where: [{ email }, { username }], // un arreglo en `where` significa OR
    });
    if (existente) {
      throw new ConflictException(
        existente.email === email
          ? 'Ya existe un usuario con ese correo'
          : 'Ese nombre de usuario ya está tomado',
      );
    }
    const user = this.userRepository.create({
      username,
      email,
      password: await bcrypt.hash(dto.password, RONDAS_BCRYPT),
      role: dto.role ?? 'user',
      isActive: dto.isActive ?? true,
    });
    const guardado = await this.userRepository.save(user);
    delete (guardado as Partial<User>).password;
    return guardado;
  }

  // ── READ ────────────────────────────────────────────
  async findAll(): Promise<User[]> {
    return this.userRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`No existe un usuario con el id ${id}`);
    }
    return user;
  }

  // ── UPDATE ──────────────────────────────────────────
  async update(id: string, dto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);

    if (dto.email !== undefined) {
      const email = dto.email.trim().toLowerCase();
      const otro = await this.userRepository.findOne({ where: { email } });
      if (otro && otro.id !== id) {
        throw new ConflictException('Ya existe un usuario con ese correo');
      }
      user.email = email;
    }

    if (dto.username !== undefined) {
      const username = dto.username.trim();
      const otro = await this.userRepository.findOne({ where: { username } });
      if (otro && otro.id !== id) {
        throw new ConflictException('Ese nombre de usuario ya está tomado');
      }
      user.username = username;
    }

    // Si llega una contraseña nueva, se vuelve a cifrar antes de guardarla
    if (dto.password) {
      user.password = await bcrypt.hash(dto.password, RONDAS_BCRYPT);
    }

    user.role = dto.role ?? user.role;
    user.isActive = dto.isActive ?? user.isActive;

    const guardado = await this.userRepository.save(user);
    delete (guardado as Partial<User>).password;
    return guardado;
  }

  // ── DELETE ──────────────────────────────────────────
  async remove(id: string): Promise<void> {
    const user = await this.findOne(id);
    await this.userRepository.remove(user);
  }

  /**
   * Mejor que borrar: el usuario queda inactivo y no se pierde
   * lo que esté relacionado con él, como sus posts.
   */
  async desactivar(id: string): Promise<User> {
    const user = await this.findOne(id);
    user.isActive = false;
    const guardado = await this.userRepository.save(user);
    delete (guardado as Partial<User>).password;
    return guardado;
  }
}
