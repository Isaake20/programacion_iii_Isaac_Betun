import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export const ROLES = ['user', 'admin'] as const;
export type Role = (typeof ROLES)[number];

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 50, unique: true })
  username!: string;

  @Column({ length: 150, unique: true })
  email!: string;

  // select: false → la contraseña no sale en las consultas
  @Column({ select: false })
  password!: string;

  @Column({ type: 'varchar', length: 20, default: 'user' })
  role!: Role;

  @Column({ default: true })
  isActive!: boolean;

  // Foto de perfil (se usa más adelante)
  @Column({ type: 'varchar', nullable: true })
  profile!: string | null;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}
