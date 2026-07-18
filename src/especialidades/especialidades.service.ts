import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Especialidad } from './entities/especialidad.entity';
import { CreateEspecialidadDto } from './dto/create-especialidad.dto';
import { UpdateEspecialidadDto } from './dto/update-especialidad.dto';

@Injectable()
export class EspecialidadesService {
  constructor(
    @InjectRepository(Especialidad)
    private especialidadRepository: Repository<Especialidad>,
  ) {}

  create(data: CreateEspecialidadDto) {
    return this.especialidadRepository.save(data);
  }

  findAll() {
    return this.especialidadRepository.find();
  }

  async findOne(id: number) {
    const especialidad = await this.especialidadRepository.findOneBy({ id });
    if (!especialidad) {
      throw new NotFoundException('Especialidad con id ' + id + ' no encontrada');
    }
    return especialidad;
  }

  async update(id: number, data: UpdateEspecialidadDto) {
    await this.findOne(id);
    await this.especialidadRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.especialidadRepository.delete(id);
    return { message: 'Especialidad eliminada' };
  }
}
