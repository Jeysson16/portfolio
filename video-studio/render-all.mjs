import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const rootDir = resolve('..');
const publicVideosDir = resolve(rootDir, 'public', 'videos');
const outLinkedinDir = resolve(rootDir, 'output', 'videos', 'linkedin-4x5');
const outLandscapeDir = resolve(rootDir, 'output', 'videos', 'horizontal-16x9');

mkdirSync(publicVideosDir, { recursive: true });
mkdirSync(outLinkedinDir, { recursive: true });
mkdirSync(outLandscapeDir, { recursive: true });

const items = [
  { id: 'showreel', stillFrame: 150 },
  { id: 'enterprise-chat', stillFrame: 165 },
  { id: 'dechy', stillFrame: 165 },
  { id: 'etral', stillFrame: 165 },
  { id: 'nutrivision', stillFrame: 165 },
  { id: 'edusync', stillFrame: 165 },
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

  // 1. Render 16:9 landscape MP4 (portfolio + LinkedIn Featured / YouTube)
  runRemotion([
    'render',
    'src/index.ts',
    `${item.id}-landscape`,
    landscapeOut,
    '--codec=h264',
    '--crf=24',
    '--pixel-format=yuv420p',
    '--log=error',
  ]);
  copyFileSync(landscapeOut, resolve(outLandscapeDir, `${item.id}-16x9.mp4`));

  // 2. Render poster thumbnail for instant web preview
  runRemotion([
    'still',
    'src/index.ts',
    `${item.id}-landscape`,
    posterOut,
    `--frame=${item.stillFrame}`,
    '--log=error',
  ]);

  // 3. Render 4:5 vertical/feed MP4 optimized for LinkedIn feed
  runRemotion([
    'render',
    'src/index.ts',
    `${item.id}-linkedin`,
    linkedinOut,
    '--codec=h264',
    '--crf=24',
    '--pixel-format=yuv420p',
    '--log=error',
  ]);
}

console.log('\nTodos los videos y posters se renderizaron correctamente.');
