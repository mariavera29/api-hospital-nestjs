import { Module } from '@nestjs/common';
import { MedicosService } from './medicos.service';
import { MedicosController } from './medicos.controller';

@Module({
  providers: [MedicosService],
  controllers: [MedicosController]
})
export class MedicosModule {}
