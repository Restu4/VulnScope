import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { RemediationsService } from './remediations.service';
import { Remediation, RemediationStatus, AssignedTeam } from './remediation.entity';
import { CreateRemediationDto } from './dto/create-remediation.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@ApiTags('Remediations')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('remediations')
export class RemediationsController {
  constructor(private readonly remediationsService: RemediationsService) {}

  @Get()
  @ApiQuery({ name: 'status', required: false, enum: RemediationStatus })
  @ApiQuery({ name: 'assignedTo', required: false, enum: AssignedTeam })
  async findAll(
    @Query('status') status?: RemediationStatus,
    @Query('assignedTo') assignedTo?: AssignedTeam,
  ): Promise<Remediation[]> {
    if (status) return this.remediationsService.findByStatus(status);
    if (assignedTo) return this.remediationsService.findByAssignee(assignedTo);
    return this.remediationsService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<Remediation> {
    return this.remediationsService.findById(id);
  }

  @Post()
  async create(@Body() createRemediationDto: CreateRemediationDto): Promise<Remediation> {
    return this.remediationsService.create(createRemediationDto);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() createRemediationDto: CreateRemediationDto): Promise<Remediation> {
    return this.remediationsService.update(id, createRemediationDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    return this.remediationsService.remove(id);
  }
}
