import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { CategoriesService } from './categories.service';
import { Category } from './category.entity';

describe('CategoriesService', () => {
  let service: CategoriesService;
  const repository = { findOne: jest.fn(), find: jest.fn() };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CategoriesService,
        { provide: getRepositoryToken(Category), useValue: repository },
      ],
    }).compile();
    service = module.get(CategoriesService);
  });

  it('rechaza un nombre repetido', async () => {
    repository.find.mockResolvedValue([{ id: '1', name: 'Tecnología' }]);
    await expect(service.create({ name: 'Tecnología' })).rejects.toThrow(
      ConflictException,
    );
  });

  it('avisa si la categoría no existe', async () => {
    repository.findOne.mockResolvedValue(null);
    await expect(service.findOne('x')).rejects.toThrow(NotFoundException);
  });
});
