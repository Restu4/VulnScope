import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateReportDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  report_name: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  report_type: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  generated_by: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  format: string;
}
