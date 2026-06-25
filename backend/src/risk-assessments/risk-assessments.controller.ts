import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { RiskAssessmentsService } from './risk-assessments.service';
import { RiskAssessment } from './risk-assessment.entity';
import { CreateRiskAssessmentDto } from './dto/create-risk-assessment.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@ApiTags('Risk Assessments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('risk-assessments')
export class RiskAssessmentsController {
  constructor(private readonly riskAssessmentsService: RiskAssessmentsService) {}

  @Get()
  async findAll(): Promise<RiskAssessment[]> {
    return this.riskAssessmentsService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<RiskAssessment> {
    return this.riskAssessmentsService.findById(id);
  }

  @Post()
  async create(@Body() createRiskAssessmentDto: CreateRiskAssessmentDto): Promise<RiskAssessment> {
    return this.riskAssessmentsService.create(createRiskAssessmentDto);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() createRiskAssessmentDto: CreateRiskAssessmentDto): Promise<RiskAssessment> {
    return this.riskAssessmentsService.update(id, createRiskAssessmentDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    return this.riskAssessmentsService.remove(id);
  }
}
