import { FeatureFlags, flagGuard, fromEnv } from '../src/index.js';

const flags = process.env.DEMO ? fromEnv('DEMO_') : new FeatureFlags({ demo: true });

flagGuard(flags, 'demo',
  () => console.log('demo flow enabled'),
  () => console.log('demo flow disabled'));
