import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const rootDir = resolve('..');
const publicVideosDir = resolve(rootDir, 'public', 'videos');
const outLinkedinDir = resolve(rootDir, 'output', 'videos', 'linkedin-4x5');
const outLandscapeDir = resolve(rootDir, 'output', 'videos', 'horizontal-16x9');

// Clean old mock videos so only authentic project videos remain
rmSync(publicVideosDir, { recursive: true, force: true });
rmSync(outLinkedinDir, { recursive: true, force: true });
rmSync(outLandscapeDir, { recursive: true, force: true });

mkdirSync(publicVideosDir, { recursive: true });
mkdirSync(outLinkedinDir, { recursive: true });
mkdirSync(outLandscapeDir, { recursive: true });

const items = [
  { id: 'showreel', stillFrame: 165 },
  { id: 'dechy', stillFrame: 270 },
  { id: 'edusync', stillFrame: 410 },
  { id: 'catalogo-jieda', stillFrame: 400 },
  { id: 'vivegood', stillFrame: 155 },
  { id: 'mobile-suite', stillFrame: 500 },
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

console.log('\nTodos los videos REALES (16:9 y 4:5) y posters se renderizaron correctamente.');
