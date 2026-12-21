import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MOBILE_APPS } from '../data';
import { ACCENTS, COLORS, FONT_MONO, FONT_SANS, type AccentKey } from '../theme';
import { Browser3DFrame, Phone3DFrame } from '../components/DeviceFrames';

interface ReelSlide {
  num: string;
  eyebrow: string;
  title: string;
  caption: string;
  image: string;
  url: string;
  accent: AccentKey;
  tags: string[];
  motion: 'spin-left' | 'slide-zoom' | 'spin-right' | 'pan-detail';
}

const REEL_SLIDES: ReelSlide[] = [
  {
    num: '01 / 05',
    eyebrow: 'DECHY · SOLUCIÓN EMPRESARIAL',
    title: 'Calculadora Cielo Raso + Plano 2D en vivo',
    caption: 'Metrado automático, modulación en plano 2D y exportación PDF/Excel conectado a inventario.',
    image: 'captures/dechy-2-plano2d.png',
    url: 'dechy-inventario.vercel.app/tienda/calculadora',
    accent: 'lime',
    tags: ['React', 'TypeScript', 'Firebase'],
    motion: 'spin-left',
  },
  {
    num: '02 / 05',
    eyebrow: 'EDUSYNC · AULA INTELIGENTE + IA',
    title: 'Portal Docente, Estudiante y Gemini AI',
    caption: 'Analítica de notas, asistencia semanal y tutor académico inteligente en una sola web.',
    image: 'captures/edusync-4-faculty.png',
    url: 'edusync-ashen.vercel.app/faculty',
    accent: 'blue',
    tags: ['React', 'Gemini AI', 'Charts'],
    motion: 'spin-right',
  },
  {
    num: '03 / 05',
    eyebrow: 'CATÁLOGOS DECHY & JIEDA',
    title: 'E-commerce de acabados con 218 productos',
    caption: 'Catálogo ultrarrápido con Astro + React, stock en tiempo real y cotización por WhatsApp.',
    image: 'captures/dechy-cat-2-productos.png',
    url: 'catalogo-dechy.vercel.app',
    accent: 'pink',
    tags: ['Astro', 'React', 'E-commerce'],
    motion: 'slide-zoom',
  },
  {
    num: '04 / 05',
    eyebrow: 'VIVEGOOD · BIENESTAR + IA',
    title: 'Seguimiento de hábitos impulsado por IA',
    caption: 'Plataforma web y app Flutter offline-first con calendario dinámico y estadísticas.',
    image: 'captures/vivegood-1-hero.png',
    url: 'vivegood-app.vercel.app',
    accent: 'violet',
    tags: ['Flutter', 'Supabase', 'Google AI'],
    motion: 'pan-detail',
  },
];

export const Showreel: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const isPortrait = height > width;

  const progress = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        fontFamily: FONT_SANS,
        color: '#fff',
        overflow: 'hidden',
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 880,
          height: 880,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(198,255,69,0.22) 0%, transparent 66%)',
          top: -260,
          left: -180,
          filter: 'blur(42px)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          padding: isPortrait ? '30px 44px' : '22px 48px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 25,
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.04em' }}>
          JEYSSON<span style={{ color: '#c6ff45' }}>.DEV</span>
        </div>
        <div
          style={{
            fontSize: 12,
            fontWeight: 800,
            color: '#c6ff45',
            letterSpacing: '0.14em',
            padding: '6px 14px',
            borderRadius: 99,
            background: 'rgba(198,255,69,0.12)',
            border: '1px solid rgba(198,255,69,0.32)',
          }}
        >
          PROYECTOS REALES · 2026
        </div>
      </div>

      <div style={{ position: 'absolute', top: 0, left: 0, height: 4, width: `${progress}%`, background: '#c6ff45', zIndex: 30 }} />

      {/* Hero Intro: 0 - 105 */}
      <Sequence from={0} durationInFrames={105}>
        <ReelHero isPortrait={isPortrait} />
      </Sequence>

      {/* 4 Real Web Projects: 130 frames each (105 -> 625) */}
      {REEL_SLIDES.map((slide, i) => (
        <Sequence key={slide.num} from={105 + i * 130} durationInFrames={130}>
          <ReelWebScene slide={slide} isPortrait={isPortrait} durationInFrames={130} />
        </Sequence>
      ))}

      {/* 5th Spotlight: 3 Real Flutter Apps in 3D Fan (625 -> 765) */}
      <Sequence from={625} durationInFrames={140}>
        <ReelMobileTrioScene isPortrait={isPortrait} />
      </Sequence>

      {/* Final Hire CTA (765 -> 900) */}
      <Sequence from={765} durationInFrames={135}>
        <ReelOutro isPortrait={isPortrait} />
      </Sequence>
    </AbsoluteFill>
  );
};

