import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Paciente } from './entities/paciente.entity';

@Injectable()
export class PacientesService {
  constructor(
    @InjectRepository(Paciente)
    private pacienteRepository: Repository<Paciente>,
  ) {}

  // Guardar un paciente
  create(data: any) {
    return this.pacienteRepository.save(data);
  }

  // Traer todos los pacientes
  findAll() {
    return this.pacienteRepository.find();
  }

  // Buscar un paciente por su ID
  findOne(id: number) {
    return this.pacienteRepository.findOneBy({ id });
  }

  // Borrar un paciente
  async remove(id: number) {
    await this.pacienteRepository.delete(id);
    return { message: 'Paciente eliminado' };
  }
}