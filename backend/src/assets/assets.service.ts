import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Asset, AssetType, EnvironmentType, CriticalityLevel } from './asset.entity';

@Injectable()
export class AssetsService {
  constructor(
    @InjectRepository(Asset)
    private assetsRepository: Repository<Asset>,
  ) {}

  async findAll(): Promise<Asset[]> {
    return this.assetsRepository.find();
  }

  async findById(id: string): Promise<Asset> {
    const asset = await this.assetsRepository.findOne({ where: { id } });
    if (!asset) throw new NotFoundException('Asset not found');
    return asset;
  }

  async findByType(type: AssetType): Promise<Asset[]> {
    return this.assetsRepository.find({ where: { asset_type: type } });
  }

  async findByEnvironment(environment: EnvironmentType): Promise<Asset[]> {
    return this.assetsRepository.find({ where: { environment } });
  }

  async findByCriticality(criticality: CriticalityLevel): Promise<Asset[]> {
    return this.assetsRepository.find({ where: { criticality } });
  }

  async create(data: Partial<Asset>): Promise<Asset> {
    const asset = this.assetsRepository.create(data);
    return this.assetsRepository.save(asset);
  }

  async update(id: string, data: Partial<Asset>): Promise<Asset> {
    const asset = await this.findById(id);
    Object.assign(asset, data);
    return this.assetsRepository.save(asset);
  }

  async remove(id: string): Promise<void> {
    const asset = await this.findById(id);
    await this.assetsRepository.remove(asset);
  }
}
