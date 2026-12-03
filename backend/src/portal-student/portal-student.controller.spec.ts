import { Test, TestingModule } from '@nestjs/testing';
import { PortalStudentController } from './portal-student.controller';

describe('PortalStudentController', () => {
  let controller: PortalStudentController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PortalStudentController],
    }).compile();

    controller = module.get<PortalStudentController>(PortalStudentController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
