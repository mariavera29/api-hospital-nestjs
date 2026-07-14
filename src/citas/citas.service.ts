import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cita } from './entities/cita.entity';
import { CreateCitaDto } from './dto/create-cita.dto';
import { UpdateCitaDto } from './dto/update-cita.dto';

@Injectable()
export class CitasService {
  constructor(
    @InjectRepository(Cita)
    private readonly citaRepository: Repository<Cita>,
  ) {}

  async create(data: CreateCitaDto) {
    // Restricción de la especificación: un paciente no puede
    // tener dos citas a la misma hora. Buscamos si ya existe
    // una cita de ese paciente con esa fecha/hora exacta.
    const citaExistente = await this.citaRepository.findOne({
      where: {
        fechaHora: new Date(data.fechaHora),
        paciente: { id: data.pacienteId },
      },
      relations: { paciente: true },
    });

    if (citaExistente) {
      throw new BadRequestException(
        'Este paciente ya tiene una cita agendada en esa fecha y hora',
      );
    }

    const nuevaCita = new Cita();
    nuevaCita.fechaHora = new Date(data.fechaHora);
    nuevaCita.motivo = data.motivo;
    nuevaCita.paciente = { id: data.pacienteId } as any;
    nuevaCita.medico = { id: data.medicoId } as any;

    // Generamos un código simple basado en el id que va a tener,
    // usando la fecha actual + un número aleatorio para que no se repita
    // mientras Nest arranca. Es una solución sencilla, no infalible.
    nuevaCita.codigoCita = 'CITA-' + Date.now();

    return await this.citaRepository.save(nuevaCita);
  }

  async findAll() {
    return await this.citaRepository.find({
      relations: { paciente: true, medico: true },
    });
  }

  async findOne(id: number) {
    const cita = await this.citaRepository.findOne({
      where: { id: id },
      relations: { paciente: true, medico: true },
    });

    if (!cita) {
      throw new NotFoundException('Cita con id ' + id + ' no encontrada');
    }
    return cita;
  }

  // Consulta 4 del enunciado: citas de un paciente específico
  async findByPaciente(pacienteId: number) {
    return await this.citaRepository.find({
      where: { paciente: { id: pacienteId } },
      relations: { paciente: true, medico: true },
    });
  }

  async update(id: number, data: UpdateCitaDto) {
    await this.findOne(id);

    const cambios: any = {
      motivo: data.motivo,
      estado: data.estado,
      diagnostico: data.diagnostico,
      tratamiento: data.tratamiento,
      observaciones: data.observaciones,
    };

    if (data.fechaHora) {
      cambios.fechaHora = new Date(data.fechaHora);
    }
    if (data.medicoId) {
      cambios.medico = { id: data.medicoId };
    }

    await this.citaRepository.update(id, cambios);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.citaRepository.delete(id);
    return { deleted: true };
  }
}