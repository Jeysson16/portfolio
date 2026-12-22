import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONT_CLEAN, FONT_MONO, type ProductPalette } from '../productThemes';
import { StudioBackdrop, TopStudioHud } from '../components/StudioMotionDecor';

const TRACKER_PALETTE: ProductPalette = {
  bgFrom: '#070d1b',
  bgTo: '#172554',
  orbA: 'rgba(56, 189, 248, 0.24)',
  orbB: 'rgba(236, 72, 153, 0.18)',
  text: '#f8fafc',
  muted: '#cbd5e1',
  accent: '#38bdf8',
  accentSoft: 'rgba(56, 189, 248, 0.14)',
  accentText: '#082f49',
  frameBg: '#090d16',
  frameBorder: 'rgba(56, 189, 248, 0.28)',
  pillBg: 'rgba(15, 23, 42, 0.90)',
  pillText: '#ffffff',
  isLight: false,
};

const SLIDES = [
  {
    eyebrow: '01 · ENTRENAMIENTO HÍBRIDO',
    title: 'Rutinas, cargas e historial.',
    desc: 'Programas de fuerza y artes marciales conectados a la API de 1,324 ejercicios con fotos y GIFs.',
    image: 'captures/trackerfit.webp',
    accent: '#ec4899',
    bgFrom: '#0b1020',
    bgTo: '#1f102e',
  },
  {
    eyebrow: '02 · NUTRICIÓN & TDEE',
    title: 'Calorías, macros y tendencia.',
    desc: 'Panel nutricional con gasto energético (TDEE), proteína, grasas, carbohidratos y evolución de peso.',
    image: 'captures/trackerfit-nutri-1-dashboard.png',
    accent: '#3b82f6',
    bgFrom: '#070d1b',
    bgTo: '#102242',
  },
  {
    eyebrow: '03 · ESCÁNER + AI FOOD LOG',
    title: 'Foto, código de barras o voz.',
    desc: 'Reconocimiento automático con Gemini Vision, Nutri-Score y 1,081 alimentos de Tablas INS Perú.',
    image: 'captures/trackerfit-nutri-4-ai-log.png',
    accent: '#38bdf8',
    bgFrom: '#07111e',
    bgTo: '#0d2638',
  },
  {
    eyebrow: '04 · MACROS & MICRONUTRIENTES',
    title: 'Analítica clínica de vitaminas.',
    desc: 'Seguimiento mensual de adherencia, 14 vitaminas (A, C, D, B12) y 10 minerales esenciales (Fe, Mg, K).',
    image: 'captures/trackerfit-nutri-7-micros.png',
    accent: '#60a5fa',
    bgFrom: '#080e1d',
    bgTo: '#172554',
  },
];

export const TrackerFitNutrition: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const isPortrait = height > width;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_CLEAN, overflow: 'hidden', background: '#070d1b', color: '#f8fafc' }}>
      <Sequence from={0} durationInFrames={80}>
        <IntroAct isPortrait={isPortrait} />
      </Sequence>

      {SLIDES.map((slide, idx) => (
        <Sequence key={slide.eyebrow} from={80 + idx * 125} durationInFrames={125}>
          <FramelessScreenAct slide={slide} idx={idx} isPortrait={isPortrait} />
        </Sequence>
      ))}

      <Sequence from={580} durationInFrames={140}>
        <FinaleGalleryAct isPortrait={isPortrait} />
      </Sequence>

      {frame >= 75 && frame < 580 && (
        <TopStudioHud
          brand="TRACKERFIT · NUTRICIÓN IA"
          stack={['Flutter', 'Gemini Vision', 'INS Perú']}
          palette={TRACKER_PALETTE}
          isPortrait={isPortrait}
          progress={frame / durationInFrames}
        />
      )}
    </AbsoluteFill>
  );
};

const IntroAct: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });
  const exit = interpolate(frame, [66, 80], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(145deg, #070d1b 0%, #172554 100%)',
        padding: isPortrait ? '0 64px' : '0 110px',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        opacity: exit,
      }}
    >
      <StudioBackdrop palette={TRACKER_PALETTE} isPortrait={isPortrait} />
      <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: '0.24em', color: '#38bdf8' }}>
        TRACKERFIT · SMARTFIT AI
      </div>
      <h1
        style={{
          margin: '18px 0 0',
          fontSize: isPortrait ? 76 : 68,
          fontWeight: 900,
          lineHeight: 1.0,
          letterSpacing: '-0.05em',
          transform: `translateY(${interpolate(s, [0, 1], [28, 0])}px)`,
          opacity: s,
        }}
      >
        Entrenamiento y nutrición inteligente en Flutter.
      </h1>
      <p style={{ margin: '22px 0 0', fontSize: isPortrait ? 26 : 22, color: '#cbd5e1', maxWidth: 780 }}>
        1,324 ejercicios con GIFs, escáner de alimentos, AI Food Log con Gemini y Tablas Peruanas INS.
      </p>
    </AbsoluteFill>
  );
};

