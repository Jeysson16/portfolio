import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const rootDir = resolve('..');
const publicVideosDir = resolve(rootDir, 'public', 'videos');
const outLinkedinDir = resolve(rootDir, 'output', 'videos', 'linkedin-4x5');
const outLandscapeDir = resolve(rootDir, 'output', 'videos', 'horizontal-16x9');

mkdirSync(publicVideosDir, { recursive: true });
mkdirSync(outLinkedinDir, { recursive: true });
mkdirSync(outLandscapeDir, { recursive: true });

// Re-render all full-product walkthrough videos (keep mobile-suite since it already shows all 3 apps cleanly)
const items = [
  { id: 'dechy', stillFrame: 1060 },
  { id: 'edusync', stillFrame: 1150 },
  { id: 'catalogo-jieda', stillFrame: 1060 },
  { id: 'sicom', stillFrame: 615 },
  { id: 'vivegood', stillFrame: 525 },
  { id: 'showreel', stillFrame: 150 },
];

const remotionBin = resolve('node_modules', '.bin', process.platform === 'win32' ? 'remotion.cmd' : 'remotion');

const runRemotion = (args) => {
  console.log(`\n> remotion ${args.join(' ')}`);
  execFileSync(remotionBin, args, { stdio: 'inherit', shell: process.platform === 'win32' });
};

for (const item of items) {
  const landscapeOut = resolve(publicVideosDir, `${item.id}.mp4`);
  const posterOut = resolve(publicVideosDir, `${item.id}-poster.png`);
  const linkedinOut = resolve(outLinkedinDir, `${item.id}-linkedin-4x5.mp4`);

  runRemotion([
    'render',
    'src/index.ts',
    `${item.id}-landscape`,
    landscapeOut,
    '--codec=h264',
    '--crf=23',
    '--pixel-format=yuv420p',
    '--log=error',
  ]);
  copyFileSync(landscapeOut, resolve(outLandscapeDir, `${item.id}-16x9.mp4`));

  runRemotion([
    'still',
    'src/index.ts',
    `${item.id}-landscape`,
    posterOut,
    `--frame=${item.stillFrame}`,
    '--log=error',
  ]);

  runRemotion([
    'render',
    'src/index.ts',
    `${item.id}-linkedin`,
    linkedinOut,
    '--codec=h264',
    '--crf=23',
    '--pixel-format=yuv420p',
    '--log=error',
  ]);
}

console.log('\nTodos los videos de RECORRIDO COMPLETO por producto se renderizaron correctamente.');
