import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Cita } from '../citas/cita.entity';

@Entity('medicos')
export class Medico {
  
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50 })
  nombre: string;

  @Column({ length: 50 })
  apellido: string;

  @Column({ length: 50 })
  especialidad: string;

  @Column({ unique: true, length: 20 })
  tarjetaProfesional: string;

  @OneToMany(() => Cita, (cita) => cita.medico)
  citas: Cita[];
}