import { PartialType } from '@nestjs/mapped-types';
import { CreateCitaDto } from './create-cita.dto';
import { IsString, IsOptional } from 'class-validator';

export class UpdateCitaDto extends PartialType(CreateCitaDto) {
  @IsOptional()
  @IsString()
  estado?: string;

  @IsOptional()
  @IsString()
  diagnostico?: string;

  @IsOptional()
  @IsString()
  tratamiento?: string;

  @IsOptional()
  @IsString()
  observaciones?: string;
}