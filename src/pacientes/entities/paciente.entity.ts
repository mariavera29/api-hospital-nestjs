import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Cita } from '../../citas/entities/cita.entity';

@Entity('pacientes')
export class Paciente {
  
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50 })
  nombre: string;

  @Column({ length: 50 })
  apellido: string;

  @Column({ unique: true, length: 20 })
  cedula: string;

  @Column()
  edad: number;

  @Column({ length: 100, nullable: true })
  enfermedad: string;

  @OneToMany(() => Cita, (cita) => cita.paciente)
  citas: Cita[];
}