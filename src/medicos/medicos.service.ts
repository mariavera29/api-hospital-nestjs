import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Medico } from './entities/medico.entity';
import { CreateMedicoDto } from './dto/create-medico.dto';
import { UpdateMedicoDto } from './dto/update-medico.dto';

@Injectable()
export class MedicosService {
  constructor(
    @InjectRepository(Medico)
    private readonly medicoRepository: Repository<Medico>,
  ) {}

  async create(data: CreateMedicoDto) {
    // Paso clave de la relación: TypeORM no acepta un número suelto
    // para "especialidad", necesita un objeto { id: numero }.
    const nuevoMedico = new Medico();
    nuevoMedico.numeroDocumento = data.numeroDocumento;
    nuevoMedico.nombres = data.nombres;
    nuevoMedico.apellidos = data.apellidos;
    nuevoMedico.telefono = data.telefono;
    nuevoMedico.email = data.email;
    nuevoMedico.aniosExperiencia = data.aniosExperiencia;
    nuevoMedico.especialidad = { id: data.especialidadId } as any;

    return await this.medicoRepository.save(nuevoMedico);
  }

  async findAll() {
    // TypeORM 1.0: "relations" ahora es un objeto, no un array.
    // Sigue haciendo lo mismo: traer también los datos de especialidad.
    return await this.medicoRepository.find({
      relations: { especialidad: true },
    });
  }

  async findOne(id: number) {
    const medico = await this.medicoRepository.findOne({
      where: { id: id },
      relations: { especialidad: true },
    });

    if (!medico) {
      throw new NotFoundException('Médico con id ' + id + ' no encontrado');
    }
    return medico;
  }

  async update(id: number, data: UpdateMedicoDto) {
    await this.findOne(id); // solo para confirmar que existe

    const cambios: any = {
      numeroDocumento: data.numeroDocumento,
      nombres: data.nombres,
      apellidos: data.apellidos,
      telefono: data.telefono,
      email: data.email,
      aniosExperiencia: data.aniosExperiencia,
    };

    if (data.especialidadId) {
      cambios.especialidad = { id: data.especialidadId };
    }

    await this.medicoRepository.update(id, cambios);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.medicoRepository.delete(id);
    return { deleted: true };
  }
}