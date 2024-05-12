import { FeatureFlags } from './index.js';

export class Provider {
  constructor(loader){ this.loader = loader; this.cache = new FeatureFlags(); }
  async refresh(){ const data = await this.loader(); this.cache = new FeatureFlags(data); return this.cache; }
  flags(){ return this.cache; }
}
