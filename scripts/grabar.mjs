import { spawnSync } from 'node:child_process';
const r = spawnSync(process.execPath, ['node_modules/@playwright/test/cli.js', 'test'], {
  stdio: 'inherit', env: { ...process.env, RECORD: '1' }
});
if (r.error) throw r.error;
process.exitCode = r.status ?? 1;
