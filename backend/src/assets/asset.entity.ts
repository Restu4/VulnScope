import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export enum AssetType {
  WEBSITE = 'website',
  WEB_APP = 'web_app',
  SERVER = 'server',
  DATABASE = 'database',
  API_GATEWAY = 'api_gateway',
  FIREWALL = 'firewall',
}

export enum EnvironmentType {
  PRODUCTION = 'production',
  STAGING = 'staging',
  DEVELOPMENT = 'development',
}

export enum CriticalityLevel {
  CRITICAL = 'critical',
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low',
}

@Entity('assets')
export class Asset {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  asset_name: string;

  @Column({ type: 'varchar' })
  asset_type: string;

  @Column()
  owner: string;

  @Column({ type: 'varchar' })
  environment: string;

  @Column({ type: 'varchar' })
  criticality: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
