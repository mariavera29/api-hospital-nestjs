import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Especialidad } from '../../especialidades/entities/especialidad.entity';
import { Cita } from '../../citas/entities/cita.entity';

@Entity('medicos')
export class Medico {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, length: 20 })
  numeroDocumento: string;

  @Column({ length: 50 })
  nombres: string;

  @Column({ length: 50 })
  apellidos: string;

  @Column({ length: 20 })
  telefono: string;

  @Column({ length: 100, unique: true })
  email: string;

  @Column({ type: 'int' })
  aniosExperiencia: number;

  // Relación: cada médico pertenece a UNA especialidad
  @ManyToOne(() => Especialidad, (especialidad) => especialidad.medicos)
  especialidad: Especialidad;

  @OneToMany(() => Cita, (cita) => cita.medico)
  citas: Cita[];
}