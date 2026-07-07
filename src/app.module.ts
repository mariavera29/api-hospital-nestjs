import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PacientesModule } from './pacientes/pacientes.module';
import { MedicosModule } from './medicos/medicos.module';
import { MecicosService } from './mecicos/mecicos.service';

@Module({
  imports: [PacientesModule, MedicosModule],
  controllers: [AppController],
  providers: [AppService, MecicosService],
})
export class AppModule {}
