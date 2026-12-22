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

// Full HD 1080p (--scale=1.5 on 1280x720 -> 1920x1080) + lossless PNG frames + CRF 15 High Quality H.264
const allItems = [
  { id: 'dechy', stillFrame: 760 },
  { id: 'metalflow', stillFrame: 390 },
  { id: 'trackerfit-nutricion', stillFrame: 640 },
  { id: 'fitness-apis', stillFrame: 225 },
  { id: 'gm-estilos', stillFrame: 420 },
  { id: 'habitdial', stillFrame: 350 },
  { id: 'catalogo-jieda', stillFrame: 610 },
  { id: 'edusync', stillFrame: 860 },
  { id: 'sicom', stillFrame: 250 },
  { id: 'emprende-esperanza', stillFrame: 245 },
  { id: 'vivegood', stillFrame: 250 },
  { id: 'mobile-suite', stillFrame: 500 },
  { id: 'showreel', stillFrame: 150 },
];
const cliFilter = process.argv.slice(2);
const items = cliFilter.length > 0 ? allItems.filter((it) => cliFilter.includes(it.id)) : allItems;

const remotionBin = resolve('node_modules', '.bin', process.platform === 'win32' ? 'remotion.cmd' : 'remotion');

const runRemotion = (args) => {
  console.log(`\n> remotion ${args.join(' ')}`);
  execFileSync(remotionBin, args, { stdio: 'inherit', shell: process.platform === 'win32' });
};

for (const item of items) {
  const landscapeOut = resolve(publicVideosDir, `${item.id}.mp4`);
  const posterOut = resolve(publicVideosDir, `${item.id}-poster.png`);
  const linkedinOut = resolve(outLinkedinDir, `${item.id}-linkedin-4x5.mp4`);

  // 16:9 Native 2K QHD 2560x1440 (scale=2 on 1280x720) with PNG frame pipeline & CRF 16
  runRemotion([
    'render',
    'src/index.ts',
    `${item.id}-landscape`,
    landscapeOut,
    '--codec=h264',
    '--crf=16',
    '--image-format=png',
    '--scale=2',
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
    '--image-format=png',
    '--scale=2',
    '--log=error',
  ]);

  // 4:5 LinkedIn 2K/2160p Vertical 1728x2160 (scale=1.6 on 1080x1350 -> exact even dims) with PNG frame pipeline & CRF 16
  runRemotion([
    'render',
    'src/index.ts',
    `${item.id}-linkedin`,
    linkedinOut,
    '--codec=h264',
    '--crf=16',
    '--image-format=png',
    '--scale=1.6',
    '--pixel-format=yuv420p',
    '--log=error',
  ]);
}

console.log('\nTodos los videos de RECORRIDO COMPLETO por producto se renderizaron correctamente.');
