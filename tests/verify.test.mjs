import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, readFileSync, readdirSync, symlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { installSkills, parseArgs } from '../scripts/install-skills.mjs';
import { MARKER, ROOT, treeDigest } from '../scripts/lib.mjs';
import { fixture } from './helpers.mjs';

test('verify reads actual files, including references, with or without a marker', t => {
  const f = fixture(t);
  const { destination } = installSkills({ target: f.target }, f);
  assert.equal(installSkills({ verify: destination }, f).checkoutHead, null);
  const verify = (...args) => installSkills(parseArgs(['--verify', destination, ...args]), f).checks;
  assert.deepEqual(verify().map(x => x.status), ['MATCH', 'MISSING']);
  assert.equal(existsSync(f.installed('beta')), false);
  cpSync(f.source('beta'), f.installed('beta'), { recursive: true });
  assert.deepEqual(verify('beta').map(x => x.status), ['MATCH']);

  const marker = join(f.installed('alpha'), MARKER);
  const before = readFileSync(marker);
  const file = join(f.installed('alpha'), 'references', 'details.md');
  writeFileSync(file, 'local edit');
  const [edited] = verify('--preset', 'starter');
  assert.equal(edited.status, 'DIFFERENT');
  assert.equal(edited.actual, treeDigest(f.installed('alpha')));
  assert.equal(edited.expected, treeDigest(f.source('alpha')));
  assert.equal(readFileSync(file, 'utf8'), 'local edit');
  assert.deepEqual(readFileSync(marker), before);
  writeFileSync(join(f.installed('beta'), 'extra.md'), 'extra');
  assert.equal(verify('beta')[0].status, 'DIFFERENT');
});

test('verify rejects write modes, invalid paths and symlinked content without installing', t => {
  const f = fixture(t);
  for (const conflict of [['--target', f.target], ['--user'], ['--replace'], ['--dry-run'], ['--list']]) {
    assert.throws(() => parseArgs(['--verify', f.target, ...conflict]), /--verify/);
  }
  assert.throws(() => parseArgs(['--verify']), /Missing value/);
  assert.throws(() => installSkills({ verify: join(f.target, 'missing') }, f), /directory/);
  assert.deepEqual(readdirSync(f.target), []);
  const { destination } = installSkills({ target: f.target }, f);
  symlinkSync(f.source('beta'), join(f.installed('alpha'), 'linked'), 'dir');
  assert.throws(() => installSkills({ verify: destination }, f), /Symbolic links/);
});

test('CLI compares an unpacked skill directory and signals drift without replacing it', t => {
  const f = fixture(t);
  const dir = join(f.temp, 'plugin export', 'skills');
  cpSync(join(ROOT, 'skills', 'delivery', 'app-store-readiness'), join(dir, 'app-store-readiness'), { recursive: true });
  const run = (...names) => spawnSync(process.execPath, [join(ROOT, 'scripts', 'install-skills.mjs'),
    '--verify', dir, 'app-store-readiness', ...names], { cwd: f.target, encoding: 'utf8' });
  const match = run();
  assert.equal(match.status, 0, match.stderr);
  assert.match(match.stdout, /MATCH app-store-readiness/);
  const head = spawnSync('git', ['rev-parse', '--verify', 'HEAD'], { cwd: ROOT, encoding: 'utf8' });
  if (existsSync(join(ROOT, '.git')) && head.status === 0) assert.ok(match.stdout.includes(head.stdout.trim()));
  const partial = run('tdd');
  assert.equal(partial.status, 1);
  assert.match(partial.stdout, /MISSING tdd/);
  assert.match(partial.stdout, /1\/2 selected skills match/);
  assert.equal(existsSync(join(dir, 'tdd')), false);
  const protocol = join(dir, 'app-store-readiness', 'references', 'mobile-release-tests.md');
  writeFileSync(protocol, 'earlier release');
  const drift = run();
  assert.equal(drift.status, 1);
  assert.match(drift.stdout, /DIFFERENT app-store-readiness/);
  assert.equal(readFileSync(protocol, 'utf8'), 'earlier release');
  assert.equal(existsSync(join(dir, 'app-store-readiness', MARKER)), false);
});
