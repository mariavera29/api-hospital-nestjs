import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cita } from './entities/cita.entity';

@Injectable()
export class CitasService {
  constructor(
    @InjectRepository(Cita)
    private citaRepository: Repository<Cita>,
  ) {}

  // Guardar una cita
  create(data: any) {
    return this.citaRepository.save(data);
  }

  // Traer todas las citas
  findAll() {
    return this.citaRepository.find();
  }

  // Buscar una cita por ID
  findOne(id: number) {
    return this.citaRepository.findOneBy({ id });
  }

  // Borrar una cita
  async remove(id: number) {
    await this.citaRepository.delete(id);
    return { message: 'Cita eliminada' };
  }
}