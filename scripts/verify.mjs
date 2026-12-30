// Runs every check CI runs. The independent ones go at the same time; the browser tests
// need the build. Only the output of what fails is printed.
import { spawn } from 'node:child_process';

function run(script) {
  const start = Date.now();
  return new Promise((resolve) => {
    let output = '';
    const child = spawn('npm', ['run', '--silent', script]);
    child.stdout.on('data', (data) => (output += data));
    child.stderr.on('data', (data) => (output += data));
    child.on('error', (error) => (output += error));
    child.on('close', (code) => {
      const ok = code === 0;
      console.log(
        `${ok ? 'PASS' : 'FAIL'}  ${script} (${((Date.now() - start) / 1000).toFixed(1)}s)`,
      );
      if (!ok) console.log(output.trimEnd());
      resolve(ok);
    });
  });
}

const build = run('build');
const results = await Promise.all([
  build,
  // astro check writes .astro/ too, so it waits for the build.
  build.then(() => run('check')),
  build.then((ok) => ok && run('test:e2e')),
  ...['lint', 'format:check', 'test:unit', 'secrets'].map(run),
]);
process.exit(results.every(Boolean) ? 0 : 1);
