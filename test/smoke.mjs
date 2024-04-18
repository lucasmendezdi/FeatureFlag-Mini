import { FeatureFlags } from '../src/index.js';

const f = new FeatureFlags({ beta: true });
console.log('beta?', f.isOn('beta'))
