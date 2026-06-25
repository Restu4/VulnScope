import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VulnerabilitiesService } from './vulnerabilities.service';
import { VulnerabilitiesController } from './vulnerabilities.controller';
import { Vulnerability } from './vulnerability.entity';
import { AssetVulnerability } from './asset-vulnerability.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Vulnerability, AssetVulnerability])],
  providers: [VulnerabilitiesService],
  controllers: [VulnerabilitiesController],
  exports: [VulnerabilitiesService],
})
export class VulnerabilitiesModule {}
