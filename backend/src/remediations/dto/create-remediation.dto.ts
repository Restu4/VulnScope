import { IsString, IsNotEmpty, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RemediationStatus, AssignedTeam } from '../remediation.entity';

export class CreateRemediationDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  vulnerability_id: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  asset_id: string;

  @ApiProperty({ enum: RemediationStatus })
  @IsOptional()
  @IsEnum(RemediationStatus)
  status?: RemediationStatus;

  @ApiProperty({ enum: AssignedTeam })
  @IsEnum(AssignedTeam)
  assigned_to: AssignedTeam;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  assigned_by: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;
}
