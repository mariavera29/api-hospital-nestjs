import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Paciente } from '../../pacientes/entities/paciente.entity';
import { Medico } from '../../medicos/entities/medico.entity';

@Entity('citas')
export class Cita {

  @PrimaryGeneratedColumn()
  id: number;

  // El código visible para el usuario, distinto del id 
  @Column({ unique: true, length: 20 })
  codigoCita: string;

  @Column({ type: 'datetime' })
  fechaHora: Date;

  @Column({ length: 100 })
  motivo: string;

  @Column({ length: 20, default: 'Pendiente' })
  estado: string;

  @Column({ length: 255, nullable: true })
  diagnostico: string;

  @Column({ length: 255, nullable: true })
  tratamiento: string;

  @Column({ length: 255, nullable: true })
  observaciones: string;

  @ManyToOne(() => Paciente, (paciente) => paciente.citas, { onDelete: 'CASCADE' })
  paciente: Paciente;

  @ManyToOne(() => Medico, (medico) => medico.citas, { onDelete: 'CASCADE' })
  medico: Medico;
}