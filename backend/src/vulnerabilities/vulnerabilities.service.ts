import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vulnerability, SeverityLevel, VulnerabilityStatus } from './vulnerability.entity';
import { AssetVulnerability } from './asset-vulnerability.entity';

@Injectable()
export class VulnerabilitiesService {
  constructor(
    @InjectRepository(Vulnerability)
    private vulnerabilitiesRepository: Repository<Vulnerability>,
    @InjectRepository(AssetVulnerability)
    private assetVulnerabilityRepository: Repository<AssetVulnerability>,
  ) {}

  async findAll(): Promise<Vulnerability[]> {
    return this.vulnerabilitiesRepository.find({ relations: ['assetVulnerabilities'] });
  }

  async findById(id: string): Promise<Vulnerability> {
    const vulnerability = await this.vulnerabilitiesRepository.findOne({
      where: { id },
      relations: ['assetVulnerabilities'],
    });
    if (!vulnerability) throw new NotFoundException('Vulnerability not found');
    return vulnerability;
  }

  async findBySeverity(severity: SeverityLevel): Promise<Vulnerability[]> {
    return this.vulnerabilitiesRepository.find({
      where: { severity },
      relations: ['assetVulnerabilities'],
    });
  }

  async findByStatus(status: VulnerabilityStatus): Promise<Vulnerability[]> {
    return this.vulnerabilitiesRepository.find({
      where: { status },
      relations: ['assetVulnerabilities'],
    });
  }

  async create(data: Partial<Vulnerability>): Promise<Vulnerability> {
    const vulnerability = this.vulnerabilitiesRepository.create(data);
    return this.vulnerabilitiesRepository.save(vulnerability);
  }

  async update(id: string, data: Partial<Vulnerability>): Promise<Vulnerability> {
    const vulnerability = await this.findById(id);
    Object.assign(vulnerability, data);
    return this.vulnerabilitiesRepository.save(vulnerability);
  }

  async remove(id: string): Promise<void> {
    const vulnerability = await this.findById(id);
    await this.vulnerabilitiesRepository.remove(vulnerability);
  }
}
