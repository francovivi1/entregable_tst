// notebooks.service.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksService } from './notebooks.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notebook } from './entities/notebook.entity';
import { CreateNotebookDto } from './dto/create-notebook.dto';

describe('NotebooksService (Unit)', () => {
  let service: NotebooksService;
  let repo: jest.Mocked<Repository<Notebook>>;

  beforeEach(async () => {
    const mockRepo: Partial<jest.Mocked<Repository<Notebook>>> = {
      find: jest.fn(),
      create: jest.fn(),
      save: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotebooksService,
        { provide: getRepositoryToken(Notebook), useValue: mockRepo },
      ],
    }).compile();

    service = module.get<NotebooksService>(NotebooksService);
    repo = module.get(getRepositoryToken(Notebook));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('debería devolver todos los notebooks', async () => {
      const notebooks: Notebook[] = [{ id: 1, title: 'HP', content: 'Gaming' }];
      repo.find.mockResolvedValue(notebooks);

      expect(await service.findAll()).toEqual(notebooks);
      expect(repo.find).toHaveBeenCalled();
    });
  });

  describe('create', () => {
    it('debería crear y guardar un notebook', async () => {
      const dto: CreateNotebookDto = { title: 'Dell', content: 'Ultrabook' };
      const notebook: Notebook = { id: 1, ...dto };

      repo.create.mockReturnValue(notebook);
      repo.save.mockResolvedValue(notebook);

      expect(await service.create(dto)).toEqual(notebook);
      expect(repo.create).toHaveBeenCalledWith(dto);
      expect(repo.save).toHaveBeenCalledWith(notebook);
    });
  });
});
