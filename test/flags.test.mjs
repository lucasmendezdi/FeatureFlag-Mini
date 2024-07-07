import assert from 'node:assert/strict';
import { FeatureFlags, parseBool } from '../src/index.js';

assert.equal(parseBool('yes'), true);
assert.equal(parseBool('off'), false);

const f = new FeatureFlags({ x: true, y: false });
assert.equal(f.isOn('x'), true);
f.disable('x');
assert.equal(f.isOn('x'), false);
f.enable('y');
assert.equal(f.isOn('y'), true);

console.log('ok');