const FramelessScreenAct: React.FC<{
  slide: (typeof SLIDES)[number];
  idx: number;
  isPortrait: boolean;
}> = ({ slide, idx, isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 95 } });
  const exit = interpolate(frame, [110, 125], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const side = idx % 2 === 0 ? 1 : -1;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(145deg, ${slide.bgFrom} 0%, ${slide.bgTo} 100%)`,
        padding: isPortrait ? '130px 56px 76px' : '74px 96px 46px',
        display: 'flex',
        flexDirection: isPortrait ? 'column' : side === 1 ? 'row' : 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: isPortrait ? 32 : 68,
        opacity: exit,
      }}
    >
      <StudioBackdrop palette={{ ...TRACKER_PALETTE, accent: slide.accent }} isPortrait={isPortrait} />
      <div
        style={{
          flex: isPortrait ? '0 0 auto' : 1,
          textAlign: isPortrait ? 'center' : 'left',
          opacity: s,
          transform: `translateY(${interpolate(s, [0, 1], [26, 0])}px)`,
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: '5px 14px',
            borderRadius: 99,
            background: `${slide.accent}22`,
            border: `1px solid ${slide.accent}55`,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: '0.18em',
            color: slide.accent,
          }}
        >
          {slide.eyebrow}
        </div>
        <h2
          style={{
            margin: '16px 0 0',
            fontSize: isPortrait ? 54 : 50,
            fontWeight: 900,
            lineHeight: 1.04,
            letterSpacing: '-0.045em',
          }}
        >
          {slide.title}
        </h2>
        <p style={{ margin: '18px 0 0', fontSize: isPortrait ? 24 : 21, lineHeight: 1.48, color: '#cbd5e1' }}>
          {slide.desc}
        </p>
      </div>

      {/* Crisp frameless app screenshot (NO phone bezel or notch!) */}
      <div
        style={{
          flex: isPortrait ? 1 : '0 0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10,
        }}
      >
        <div
          style={{
            width: isPortrait ? 400 : 300,
            height: isPortrait ? 780 : 590,
            borderRadius: 22,
            overflow: 'hidden',
            border: `1.5px solid ${slide.accent}66`,
            boxShadow: `0 30px 75px rgba(2,6,23,0.55), 0 0 40px ${slide.accent}22`,
            transform: `translateY(${interpolate(s, [0, 1], [32, 0])}px) scale(${interpolate(s, [0, 1], [0.92, 1])})`,
            opacity: s,
            background: '#090d16',
          }}
        >
          <Img
            src={staticFile(slide.image)}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const FinaleGalleryAct: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });

  const screens = [
    'captures/trackerfit-nutri-3-scanner.png',
    'captures/trackerfit-nutri-1-dashboard.png',
    'captures/trackerfit-nutri-2-logger.png',
  ];

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(145deg, #070d1b 0%, #0f172a 100%)',
        padding: isPortrait ? '96px 40px 72px' : '44px 64px 36px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        textAlign: 'center',
      }}
    >
      <StudioBackdrop palette={TRACKER_PALETTE} isPortrait={isPortrait} />
      <div style={{ zIndex: 10 }}>
        <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.2em', color: '#38bdf8' }}>
          TRACKERFIT · ECOSISTEMA COMPLETO
        </div>
        <h2 style={{ margin: '8px 0 0', fontSize: isPortrait ? 48 : 42, fontWeight: 900, letterSpacing: '-0.04em' }}>
          Entrena, escanea y controla tus macros.
        </h2>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: isPortrait ? 18 : 28, zIndex: 10 }}>
        {screens.map((img, i) => {
          const sp = spring({ frame: Math.max(0, frame - i * 5), fps, config: { damping: 14 } });
          const isCenter = i === 1;
          return (
            <div
              key={img}
              style={{
                width: isPortrait ? (isCenter ? 290 : 230) : isCenter ? 235 : 195,
                height: isPortrait ? (isCenter ? 560 : 450) : isCenter ? 460 : 385,
                borderRadius: 18,
                overflow: 'hidden',
                border: `1.5px solid ${isCenter ? '#38bdf888' : 'rgba(255,255,255,0.18)'}`,
                boxShadow: '0 26px 60px rgba(2,6,23,0.52)',
                transform: `translateY(${interpolate(sp, [0, 1], [30, isCenter ? -10 : 12])}px)`,
                opacity: sp,
              }}
            >
              <Img src={staticFile(img)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }} />
            </div>
          );
        })}
      </div>

      <div style={{ opacity: s, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, zIndex: 10 }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: '#38bdf8', fontWeight: 700 }}>
          Flutter · Dart · Gemini Vision · INS Tablas Peruanas · API Exercises
        </div>
        <div style={{ fontSize: 14, color: '#94a3b8', fontWeight: 600 }}>
          Desarrollado por <strong style={{ color: '#ffffff' }}>Jeysson Sánchez</strong> · github.com/Jeysson16/TrackerFit
        </div>
      </div>
    </AbsoluteFill>
  );
};
