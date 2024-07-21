# FeatureFlag Mini

A tiny feature flag library for Node.js and browser.

Usage
-----

- Node.js: `import { FeatureFlags, fromEnv } from 'featureflag-mini'`
- Browser: bundle `src/index.js` or import via ESM

Example
-------

```
import { FeatureFlags, flagGuard } from 'featureflag-mini';

const flags = new FeatureFlags({ beta: true });
flagGuard(flags, 'beta', () => console.log('on'), () => console.log('off'));
```

Notes
-----
- No runtime deps. Simple, tiny, boring.
- Designed for small solo projects and demos.
- API is intentionally small; PRs welcome but keep it minimal.
