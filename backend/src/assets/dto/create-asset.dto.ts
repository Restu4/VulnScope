import { IsString, IsNotEmpty, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { AssetType, EnvironmentType, CriticalityLevel } from '../asset.entity';

export class CreateAssetDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  asset_name: string;

  @ApiProperty({ enum: AssetType })
  @IsEnum(AssetType)
  asset_type: AssetType;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  owner: string;

  @ApiProperty({ enum: EnvironmentType })
  @IsEnum(EnvironmentType)
  environment: EnvironmentType;

  @ApiProperty({ enum: CriticalityLevel })
  @IsEnum(CriticalityLevel)
  criticality: CriticalityLevel;
}
