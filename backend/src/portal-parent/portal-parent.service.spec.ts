import { Test, TestingModule } from '@nestjs/testing';
import { PortalParentService } from './portal-parent.service';

describe('PortalParentService', () => {
  let service: PortalParentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PortalParentService],
    }).compile();

    service = module.get<PortalParentService>(PortalParentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
