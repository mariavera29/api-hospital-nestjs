import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Paciente } from './entities/paciente.entity';
import { CreatePacienteDto } from './dto/create-paciente.dto';
import { UpdatePacienteDto } from './dto/update-paciente.dto';

@Injectable()
export class PacientesService {
  constructor(
    @InjectRepository(Paciente)
    private readonly pacienteRepository: Repository<Paciente>,
  ) {}

  async create(data: CreatePacienteDto) {
    const nuevoPaciente = this.pacienteRepository.create(data);
    return await this.pacienteRepository.save(nuevoPaciente);
  }

  async findAll() {
    return await this.pacienteRepository.find();
  }

  async findOne(id: number) {
    const paciente = await this.pacienteRepository.findOneBy({ id });
    // Antes esto devolvía "null" en silencio si no existía.
    // Ahora avisa con un error 404 claro, más fácil de depurar
    // y más correcto para un examen (un ID que no existe no es
    // lo mismo que un paciente "vacío").
    if (!paciente) {
      throw new NotFoundException(`Paciente con id ${id} no encontrado`);
    }
    return paciente;
  }

  async update(id: number, updatePacienteDto: UpdatePacienteDto) {
    await this.findOne(id); // reutilizamos el chequeo de existencia
    await this.pacienteRepository.update(id, updatePacienteDto);
    return this.pacienteRepository.findOneBy({ id });
  }

  async remove(id: number) {
    await this.findOne(id); // evita borrar algo que ya no existe sin avisar
    await this.pacienteRepository.delete(id);
    return { deleted: true };
  }
}