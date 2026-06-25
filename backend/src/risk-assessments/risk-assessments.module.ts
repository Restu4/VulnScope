import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RiskAssessmentsService } from './risk-assessments.service';
import { RiskAssessmentsController } from './risk-assessments.controller';
import { RiskAssessment } from './risk-assessment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RiskAssessment])],
  providers: [RiskAssessmentsService],
  controllers: [RiskAssessmentsController],
  exports: [RiskAssessmentsService],
})
export class RiskAssessmentsModule {}
