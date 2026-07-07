import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PacientesModule } from './pacientes/pacientes.module';
import { MedicosModule } from './medicos/medicos.module';
import { CitasModule } from './citas/citas.module';
import { EspecialidadesModule } from './especialidades/especialidades.module';

import { Paciente } from './pacientes/entities/paciente.entity';
import { Medico } from './medicos/entities/medico.entity';
import { Cita } from './citas/entities/cita.entity';
import { Especialidad } from './especialidades/entities/especialidad.entity';

@Module({
  imports: [
    // Configuración de la conexión a MySQL
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',       //usuario de MySQL
      password: 'root',           //contraseña de MySQL (si no tienes, déjalo vacío '')
      database: 'hospital_db', // base de datos en MySQL creada previamente en Workbench o phpMyAdmin
      entities: [Paciente, Medico, Cita, Especialidad], // Las 4 entidades registradas
      synchronize: true,      // Auto-crea las tablas en MySQL al levantar el servidor
    }),
    PacientesModule,
    MedicosModule,
    CitasModule,
    EspecialidadesModule,
  ],
})
export class AppModule {}