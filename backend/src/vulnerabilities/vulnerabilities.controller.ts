import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { VulnerabilitiesService } from './vulnerabilities.service';
import { Vulnerability, SeverityLevel, VulnerabilityStatus } from './vulnerability.entity';
import { CreateVulnerabilityDto } from './dto/create-vulnerability.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@ApiTags('Vulnerabilities')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('vulnerabilities')
export class VulnerabilitiesController {
  constructor(private readonly vulnerabilitiesService: VulnerabilitiesService) {}

  @Get()
  @ApiQuery({ name: 'severity', required: false, enum: SeverityLevel })
  @ApiQuery({ name: 'status', required: false, enum: VulnerabilityStatus })
  async findAll(
    @Query('severity') severity?: SeverityLevel,
    @Query('status') status?: VulnerabilityStatus,
  ): Promise<Vulnerability[]> {
    if (severity) return this.vulnerabilitiesService.findBySeverity(severity);
    if (status) return this.vulnerabilitiesService.findByStatus(status);
    return this.vulnerabilitiesService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<Vulnerability> {
    return this.vulnerabilitiesService.findById(id);
  }

  @Post()
  async create(@Body() createVulnerabilityDto: CreateVulnerabilityDto): Promise<Vulnerability> {
    return this.vulnerabilitiesService.create(createVulnerabilityDto);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() createVulnerabilityDto: CreateVulnerabilityDto): Promise<Vulnerability> {
    return this.vulnerabilitiesService.update(id, createVulnerabilityDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    return this.vulnerabilitiesService.remove(id);
  }
}
