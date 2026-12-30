import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

const POLL_INTERVAL_MS = 250;
const TIMEOUT_MS = 30_000;

/**
 * Finds running dev-task Node processes scoped to this repository.
 */
function findDevProcesses() {
  const output = execFileSync('ps', ['-eo', 'pid,comm,args'], {
    encoding: 'utf8'
  });

  const targets = [];

  for (const line of output.split('\n').slice(1)) {
    const match = line.trim().match(/^(\d+)\s+(\S+)\s+(.*)$/);
    if (!match) continue;

    const pid = Number(match[1]);
    const comm = match[2];
    const args = match[3];

    if (pid === process.pid || !comm.endsWith('node')) continue;
    if (!args.includes(repoRoot)) continue;

    if (args.includes('vite')) {
      targets.push({ name: 'SvelteKit', pid });
    } else if (args.includes('svelte-check') && args.includes('--watch')) {
      targets.push({ name: 'Type Check', pid });
    }
  }

  return targets;
}

function isAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const targets = findDevProcesses();

  if (targets.length === 0) {
    console.info('No running dev processes found.');
    return;
  }

  for (const { name, pid } of targets) {
    console.info(`Stopping ${name} (PID ${pid}) with SIGINT...`);
    try {
      process.kill(pid, 'SIGINT');
    } catch (err) {
      if (err?.code !== 'ESRCH') {
        console.warn(`Failed to signal ${name} (PID ${pid}):`, err);
      }
    }
  }

  const start = Date.now();
  while (Date.now() - start < TIMEOUT_MS) {
    const remaining = targets.filter(({ pid }) => isAlive(pid));
    if (remaining.length === 0) {
      console.info('All dev processes stopped gracefully.');
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
  }

  const stillRunning = targets
    .filter(({ pid }) => isAlive(pid))
    .map(({ name, pid }) => `${name} (${pid})`);
  console.warn(`Timed out waiting for processes to exit: ${stillRunning.join(', ')}`);
  process.exitCode = 1;
}

await main();
