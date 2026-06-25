import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportsService } from './reports.service';
import { ReportsController } from './reports.controller';
import { Report } from './report.entity';
import { AssetsModule } from '../assets/assets.module';
import { VulnerabilitiesModule } from '../vulnerabilities/vulnerabilities.module';
import { RiskAssessmentsModule } from '../risk-assessments/risk-assessments.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Report]),
    AssetsModule,
    VulnerabilitiesModule,
    RiskAssessmentsModule,
  ],
  providers: [ReportsService],
  controllers: [ReportsController],
  exports: [ReportsService],
})
export class ReportsModule {}
