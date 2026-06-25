import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { AssetsModule } from './assets/assets.module';
import { VulnerabilitiesModule } from './vulnerabilities/vulnerabilities.module';
import { RiskAssessmentsModule } from './risk-assessments/risk-assessments.module';
import { RemediationsModule } from './remediations/remediations.module';
import { ReportsModule } from './reports/reports.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqljs',
      autoLoadEntities: true,
      synchronize: true,
    }),
    AuthModule,
    UsersModule,
    AssetsModule,
    VulnerabilitiesModule,
    RiskAssessmentsModule,
    RemediationsModule,
    ReportsModule,
  ],
})
export class AppModule {}
