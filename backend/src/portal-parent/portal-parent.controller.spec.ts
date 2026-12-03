import { Test, TestingModule } from '@nestjs/testing';
import { PortalParentController } from './portal-parent.controller';

describe('PortalParentController', () => {
  let controller: PortalParentController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PortalParentController],
    }).compile();

    controller = module.get<PortalParentController>(PortalParentController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
