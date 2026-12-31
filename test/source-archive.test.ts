import { expect, test } from 'bun:test';
import { execFileSync } from 'node:child_process';

test('source archives keep nightly probes and omit development files', () => {
  const fixtures = [
    'test/fixtures/longmemeval-nightly.jsonl',
    'test/fixtures/conversation-formats/all.jsonl',
    'test/fixtures/conversation-formats/adversarial.jsonl',
  ];
  const excluded = [
    'test/abort-check.test.ts',
    'test/fixtures/goldens/pglite-upgrade-replay/brain.tar.gz',
    'test/fixtures/schema-history/README.md',
    'internal/archive/TODOS.md',
    'rust-next/Cargo.toml',
  ];
  const cwd = import.meta.dir + '/..';
  const input = execFileSync('git', [
    'archive', '--worktree-attributes', 'HEAD', '--', ...fixtures, ...excluded,
  ], { cwd, maxBuffer: 16 * 1024 * 1024 });
  const paths = execFileSync('tar', ['-tf', '-'], { input, encoding: 'utf8' }).split('\n');
  for (const path of fixtures) expect(paths).toContain(path);
  for (const path of excluded) expect(paths).not.toContain(path);
});
