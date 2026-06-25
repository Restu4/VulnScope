import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { Asset } from '../assets/asset.entity';

export enum RiskLevel {
  CRITICAL = 'critical',
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low',
}

@Entity('risk_assessments')
export class RiskAssessment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  asset_id: string;

  @Column({ type: 'real' })
  risk_score: number;

  @Column({ type: 'varchar' })
  risk_level: string;

  @Column({ type: 'text' })
  business_impact: string;

  @Column()
  exposure_level: string;

  @Column()
  assessed_by: string;

  @Column({ type: 'datetime', default: () => "datetime('now')" })
  assessed_at: Date;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => Asset, (asset) => asset.id, { onDelete: 'CASCADE' })
  asset: Asset;
}
