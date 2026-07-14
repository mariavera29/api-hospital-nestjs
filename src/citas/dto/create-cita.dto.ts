import { IsNotEmpty, IsString, IsDateString, IsNumber } from 'class-validator';

export class CreateCitaDto {
  @IsDateString()
  fechaHora: string;

  @IsString()
  @IsNotEmpty()
  motivo: string;

  // El frontend solo manda los IDs, no los objetos completos
  @IsNumber()
  pacienteId: number;

  @IsNumber()
  medicoId: number;
}