import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Cita } from '../../citas/entities/cita.entity';

@Entity('pacientes')
export class Paciente {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 20 })
  tipoDocumento: string;

  @Column({ unique: true, length: 20 })
  numeroDocumento: string;

  @Column({ length: 50 })
  nombres: string;

  @Column({ length: 50 })
  apellidos: string;

  @Column({ type: 'date' })
  fechaNacimiento: string;

  @Column({ length: 150 })
  direccion: string;

  @Column({ length: 20 })
  telefono: string;

  @Column({ length: 100, unique: true })
  email: string;

  @Column({ length: 20 })
  genero: string;

  @OneToMany(() => Cita, (cita) => cita.paciente)
  citas: Cita[];
}