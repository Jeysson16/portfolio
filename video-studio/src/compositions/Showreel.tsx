import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { SHOWCASE_PROJECTS, SHOWREEL_ORDER } from '../data';
import { ACCENTS, COLORS, FONT_MONO, FONT_SANS } from '../theme';
import { MockScreen } from '../components/MockScreens';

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
          width: 850,
          height: 850,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(198,255,69,0.22) 0%, transparent 66%)',
          top: -280,
          left: -180,
          filter: 'blur(40px)',
        }}
      />

      {/* Top Bar */}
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
          zIndex: 20,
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
          PORTFOLIO SHOWREEL 2026
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: 4,
          width: `${progress}%`,
          background: '#c6ff45',
          zIndex: 30,
        }}
      />

      {/* Hero Intro: 0 - 110 */}
      <Sequence from={0} durationInFrames={110}>
        <ReelHero isPortrait={isPortrait} />
      </Sequence>

      {/* 5 Project Spotlights: 130 frames each (4.3s each) */}
      {SHOWREEL_ORDER.map((projectId, index) => (
        <Sequence key={projectId} from={110 + index * 130} durationInFrames={130}>
          <ReelProjectSlide projectId={projectId} index={index + 1} isPortrait={isPortrait} />
        </Sequence>
      ))}

      {/* Final CTA: 760 - 900 */}
      <Sequence from={760} durationInFrames={140}>
        <ReelOutro isPortrait={isPortrait} />
      </Sequence>
    </AbsoluteFill>
  );
};

const ReelHero: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });
  const exit = interpolate(frame, [95, 110], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? '140px 52px' : '105px 72px',
        justifyContent: 'center',
        opacity: exit,
      }}
    >
      <div style={{ fontSize: 15, fontWeight: 800, color: '#c6ff45', letterSpacing: '0.16em' }}>
        ● JEYSSON SÁNCHEZ · PERÚ · REMOTO
      </div>
      <h1
        style={{
          margin: '18px 0 0',
          fontSize: isPortrait ? 82 : 76,
          fontWeight: 800,
          lineHeight: 0.94,
          letterSpacing: '-0.06em',
          transform: `translateY(${interpolate(s, [0, 1], [34, 0])}px)`,
          opacity: s,
        }}
      >
        Frontend que <span style={{ color: '#c6ff45' }}>mueve</span> el negocio.
      </h1>
      <p
        style={{
          margin: '24px 0 0',
          fontSize: isPortrait ? 28 : 24,
          color: '#d4d4d8',
          maxWidth: 840,
          lineHeight: 1.4,
        }}
      >
        Especialista en Angular y TypeScript + soluciones Full-Stack con React, Node.js, Python e IA.
      </p>
      <div style={{ marginTop: 34, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        {['Angular + RxJS', 'TypeScript', 'React', 'Node.js / .NET', 'Python / FastAPI', 'Flutter'].map((t) => (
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

const ReelProjectSlide: React.FC<{
  projectId: (typeof SHOWREEL_ORDER)[number];
  index: number;
  isPortrait: boolean;
}> = ({ projectId, index, isPortrait }) => {
  const project = SHOWCASE_PROJECTS[projectId];
  const accent = ACCENTS[project.accent];
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = spring({ frame, fps, config: { damping: 14 } });
  const exit = interpolate(frame, [115, 130], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? '110px 40px 52px' : '78px 54px 36px',
        gap: 16,
        opacity: exit,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 14 }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 800, color: accent.main, letterSpacing: '0.14em' }}>
            0{index} / 05 · {project.eyebrow}
          </div>
          <div style={{ fontSize: isPortrait ? 38 : 30, fontWeight: 800, letterSpacing: '-0.04em', marginTop: 4 }}>
            {project.title}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {project.tags.slice(0, 3).map((t) => (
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
      </div>

      <div
        style={{
          flex: 1,
          borderRadius: 20,
          border: `1px solid ${accent.border}`,
          background: '#0d110e',
          padding: isPortrait ? 20 : 22,
          boxShadow: `0 25px 70px rgba(0,0,0,0.6), 0 0 40px ${accent.soft}`,
          transform: `scale(${interpolate(s, [0, 1], [0.95, 1])})`,
          opacity: s,
        }}
      >
        <MockScreen projectId={projectId} compact={isPortrait} />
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
        padding: isPortrait ? '140px 52px' : '110px 72px',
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
        <h2 style={{ margin: 0, fontSize: isPortrait ? 64 : 60, fontWeight: 800, letterSpacing: '-0.05em' }}>
          ¿Construimos tu próximo producto?
        </h2>
        <p style={{ margin: 0, fontSize: isPortrait ? 26 : 23, color: '#d4d4d8', maxWidth: 760 }}>
          Jeysson Sánchez · Angular · TypeScript · React · Node.js · Python
        </p>
        <div
          style={{
            marginTop: 10,
            display: 'flex',
            gap: 14,
            flexWrap: 'wrap',
            justifyContent: 'center',
            fontFamily: FONT_MONO,
            fontSize: isPortrait ? 18 : 16,
          }}
        >
          <span style={{ padding: '12px 22px', borderRadius: 12, background: 'rgba(198,255,69,0.14)', border: '1px solid rgba(198,255,69,0.4)', color: '#c6ff45', fontWeight: 700 }}>
            github.com/Jeysson16
          </span>
          <span style={{ padding: '12px 22px', borderRadius: 12, background: 'rgba(255,255,255,0.06)', border: `1px solid ${COLORS.border}`, color: '#fff', fontWeight: 700 }}>
            contact@jeysson.dev
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
