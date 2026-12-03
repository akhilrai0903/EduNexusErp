import { Module } from '@nestjs/common';
import { PortalParentService } from './portal-parent.service';
import { PortalParentController } from './portal-parent.controller';

@Module({
  providers: [PortalParentService],
  controllers: [PortalParentController]
})
export class PortalParentModule {}
