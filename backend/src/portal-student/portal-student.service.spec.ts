import { Test, TestingModule } from '@nestjs/testing';
import { PortalStudentService } from './portal-student.service';

describe('PortalStudentService', () => {
  let service: PortalStudentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PortalStudentService],
    }).compile();

    service = module.get<PortalStudentService>(PortalStudentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
