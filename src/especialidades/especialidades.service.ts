import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Especialidad } from './entities/especialidad.entity';

@Injectable()
export class EspecialidadesService {
  constructor(
    @InjectRepository(Especialidad)
    private especialidadRepository: Repository<Especialidad>,
  ) {}

  // Guardar una especialidad 
  create(data: any) {
    return this.especialidadRepository.save(data);
  }

  // Traer todas las especialidades
  findAll() {
    return this.especialidadRepository.find();
  }

  // Buscar una especialidad por su ID
  findOne(id: number) {
    return this.especialidadRepository.findOneBy({ id });
  }

  // Borrar una especialidad
  async remove(id: number) {
    await this.especialidadRepository.delete(id);
    return { message: 'Especialidad eliminada' };
  }
}