const ReelHero: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });
  const exit = interpolate(frame, [90, 105], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ padding: isPortrait ? '140px 52px' : '105px 72px', justifyContent: 'center', opacity: exit }}>
      <div style={{ fontSize: 15, fontWeight: 800, color: '#c6ff45', letterSpacing: '0.16em' }}>
        ● JEYSSON SÁNCHEZ · PERÚ · REMOTO
      </div>
      <h1
        style={{
          margin: '18px 0 0',
          fontSize: isPortrait ? 80 : 74,
          fontWeight: 800,
          lineHeight: 0.94,
          letterSpacing: '-0.06em',
          transform: `translateY(${interpolate(s, [0, 1], [34, 0])}px)`,
          opacity: s,
        }}
      >
        Soluciones reales en <span style={{ color: '#c6ff45' }}>producción</span>.
      </h1>
      <p style={{ margin: '22px 0 0', fontSize: isPortrait ? 27 : 24, color: '#d4d4d8', maxWidth: 840, lineHeight: 1.4 }}>
        Frontend Angular & TypeScript + productos Full-Stack en React, Astro, Node.js, Python y Flutter.
      </p>
      <div style={{ marginTop: 32, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        {['Angular + RxJS', 'TypeScript', 'React / Astro', 'Node.js / .NET', 'Python + IA', 'Flutter'].map((t) => (
          <span
            key={t}
            style={{
              padding: '10px 16px',
              borderRadius: 99,
              border: `1px solid ${COLORS.border}`,
              background: 'rgba(255,255,255,0.05)',
              fontSize: 15,
              fontWeight: 700,
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const ReelWebScene: React.FC<{ slide: ReelSlide; isPortrait: boolean; durationInFrames: number }> = ({
  slide,
  isPortrait,
  durationInFrames,
}) => {
  const accent = ACCENTS[slide.accent];
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });
  const exit = interpolate(frame, [durationInFrames - 14, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? '108px 40px 52px' : '74px 48px 34px',
        display: 'flex',
        flexDirection: 'column',
        gap: isPortrait ? 20 : 14,
        opacity: exit,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 14, opacity: s }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 800, color: accent.main, letterSpacing: '0.14em' }}>
            {slide.num} · {slide.eyebrow}
          </div>
          <div style={{ fontSize: isPortrait ? 38 : 28, fontWeight: 800, letterSpacing: '-0.04em', marginTop: 4 }}>
            {slide.title}
          </div>
        </div>
        {!isPortrait && (
          <div style={{ display: 'flex', gap: 8 }}>
            {slide.tags.map((t) => (
              <span
                key={t}
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  padding: '6px 12px',
                  borderRadius: 99,
                  background: accent.soft,
                  border: `1px solid ${accent.border}`,
                  color: accent.main,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      <div style={{ flex: 1, minHeight: 0 }}>
        <Browser3DFrame
          image={slide.image}
          url={slide.url}
          accent={slide.accent}
          motion={slide.motion}
          durationInFrames={durationInFrames}
          compact={isPortrait}
        />
      </div>

      <div
        style={{
          padding: isPortrait ? '16px 20px' : '11px 16px',
          borderRadius: 14,
          background: 'rgba(17,22,18,0.9)',
          border: `1px solid ${COLORS.border}`,
          fontSize: isPortrait ? 19 : 15,
          color: '#e4e4e7',
        }}
      >
        {slide.caption}
      </div>
    </AbsoluteFill>
  );
};

const ReelMobileTrioScene: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = interpolate(frame, [124, 140], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? '115px 36px 56px' : '74px 52px 34px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        textAlign: 'center',
        opacity: exit,
      }}
    >
      <div>
        <div style={{ fontSize: 13, fontWeight: 800, color: '#fb923c', letterSpacing: '0.15em' }}>
          05 / 05 · APPS MÓVILES FLUTTER REALES
        </div>
        <div style={{ fontSize: isPortrait ? 40 : 32, fontWeight: 800, letterSpacing: '-0.04em', marginTop: 4 }}>
          RestoFlow (D&apos; Gilberth) · JeyTracker · TrackerFit
        </div>
      </div>

      <div style={{ perspective: 1400, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: isPortrait ? 16 : 36 }}>
        {MOBILE_APPS.map((app, i) => {
          const offset = i - 1;
          const s = spring({ frame: Math.max(0, frame - i * 6), fps, config: { damping: 14 } });
          return (
            <Phone3DFrame
              key={app.id}
              image={app.image}
              accent={app.accent}
              width={isPortrait ? (i === 1 ? 265 : 215) : i === 1 ? 225 : 190}
              height={isPortrait ? (i === 1 ? 530 : 430) : i === 1 ? 450 : 380}
              rotateY={offset * -20 + Math.sin(frame / 18) * 4}
              rotateZ={offset * 3}
              translateY={Math.abs(offset) * 16}
              scale={interpolate(s, [0, 1], [0.8, 1])}
              opacity={s}
            />
          );
        })}
      </div>

      <div style={{ fontSize: isPortrait ? 19 : 15, color: '#d4d4d8' }}>
        Clean Architecture · BLoC · Firebase · SQLite Offline-first
      </div>
    </AbsoluteFill>
  );
};

const ReelOutro: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? '140px 52px' : '105px 72px',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          transform: `scale(${interpolate(s, [0, 1], [0.92, 1])})`,
          opacity: s,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <div
          style={{
            padding: '9px 20px',
            borderRadius: 999,
            background: '#c6ff45',
            color: '#09100a',
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: '0.12em',
          }}
        >
          DISPONIBLE PARA ROLES FRONTEND / FULL-STACK REMOTOS
        </div>
        <h2 style={{ margin: 0, fontSize: isPortrait ? 62 : 58, fontWeight: 800, letterSpacing: '-0.05em' }}>
          ¿Construimos tu próximo producto?
        </h2>
        <p style={{ margin: 0, fontSize: isPortrait ? 25 : 22, color: '#d4d4d8', maxWidth: 780 }}>
          Jeysson Sánchez · Angular · TypeScript · React · Node.js · Python · Flutter
        </p>
        <div style={{ marginTop: 10, display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center', fontFamily: FONT_MONO, fontSize: isPortrait ? 18 : 16 }}>
          <span style={{ padding: '12px 22px', borderRadius: 12, background: '#c6ff45', color: '#09100a', fontWeight: 800 }}>
            jeysson-portfolio.vercel.app
          </span>
          <span style={{ padding: '12px 22px', borderRadius: 12, background: 'rgba(255,255,255,0.06)', border: `1px solid ${COLORS.border}`, color: '#fff', fontWeight: 700 }}>
            github.com/Jeysson16
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
