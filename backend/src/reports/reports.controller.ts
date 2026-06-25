import { Controller, Get, Post, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ReportsService } from './reports.service';
import { Report } from './report.entity';
import { CreateReportDto } from './dto/create-report.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@ApiTags('Reports')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get()
  async findAll(): Promise<Report[]> {
    return this.reportsService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<Report> {
    return this.reportsService.findById(id);
  }

  @Post()
  async generate(@Body() createReportDto: CreateReportDto): Promise<Report> {
    return this.reportsService.generate(createReportDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    return this.reportsService.remove(id);
  }
}
