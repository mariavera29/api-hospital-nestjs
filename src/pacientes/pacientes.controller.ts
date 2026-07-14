import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PacientesService } from './pacientes.service';
import { CreatePacienteDto } from './dto/create-paciente.dto';
import { UpdatePacienteDto } from './dto/update-paciente.dto';

@Controller('pacientes')
export class PacientesController {
  constructor(private readonly pacientesService: PacientesService) {}

  // 1. CREAR: Recibe los datos del formulario HTML y los manda al servicio
  @Post()
  create(@Body() createPacienteDto: CreatePacienteDto) {
    return this.pacientesService.create(createPacienteDto);
  }

  // 2. LEER TODOS: Devuelve la lista de pacientes para llenar tu tabla HTML
  @Get()
  findAll() {
    return this.pacientesService.findAll();
  }

  // 3. LEER UNO SOLO: Busca un paciente por su ID (ej: /pacientes/1)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pacientesService.findOne(+id);
  }

  // 4. ACTUALIZAR: Modifica los datos de un paciente usando su ID
  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePacienteDto: UpdatePacienteDto) {
    // El signo '+' convierte el texto '5' en el número 5. ¡Esto es vital!
    return this.pacientesService.update(+id, updatePacienteDto);
  }

  // 5. ELIMINAR: Borra un registro de la base de datos usando su ID
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.pacientesService.remove(+id);
  }
}