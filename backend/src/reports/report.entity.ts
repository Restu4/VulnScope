import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('reports')
export class Report {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  report_name: string;

  @Column()
  report_type: string;

  @Column()
  generated_by: string;

  @Column({ type: 'simple-json', nullable: true })
  parameters: Record<string, any>;

  @CreateDateColumn()
  generated_at: Date;

  @Column()
  format: string;
}
