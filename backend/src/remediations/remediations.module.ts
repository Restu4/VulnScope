import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RemediationsService } from './remediations.service';
import { RemediationsController } from './remediations.controller';
import { Remediation } from './remediation.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Remediation])],
  providers: [RemediationsService],
  controllers: [RemediationsController],
  exports: [RemediationsService],
})
export class RemediationsModule {}
