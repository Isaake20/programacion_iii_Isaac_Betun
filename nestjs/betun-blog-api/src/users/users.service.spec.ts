import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './user.entity';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;
  const repository = {
    findOne: jest.fn(),
    create: jest.fn((user: Partial<User>) => user),
    save: jest.fn((user: Partial<User>) => Promise.resolve({ ...user })),
  };
  const dto = {
    username: 'isaac',
    email: 'Isaac@correo.com',
    password: 'isaac12345',
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getRepositoryToken(User), useValue: repository },
      ],
    }).compile();
    service = module.get(UsersService);
  });

  it('crea el usuario sin devolver la contraseña', async () => {
    repository.findOne.mockResolvedValue(null);
    const user = await service.create(dto);
    expect(user).toMatchObject({ email: 'isaac@correo.com', role: 'user' });
    expect(user).not.toHaveProperty('password');
  });

  it('rechaza un correo repetido', async () => {
    repository.findOne.mockResolvedValue({ email: 'isaac@correo.com' });
    await expect(service.create(dto)).rejects.toThrow(ConflictException);
  });

  it('avisa si el usuario no existe', async () => {
    repository.findOne.mockResolvedValue(null);
    await expect(service.findOne('x')).rejects.toThrow(NotFoundException);
  });
});
