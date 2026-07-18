import { Injectable } from '@nestjs/common';
import { resolveSceluFeatures, SCELU_API_CONFIG } from '../../config/scelu.config';
import { EntitlementsService } from '../entitlements/entitlements.service';
import { SPONSORED_LABEL, type SponsoredFeedSlot } from './ads.constants';

const CURATED: SponsoredFeedSlot[] = [
  {
    id: 'sp_opp_latam_open_call',
    kind: 'opportunity',
    label: SPONSORED_LABEL,
    title: 'Convocatoria editorial — residencias creativas LATAM',
    subtitle: 'Oportunidad curada. Relevancia por disciplina y escena.',
    cta: 'Ver convocatoria',
    discipline: 'multidisciplinar',
  },
  {
    id: 'sp_project_collab_lab',
    kind: 'project',
    label: SPONSORED_LABEL,
    title: 'Lab de colaboración verificable',
    subtitle: 'Proyecto patrocinado con créditos y cierre documentado.',
    cta: 'Explorar proyecto',
  },
  {
    id: 'sp_edu_career_tools',
    kind: 'education',
    label: SPONSORED_LABEL,
    title: 'Herramientas de carrera creativa',
    subtitle: 'Recurso educativo patrocinado — sin pay-to-win.',
    cta: 'Leer guía',
  },
];

@Injectable()
export class AdsService {
  constructor(private readonly entitlements: EntitlementsService) {}

  async feedSlots(userId: string | undefined, afterOrganic = 0) {
    const features = resolveSceluFeatures();
    const ratio = Math.max(5, SCELU_API_CONFIG.sponsoredFeedRatio || 20);

    if (!features.feedNativeSponsored) {
      return {
        enabled: false,
        reason: 'feedNativeSponsored_flag_off',
        label: SPONSORED_LABEL,
        ratio,
        slots: [] as SponsoredFeedSlot[],
      };
    }

    if (userId) {
      const resolved = await this.entitlements.resolve(userId);
      if (resolved.plan !== 'free') {
        return {
          enabled: false,
          reason: 'premium_no_ads',
          label: SPONSORED_LABEL,
          ratio,
          slots: [] as SponsoredFeedSlot[],
        };
      }
    }

    const shouldInsert = afterOrganic > 0 && afterOrganic % ratio === 0;
    const index = Math.floor(afterOrganic / ratio) % CURATED.length;

    return {
      enabled: true,
      reason: shouldInsert ? 'insert' : 'wait',
      label: SPONSORED_LABEL,
      ratio,
      afterOrganic,
      slots: shouldInsert ? [CURATED[index]] : ([] as SponsoredFeedSlot[]),
      catalog: CURATED,
    };
  }
}
