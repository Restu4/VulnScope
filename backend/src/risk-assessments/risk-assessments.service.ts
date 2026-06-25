import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RiskAssessment, RiskLevel } from './risk-assessment.entity';
import { CriticalityLevel } from '../assets/asset.entity';

const CRITICALITY_WEIGHTS: Record<CriticalityLevel, number> = {
  [CriticalityLevel.CRITICAL]: 10,
  [CriticalityLevel.HIGH]: 7,
  [CriticalityLevel.MEDIUM]: 4,
  [CriticalityLevel.LOW]: 1,
};

function getRiskLevel(score: number): RiskLevel {
  if (score >= 90) return RiskLevel.CRITICAL;
  if (score >= 70) return RiskLevel.HIGH;
  if (score >= 40) return RiskLevel.MEDIUM;
  return RiskLevel.LOW;
}

@Injectable()
export class RiskAssessmentsService {
  constructor(
    @InjectRepository(RiskAssessment)
    private riskAssessmentsRepository: Repository<RiskAssessment>,
  ) {}

  async findAll(): Promise<RiskAssessment[]> {
    return this.riskAssessmentsRepository.find({ relations: ['asset'] });
  }

  async findById(id: string): Promise<RiskAssessment> {
    const assessment = await this.riskAssessmentsRepository.findOne({
      where: { id },
      relations: ['asset'],
    });
    if (!assessment) throw new NotFoundException('Risk assessment not found');
    return assessment;
  }

  calculateRiskScore(cvssScore: number, assetCriticality: CriticalityLevel): { risk_score: number; risk_level: RiskLevel } {
    const weight = CRITICALITY_WEIGHTS[assetCriticality] || 1;
    const riskScore = cvssScore * weight;
    const cappedScore = Math.min(riskScore, 100);
    return {
      risk_score: Math.round(cappedScore * 100) / 100,
      risk_level: getRiskLevel(cappedScore),
    };
  }

  async create(data: Partial<RiskAssessment>): Promise<RiskAssessment> {
    const assessment = this.riskAssessmentsRepository.create(data);
    return this.riskAssessmentsRepository.save(assessment);
  }

  async update(id: string, data: Partial<RiskAssessment>): Promise<RiskAssessment> {
    const assessment = await this.findById(id);
    Object.assign(assessment, data);
    return this.riskAssessmentsRepository.save(assessment);
  }

  async remove(id: string): Promise<void> {
    const assessment = await this.findById(id);
    await this.riskAssessmentsRepository.remove(assessment);
  }
}
