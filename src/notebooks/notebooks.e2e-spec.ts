// notebooks.e2e-spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from 'src/app.module';

describe('NotebooksController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/notebooks (GET)', () => {
    return request(app.getHttpServer()).get('/notebooks').expect(200);
  });

  it('/notebooks (POST)', () => {
    return request(app.getHttpServer())
      .post('/notebooks')
      .send({ title: 'HP', content: 'Gaming' })
      .expect(201);
  });
});
