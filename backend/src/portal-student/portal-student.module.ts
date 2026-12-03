import { Module } from '@nestjs/common';
import { PortalStudentService } from './portal-student.service';
import { PortalStudentController } from './portal-student.controller';

@Module({
  providers: [PortalStudentService],
  controllers: [PortalStudentController]
})
export class PortalStudentModule {}
