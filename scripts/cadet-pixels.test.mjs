import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {embedded} from './sync-cadet-pixels.mjs';
import '../public/space-demo/cadet-model.js';
import '../public/space-demo/cadet-passport.js';
const model = globalThis.CadetModel;
const passport = globalThis.CadetPassport;
const json = readFileSync(new URL('../public/space-demo/cadet-pixels.json', import.meta.url), 'utf8');
const source = JSON.parse(json);
const hash = grid => createHash('sha256').update(JSON.stringify(grid)).digest('hex').slice(0, 16);

// The site's grids before it read cadet-pixels.json (10 Dec 2026, origin/main 951fa6c): saved Cats keep their pixels.
const original = {
  'awake/pip':'73f0f86621b42bec','awake/stripe':'6e7fd7cc06b96782','awake/none':'4e05da583c325e23',
  'wink/pip':'22dcc3d07bbb9bb7','wink/stripe':'89ad631c0d6b1952','wink/none':'dd0a9792f24c3450',
  'sleepy/pip':'53b30c0c38041e94','sleepy/stripe':'31901dd19920f25b','sleepy/none':'5097dcf436471779',
  'blink':'53b30c0c38041e94',
  'headwear:captain':'262976b19d5b8dea','headwear:pirate':'c0d00e1e4c4464a7','headwear:beanie':'fe62ade80f7cdc1f',
  'headwear:wizard':'b1b4dd3d569fd27b','headwear:crown':'8d1b513f9b66212f','headwear:flower':'3228734759bb47ea',
  'headwear:antenna':'8ef0c212c453d0c4','headwear:galactic':'57354a17e89d3f16',
  'eyewear:patch':'98565c9f297c61a4','eyewear:shades':'9ad479374bf828c0','eyewear:goggles':'a8e160b6463546a3',
  'eyewear:monocle':'11993433899656f3',
  'neckwear:scarf':'5589c945eefa1db8','neckwear:bow':'2a76e0bf1c9a8544','neckwear:medal':'414409c1dc1c8042',
  'neckwear:chain':'10385e28d5f49319',
  'outfit:pirate':'f07b4c313a8af009','outfit:wizard':'cbdecd07fc8d9a06','outfit:captain':'e9f2e65bd66c7109',
  'outfit:royal':'827c294d46278c36','outfit:garden':'e7e7c2dd529607c2','outfit:cosy':'c0ee6e0dd51597d4'
};

test('cadet-model.js carries cadet-pixels.json exactly (node scripts/sync-cadet-pixels.mjs)', () => {
  const file = readFileSync(new URL('../public/space-demo/cadet-model.js', import.meta.url), 'utf8');
  assert.equal(embedded(file, json), file);
});

test('the original art draws exactly as it did before the one source', () => {
  for (const expression of ['awake','wink','sleepy']) for (const badge of ['pip','stripe','none']) {
    assert.equal(hash(model.grid({expression,badge})), original[`${expression}/${badge}`], `${expression}/${badge}`);
  }
  assert.equal(hash(model.grid({}, true)), original.blink);
  for (const [key, expected] of Object.entries(original)) {
    const [slot, id] = key.split(':');
    if (!id) continue;
    const look = slot === 'outfit' ? model.wearOutfit({}, id) : {[slot]: id, expression:'wink', badge:'stripe'};
    assert.equal(hash(model.grid(look)), expected, key);
  }
});

test('the rails offer every accessory of the source, and each draws its own stamp in gear', () => {
  for (const accessory of source.accessories) {
    assert.ok(Object.hasOwn(model.options[accessory.slot], accessory.id), `${accessory.id} is on the ${accessory.slot} rail`);
    const gear = '#123456';
    const look = model.normalize({[accessory.slot]: accessory.id, gear});
    assert.equal(look[accessory.slot], accessory.id);
    const bare = model.grid({...look, [accessory.slot]: 'none'});
    const worn = model.grid(look);
    const [x0, y0] = accessory['16'].at;
    const top = worn.length === 24 ? 8 : 0, left = worn.length === 24 ? 4 : 0;
    accessory['16'].rows.forEach((row, y) => [...row].forEach((role, x) => {
      if (role === 'A') assert.equal(worn[top + y0 + y][left + x0 + x], gear, `${accessory.id} (${x},${y})`);
    }));
    assert.notDeepEqual(worn, bare, `${accessory.id} changes the cat`);
  }
  assert.equal(Object.keys(model.options.headwear).length - 1, source.accessories.filter(a => a.slot === 'headwear').length);
});

test('a Cat code wearing each new accessory opens and keeps its exact pixels', () => {
  const originals = new Set(['captain','pirate','beanie','wizard','crown','flower','antenna','galactic','patch','shades','goggles','monocle','scarf','bow','medal','chain']);
  const added = source.accessories.filter(accessory => !originals.has(accessory.id));
  assert.equal(added.length, 15);
  for (const accessory of added) {
    const design = {appearance: {...model.defaults(), name: 'Mochi', [accessory.slot]: accessory.id}};
    const restored = passport.decode(passport.encode(design));
    assert.equal(restored.appearance[accessory.slot], accessory.id, accessory.id);
    const upper = model.serializeDesign(design).pixels.map(row => row.map(colour => colour?.toUpperCase() ?? null));
    assert.deepEqual(restored.pixels, upper, accessory.id);
  }
});
