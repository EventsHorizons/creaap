import { readFileSync } from 'fs';
import { join } from 'path';
import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';

export interface PlusCatalogDoc {
  schemaVersion: number;
  thesis: { oneLiner: string; paragraph: string; investorPitch: string };
  brandFlags: string[];
  highestIpPotential: string;
  plus: Array<{ id: string; title: string; [key: string]: unknown }>;
}

@Injectable()
export class PlusService implements OnModuleInit {
  private catalog: PlusCatalogDoc | null = null;

  onModuleInit() {
    this.load();
  }

  private load() {
    const candidates = [
      join(process.cwd(), 'plus', 'scelu-plus-v2.json'),
      join(process.cwd(), '..', '..', 'plus', 'scelu-plus-v2.json'),
      join(process.cwd(), '..', 'plus', 'scelu-plus-v2.json'),
    ];
    for (const path of candidates) {
      try {
        this.catalog = JSON.parse(readFileSync(path, 'utf8')) as PlusCatalogDoc;
        return;
      } catch {
        // try next
      }
    }
    this.catalog = {
      schemaVersion: 2,
      thesis: {
        oneLiner: 'Scelu convierte intención y trabajo real en reputación verificable.',
        paragraph: 'Fallback catalog — plus/scelu-plus-v2.json not found at runtime.',
        investorPitch: 'Creative Professional OS.',
      },
      brandFlags: ['storyGraph', 'creativeIntentDna', 'creativeTrustLayer'],
      highestIpPotential: 'fairCreditScore',
      plus: [],
    };
  }

  getCatalog() {
    if (!this.catalog) this.load();
    return {
      schemaVersion: this.catalog!.schemaVersion,
      thesis: this.catalog!.thesis,
      brandFlags: this.catalog!.brandFlags,
      highestIpPotential: this.catalog!.highestIpPotential,
      count: this.catalog!.plus.length,
      plus: this.catalog!.plus.map((p) => ({
        id: p.id,
        rank: p.rank,
        title: p.title,
        phase: p.phase,
        featureFlag: p.featureFlag ?? null,
        brandPotential: p.brandPotential ?? null,
        ipPotential: p.ipPotential ?? null,
        successMetric: p.successMetric ?? null,
      })),
    };
  }

  getOne(id: string) {
    if (!this.catalog) this.load();
    const found = this.catalog!.plus.find((p) => p.id === id);
    if (!found) throw new NotFoundException(`PLUS ${id} not found`);
    return found;
  }

  getBrandFlags() {
    if (!this.catalog) this.load();
    return {
      brandFlags: this.catalog!.brandFlags,
      items: this.catalog!.brandFlags.map((id) => this.catalog!.plus.find((p) => p.id === id)).filter(Boolean),
    };
  }
}
