import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne } from 'typeorm';
import { Cita } from '../../citas/entities/cita.entity';
import { Especialidad } from '../../especialidades/entities/especialidad.entity';

@Entity('medicos')
export class Medico {
  
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50 })
  nombre: string;

  @Column({ length: 50 })
  apellido: string;

  @Column({ unique: true, length: 20 })
  tarjetaProfesional: string;

  @ManyToOne(() => Especialidad, (especialidad) => especialidad.medicos, { onDelete: 'SET NULL' })
  especialidad: Especialidad;

  @OneToMany(() => Cita, (cita) => cita.medico)
  citas: Cita[];
}