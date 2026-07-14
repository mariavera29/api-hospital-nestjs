import { IsString, IsNotEmpty, IsEmail, IsInt, IsNumber } from 'class-validator';

export class CreateMedicoDto {
  @IsString()
  @IsNotEmpty()
  numeroDocumento: string;

  @IsString()
  @IsNotEmpty()
  nombres: string;

  @IsString()
  @IsNotEmpty()
  apellidos: string;

  @IsString()
  @IsNotEmpty()
  telefono: string;

  @IsEmail()
  email: string;

  @IsInt()
  aniosExperiencia: number;

  // El frontend solo manda el número del ID de especialidad, no el objeto completo
  @IsNumber()
  especialidadId: number;
}