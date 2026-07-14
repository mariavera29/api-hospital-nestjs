import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Medico } from '../../medicos/entities/medico.entity';

@Entity('especialidades')
export class Especialidad {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, unique: true }) // El nombre de la especialidad 
  nombre: string;

  @Column({ length: 255, nullable: true }) // Una breve descripción opcional
  descripcion: string;


  @OneToMany(() => Medico, (medico) => medico.especialidad)
  medicos: Medico[];
}