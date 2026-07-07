import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Paciente } from '../../pacientes/entities/paciente.entity';
import { Medico } from '../../medicos/entities/medico.entity';

@Entity('citas')
export class Cita {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'datetime' })
  fechaHora: Date;

  @Column({ length: 100 })
  motivo: string;

  @Column({ length: 20, default: 'Pendiente' })
  estado: string;

  @ManyToOne(() => Paciente, (paciente) => paciente.citas, { onDelete: 'CASCADE' })
  paciente: Paciente;

  @ManyToOne(() => Medico, (medico) => medico.citas, { onDelete: 'CASCADE' })
  medico: Medico;
}