import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Medico } from './entities/medico.entity';

@Injectable()
export class MedicosService {
  constructor(
    @InjectRepository(Medico)
    private medicoRepository: Repository<Medico>,
  ) {}

  // Guardar un médico
  create(data: any) {
    return this.medicoRepository.save(data);
  }

  // Traer todos los médicos
  findAll() {
    return this.medicoRepository.find();
  }

  // Buscar un médico por su ID
  findOne(id: number) {
    return this.medicoRepository.findOneBy({ id });
  }

  // Borrar un médico
  async remove(id: number) {
    await this.medicoRepository.delete(id);
    return { message: 'Médico eliminado' };
  }
}