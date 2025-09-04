import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';
import { Notebook } from './entities/notebook.entity';
import { HttpException, HttpStatus } from '@nestjs/common';
import { CreateNotebookDto } from './dto/create-notebook.dto';

describe('NotebooksController', () => {
  let controller: NotebooksController;
  let service: jest.Mocked<NotebooksService>;

  beforeEach(async () => {
    const mockService: Partial<jest.Mocked<NotebooksService>> = {
      findAll: jest.fn(),
      create: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotebooksController],
      providers: [
        {
          provide: NotebooksService,
          useValue: mockService,
        },
      ],
    }).compile();

    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get(NotebooksService) as jest.Mocked<NotebooksService>;
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('debería devolver notebooks', async () => {
      const result: Notebook[] = [{ id: 1, title: 'HP', content: 'Gaming' }];
      service.findAll.mockResolvedValue(result);

      await expect(controller.findAll()).resolves.toEqual(result);
      expect(service.findAll).toHaveBeenCalledTimes(1);
    });

    it('debería lanzar HttpException 500 si hay error', async () => {
      service.findAll.mockRejectedValue(new Error('DB error'));

      try {
        await controller.findAll();
        fail('Debió lanzar HttpException');
      } catch (e) {
        expect(e).toBeInstanceOf(HttpException);
        const ex = e as HttpException;
        expect(ex.getStatus()).toBe(HttpStatus.INTERNAL_SERVER_ERROR);
        expect(ex.getResponse()).toBe('Error retrieving notebooks');
      }
    });
  });

  describe('create', () => {
    it('debería crear un notebook (OK)', async () => {
      const dto: CreateNotebookDto = { title: 'Dell', content: 'Ultrabook' };
      const saved: Notebook = { id: 99, ...dto };
      service.create.mockResolvedValue(saved);

      await expect(controller.create(dto)).resolves.toEqual(saved);
      expect(service.create).toHaveBeenCalledWith(dto);
    });

    it('debería lanzar HttpException 400 si servicio falla', async () => {
      service.create.mockRejectedValue(new Error('DB error'));

      try {
        await controller.create({ title: 'Mac', content: 'Pro' });
        fail('Debió lanzar HttpException');
      } catch (e) {
        expect(e).toBeInstanceOf(HttpException);
        const ex = e as HttpException;
        expect(ex.getStatus()).toBe(HttpStatus.BAD_REQUEST);
        expect(ex.getResponse()).toBe('Error creating notebook');
      }
    });
  });
});
