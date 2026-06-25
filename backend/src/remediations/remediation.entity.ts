import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export enum RemediationStatus {
  OPEN = 'open',
  IN_PROGRESS = 'in_progress',
  MITIGATED = 'mitigated',
  CLOSED = 'closed',
  ACCEPTED_RISK = 'accepted_risk',
}

export enum AssignedTeam {
  IT_TEAM = 'it_team',
  DEVELOPER = 'developer',
  NETWORK_TEAM = 'network_team',
  SECURITY_TEAM = 'security_team',
}

@Entity('remediations')
export class Remediation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  vulnerability_id: string;

  @Column()
  asset_id: string;

  @Column({ type: 'varchar', default: 'open' })
  status: string;

  @Column({ type: 'varchar' })
  assigned_to: string;

  @Column()
  assigned_by: string;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
