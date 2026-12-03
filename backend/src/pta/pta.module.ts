import { Module } from '@nestjs/common';
import { PtaService } from './pta.service';
import { PtaController } from './pta.controller';

@Module({
  providers: [PtaService],
  controllers: [PtaController]
})
export class PtaModule {}
