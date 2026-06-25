import { IsString, IsNotEmpty, IsNumber, IsEnum, IsOptional, Min, Max } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RiskLevel } from '../risk-assessment.entity';

export class CreateRiskAssessmentDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  asset_id: string;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  @Max(100)
  risk_score: number;

  @ApiProperty({ enum: RiskLevel })
  @IsEnum(RiskLevel)
  risk_level: RiskLevel;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  business_impact: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  exposure_level: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  assessed_by: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;
}
