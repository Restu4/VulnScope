import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AssetsService } from './assets.service';
import { Asset, AssetType, EnvironmentType, CriticalityLevel } from './asset.entity';
import { CreateAssetDto } from './dto/create-asset.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@ApiTags('Assets')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('assets')
export class AssetsController {
  constructor(private readonly assetsService: AssetsService) {}

  @Get()
  @ApiQuery({ name: 'type', required: false, enum: AssetType })
  @ApiQuery({ name: 'environment', required: false, enum: EnvironmentType })
  @ApiQuery({ name: 'criticality', required: false, enum: CriticalityLevel })
  async findAll(
    @Query('type') type?: AssetType,
    @Query('environment') environment?: EnvironmentType,
    @Query('criticality') criticality?: CriticalityLevel,
  ): Promise<Asset[]> {
    if (type) return this.assetsService.findByType(type);
    if (environment) return this.assetsService.findByEnvironment(environment);
    if (criticality) return this.assetsService.findByCriticality(criticality);
    return this.assetsService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<Asset> {
    return this.assetsService.findById(id);
  }

  @Post()
  async create(@Body() createAssetDto: CreateAssetDto): Promise<Asset> {
    return this.assetsService.create(createAssetDto);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() createAssetDto: CreateAssetDto): Promise<Asset> {
    return this.assetsService.update(id, createAssetDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    return this.assetsService.remove(id);
  }
}
