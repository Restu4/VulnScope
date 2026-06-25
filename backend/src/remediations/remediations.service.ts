import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Remediation, RemediationStatus, AssignedTeam } from './remediation.entity';

@Injectable()
export class RemediationsService {
  constructor(
    @InjectRepository(Remediation)
    private remediationsRepository: Repository<Remediation>,
  ) {}

  async findAll(): Promise<Remediation[]> {
    return this.remediationsRepository.find();
  }

  async findById(id: string): Promise<Remediation> {
    const remediation = await this.remediationsRepository.findOne({ where: { id } });
    if (!remediation) throw new NotFoundException('Remediation not found');
    return remediation;
  }

  async findByStatus(status: RemediationStatus): Promise<Remediation[]> {
    return this.remediationsRepository.find({ where: { status } });
  }

  async findByAssignee(assignedTo: AssignedTeam): Promise<Remediation[]> {
    return this.remediationsRepository.find({ where: { assigned_to: assignedTo } });
  }

  async create(data: Partial<Remediation>): Promise<Remediation> {
    const remediation = this.remediationsRepository.create(data);
    return this.remediationsRepository.save(remediation);
  }

  async update(id: string, data: Partial<Remediation>): Promise<Remediation> {
    const remediation = await this.findById(id);
    Object.assign(remediation, data);
    return this.remediationsRepository.save(remediation);
  }

  async remove(id: string): Promise<void> {
    const remediation = await this.findById(id);
    await this.remediationsRepository.remove(remediation);
  }
}
