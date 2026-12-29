import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const source = file => readFile(new URL('../web/' + file, import.meta.url), 'utf8');
const scripts = await Promise.all(['nano.js', 'nano-compare.js'].map(source));
const worker = await source('sw.js');
for (const lang of ['en', 'pt-BR']) {
  const html = await source(lang === 'en' ? 'nano-payments.html' : 'nano-payments.pt-BR.html');
  const assets = [...html.matchAll(/(?:src|href)="(\.\/nano-[^"]+\?v=\d+|\.\/nano.js\?v=property-v\d+)"/g)];
  assert.equal(assets.length, 3);
  for (const [, path] of assets) assert.ok(worker.includes("'" + path + "'"));
  const pilot = html.match(/<details id="identity-pilot">([\s\S]*?)<\/details>/)?.[1];
  assert.ok(pilot);
  assert.ok(pilot.includes('href="./" target="_blank" rel="noopener noreferrer"'));
  assert.ok(pilot.includes('https://github.com/coercaodobem/property/issues/3'));
  assert.ok(pilot.includes('https://rpc.nano.to/vibe-code-nano-app'));
  assert.doesNotMatch(pilot, /<(?:form|input|script|iframe|img)\b/i);
  assert.ok(pilot.includes(lang === 'en' ? 'Test identities do not count' : 'Identidades de teste não contam'));
  const ids = ['compare', 'expected', 'actual', 'unit', 'example', 'clear', 'expected-unit', 'actual-unit'];
  const nodes = {};
  let focused;
  for (const id of ids) {
    assert.ok(html.includes('id="' + id + '"'));
    nodes[id] = {
      id,
      addEventListener(name, fn) { this[name] = fn; },
      setAttribute(key, value) { this[key] = value; },
      removeAttribute(key) { delete this[key]; },
      focus() { focused = id; },
    };
  }
  const out = {};
  const { compare, expected, actual, unit, example, clear } = nodes;
  compare.querySelectorAll = () => [expected, actual];
  compare.querySelector = () => out;
  const context = vm.createContext({ window: {}, document: { documentElement: { lang }, getElementById: id => nodes[id] } });
  for (const code of scripts) vm.runInContext(code, context, { timeout: 2000 });
  assert.equal(compare.hidden, false);
  example.click();
  assert.ok(out.textContent.startsWith(lang === 'en' ? 'Above · 1 raw' : 'A mais · 1 raw'));
  const exact = actual.value;
  unit.value = 'raw';
  unit.change();
  assert.equal(BigInt(actual.value) - BigInt(expected.value), 1n);
  unit.value = 'XNO';
  unit.change();
  assert.equal(actual.value, exact);
  for (const value of ['mixed', 'reverse']) {
    assert.ok(html.includes('value="' + value + '"'));
    unit.value = value;
    unit.change();
    const rawField = value === 'mixed' ? actual : expected;
    const xnoField = value === 'mixed' ? expected : actual;
    assert.equal(nodes[rawField.id + '-unit'].textContent, 'raw');
    assert.equal(nodes[xnoField.id + '-unit'].textContent, 'XNO');
    assert.equal(rawField.inputMode, 'numeric');
    assert.equal(xnoField.inputMode, 'decimal');
    assert.equal(rawField.value, String(5n * 10n ** 27n + (value === 'mixed' ? 1n : 0n)));
    assert.ok(out.textContent.startsWith(lang === 'en' ? 'Above · 1 raw' : 'A mais · 1 raw'));
    rawField.value = '0.005';
    rawField.input();
    unit.value = 'raw';
    unit.change();
    assert.equal(unit.value, value);
    assert.equal(focused, rawField.id);
    assert.equal(rawField.value, '0.005');
    assert.match(out.textContent, /raw/);
    clear.click();
    assert.equal(unit.value, value);
    xnoField.value = '0,005';
    rawField.value = String(5n * 10n ** 27n);
    rawField.input();
    assert.match(out.textContent, /0 raw/);
    example.click();
  }
  unit.value = 'XNO';
  unit.change();
  assert.equal(actual.value, exact);
  actual.value = '0,005';
  actual.input();
  assert.match(out.textContent, /0 raw/);
  expected.value = exact;
  expected.input();
  assert.ok(out.textContent.startsWith(lang === 'en' ? 'Below · 1 raw' : 'A menos · 1 raw'));
  for (const bad of ['-1', '1.2.3', '0.' + '0'.repeat(30) + '1', '1e10', '9'.repeat(81)]) {
    actual.value = bad;
    actual.input();
    unit.value = 'raw';
    unit.change();
    assert.equal(actual['aria-invalid'], 'true');
    assert.equal(actual.value, bad);
    assert.equal(unit.value, 'XNO');
    assert.equal(focused, 'actual');
  }
  clear.click();
  assert.equal(focused, 'expected');
  assert.equal(actual.value, '');
  assert.equal(actual['aria-invalid'], undefined);
  unit.value = 'raw';
  unit.change();
  expected.value = '0';
  actual.value = String(2n ** 128n - 1n);
  actual.input();
  assert.ok(out.textContent.includes(actual.value));
  for (const bad of [String(2n ** 128n), '1.1', '+1', '0x11']) {
    actual.value = bad;
    actual.input();
    assert.equal(actual['aria-invalid'], 'true');
  }
}
console.log('PASS: bilingual Nano amount comparison, offline assets and exact integer boundaries');
