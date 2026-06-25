import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Report } from './report.entity';
import { AssetsService } from '../assets/assets.service';
import { VulnerabilitiesService } from '../vulnerabilities/vulnerabilities.service';
import { RiskAssessmentsService } from '../risk-assessments/risk-assessments.service';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Report)
    private reportsRepository: Repository<Report>,
    private assetsService: AssetsService,
    private vulnerabilitiesService: VulnerabilitiesService,
    private riskAssessmentsService: RiskAssessmentsService,
  ) {}

  async findAll(): Promise<Report[]> {
    return this.reportsRepository.find();
  }

  async findById(id: string): Promise<Report> {
    const report = await this.reportsRepository.findOne({ where: { id } });
    if (!report) throw new NotFoundException('Report not found');
    return report;
  }

  async generate(data: Partial<Report>): Promise<Report> {
    const assets = await this.assetsService.findAll();
    const vulnerabilities = await this.vulnerabilitiesService.findAll();
    const riskAssessments = await this.riskAssessmentsService.findAll();

    const summary = {
      totalAssets: assets.length,
      totalVulnerabilities: vulnerabilities.length,
      totalRiskAssessments: riskAssessments.length,
      assetsByCriticality: {
        critical: assets.filter((a) => a.criticality === 'critical').length,
        high: assets.filter((a) => a.criticality === 'high').length,
        medium: assets.filter((a) => a.criticality === 'medium').length,
        low: assets.filter((a) => a.criticality === 'low').length,
      },
      vulnerabilitiesBySeverity: {
        critical: vulnerabilities.filter((v) => v.severity === 'critical').length,
        high: vulnerabilities.filter((v) => v.severity === 'high').length,
        medium: vulnerabilities.filter((v) => v.severity === 'medium').length,
        low: vulnerabilities.filter((v) => v.severity === 'low').length,
        informational: vulnerabilities.filter((v) => v.severity === 'informational').length,
      },
      vulnerabilitiesByStatus: {
        open: vulnerabilities.filter((v) => v.status === 'open').length,
        inProgress: vulnerabilities.filter((v) => v.status === 'in_progress').length,
        mitigated: vulnerabilities.filter((v) => v.status === 'mitigated').length,
        closed: vulnerabilities.filter((v) => v.status === 'closed').length,
        acceptedRisk: vulnerabilities.filter((v) => v.status === 'accepted_risk').length,
      },
      riskLevelDistribution: {
        critical: riskAssessments.filter((r) => r.risk_level === 'critical').length,
        high: riskAssessments.filter((r) => r.risk_level === 'high').length,
        medium: riskAssessments.filter((r) => r.risk_level === 'medium').length,
        low: riskAssessments.filter((r) => r.risk_level === 'low').length,
      },
    };

    const report = this.reportsRepository.create({
      ...data,
      parameters: summary,
    });
    return this.reportsRepository.save(report);
  }

  async remove(id: string): Promise<void> {
    const report = await this.findById(id);
    await this.reportsRepository.remove(report);
  }
}
