import { PartialType } from '@nestjs/mapped-types';
import { CreatePacienteDto } from './create-paciente.dto';

// PartialType hace que todos los campos de CreatePacienteDto
// sean opcionales aquí, porque al actualizar no siempre
// se envían todos los campos, solo los que cambiaron.
export class UpdatePacienteDto extends PartialType(CreatePacienteDto) {}