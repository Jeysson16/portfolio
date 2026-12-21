import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { SHOWCASE_PROJECTS, type ShowcaseProject } from '../data';
import { ACCENTS, COLORS, FONT_MONO, FONT_SANS } from '../theme';
import { MockScreen } from '../components/MockScreens';

export type ProjectShowcaseProps = {
  projectId: ShowcaseProject['id'];
};

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ projectId }) => {
  const project = SHOWCASE_PROJECTS[projectId];
  const accent = ACCENTS[project.accent];
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const isPortrait = height > width;

  const progress = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        fontFamily: FONT_SANS,
        color: COLORS.text,
        overflow: 'hidden',
      }}
    >
      {/* Subtle architectural grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      {/* Ambient radial glow */}
      <div
        style={{
          position: 'absolute',
          width: isPortrait ? 780 : 900,
          height: isPortrait ? 780 : 900,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accent.glow} 0%, transparent 66%)`,
          top: -220,
          right: -180,
          filter: 'blur(40px)',
        }}
      />

      {/* Top brand bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          padding: isPortrait ? '34px 44px' : '24px 48px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 20,
        }}
      >
        <div style={{ fontSize: isPortrait ? 20 : 18, fontWeight: 800, letterSpacing: '-0.04em' }}>
          JEYSSON<span style={{ color: '#c6ff45' }}>.DEV</span>
        </div>
        <div
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: COLORS.muted,
            padding: '7px 14px',
            borderRadius: 999,
            border: `1px solid ${COLORS.border}`,
            background: 'rgba(17,22,18,0.85)',
          }}
        >
          {project.repoShort}
        </div>
      </div>

      {/* Top progress bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: 4,
          width: `${progress}%`,
          background: accent.main,
          zIndex: 30,
        }}
      />

      {/* SCENE 1: Intro Hook (0 - 95) */}
      <Sequence from={0} durationInFrames={95}>
        <IntroScene project={project} accent={accent} isPortrait={isPortrait} />
      </Sequence>

      {/* SCENE 2: Live Animated Mock UI (95 - 355) */}
      <Sequence from={95} durationInFrames={260}>
        <MockUiScene project={project} accent={accent} isPortrait={isPortrait} />
      </Sequence>

      {/* SCENE 3: Outcomes & Stack (355 - 455) */}
      <Sequence from={355} durationInFrames={100}>
        <ImpactScene project={project} accent={accent} isPortrait={isPortrait} />
      </Sequence>

      {/* SCENE 4: CTA Outro (455 - 540) */}
      <Sequence from={455} durationInFrames={85}>
        <OutroScene project={project} accent={accent} isPortrait={isPortrait} fps={fps} />
      </Sequence>
    </AbsoluteFill>
  );
};

const IntroScene: React.FC<{
  project: ShowcaseProject;
  accent: (typeof ACCENTS)['lime'];
  isPortrait: boolean;
}> = ({ project, accent, isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 14 } });
  const problemSpring = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 14 } });
  const exitOpacity = interpolate(frame, [80, 95], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? '140px 52px' : '110px 72px',
        justifyContent: 'center',
        opacity: exitOpacity,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignSelf: 'flex-start',
          padding: '8px 16px',
          borderRadius: 999,
          background: accent.soft,
          border: `1px solid ${accent.border}`,
          color: accent.main,
          fontSize: isPortrait ? 15 : 14,
          fontWeight: 800,
          letterSpacing: '0.12em',
        }}
      >
        {project.eyebrow}
      </div>

      <h1
        style={{
          margin: '24px 0 0',
          fontSize: isPortrait ? 72 : 68,
          fontWeight: 800,
          lineHeight: 0.98,
          letterSpacing: '-0.05em',
          maxWidth: isPortrait ? '100%' : 980,
          transform: `translateY(${interpolate(titleSpring, [0, 1], [34, 0])}px)`,
          opacity: titleSpring,
        }}
      >
        {project.title}
      </h1>

      <p
        style={{
          margin: '24px 0 0',
          fontSize: isPortrait ? 28 : 25,
          lineHeight: 1.4,
          color: '#d4d4d8',
          maxWidth: 880,
          opacity: titleSpring,
        }}
      >
        {project.subtitle}
      </p>

      <div
        style={{
          marginTop: 38,
          display: 'grid',
          gridTemplateColumns: isPortrait ? '1fr' : '1fr 1fr',
          gap: 18,
          transform: `translateY(${interpolate(problemSpring, [0, 1], [24, 0])}px)`,
          opacity: problemSpring,
        }}
      >
        <div style={{ padding: 22, borderRadius: 18, background: 'rgba(255,255,255,0.035)', border: `1px solid ${COLORS.border}` }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: COLORS.dim, letterSpacing: '0.12em' }}>PROBLEMA</div>
          <div style={{ fontSize: isPortrait ? 21 : 18, color: '#e4e4e7', marginTop: 8, lineHeight: 1.4 }}>{project.problem}</div>
        </div>
        <div style={{ padding: 22, borderRadius: 18, background: accent.soft, border: `1px solid ${accent.border}` }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: accent.main, letterSpacing: '0.12em' }}>SOLUCIÓN IMPLEMENTADA</div>
          <div style={{ fontSize: isPortrait ? 21 : 18, color: '#fff', marginTop: 8, lineHeight: 1.4, fontWeight: 600 }}>{project.solution}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const MockUiScene: React.FC<{
  project: ShowcaseProject;
  accent: (typeof ACCENTS)['lime'];
  isPortrait: boolean;
}> = ({ project, accent, isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 15 } });
  const exit = interpolate(frame, [242, 260], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? '115px 40px 60px' : '82px 54px 40px',
        justifyContent: 'center',
        gap: 20,
        opacity: exit,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 10 }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 800, color: accent.main, letterSpacing: '0.14em' }}>
            DEMO INTERACTIVO DE RESULTADOS
          </div>
          <div style={{ fontSize: isPortrait ? 34 : 28, fontWeight: 800, letterSpacing: '-0.03em' }}>
            {project.title}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {project.tags.slice(0, 4).map((t) => (
            <span
              key={t}
              style={{
                fontSize: 12,
                fontWeight: 700,
                padding: '5px 11px',
                borderRadius: 99,
                background: 'rgba(255,255,255,0.06)',
                border: `1px solid ${COLORS.border}`,
                color: '#e4e4e7',
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Browser / App Window Frame */}
      <div
        style={{
          flex: 1,
          borderRadius: 22,
          border: `1px solid ${accent.border}`,
          background: '#0d110e',
          boxShadow: `0 30px 90px rgba(0,0,0,0.65), 0 0 60px ${accent.soft}`,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          transform: `scale(${interpolate(enter, [0, 1], [0.94, 1])}) translateY(${interpolate(enter, [0, 1], [24, 0])}px)`,
        }}
      >
        <div
          style={{
            height: 40,
            background: '#141915',
            borderBottom: `1px solid ${COLORS.border}`,
            display: 'flex',
            alignItems: 'center',
            padding: '0 16px',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', gap: 7 }}>
            <span style={{ width: 10, height: 10, borderRadius: 99, background: '#ef4444' }} />
            <span style={{ width: 10, height: 10, borderRadius: 99, background: '#f59e0b' }} />
            <span style={{ width: 10, height: 10, borderRadius: 99, background: '#22c55e' }} />
          </div>
          <div
            style={{
              marginLeft: 10,
              fontFamily: FONT_MONO,
              fontSize: 12,
              color: COLORS.muted,
              background: 'rgba(0,0,0,0.35)',
              padding: '4px 12px',
              borderRadius: 8,
            }}
          >
            https://{project.windowUrl}
          </div>
        </div>
        <div style={{ flex: 1, padding: isPortrait ? 22 : 24 }}>
          <MockScreen projectId={project.id} compact={isPortrait} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ImpactScene: React.FC<{
  project: ShowcaseProject;
  accent: (typeof ACCENTS)['lime'];
  isPortrait: boolean;
}> = ({ project, accent, isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = interpolate(frame, [85, 100], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? '140px 52px' : '110px 72px',
        justifyContent: 'center',
        gap: 32,
        opacity: exit,
      }}
    >
      <div>
        <div style={{ fontSize: 14, fontWeight: 800, color: accent.main, letterSpacing: '0.14em' }}>
          ARQUITECTURA Y RESULTADOS
        </div>
        <h2 style={{ margin: '10px 0 0', fontSize: isPortrait ? 52 : 48, fontWeight: 800, letterSpacing: '-0.04em' }}>
          Construido para operar en producción.
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : 'repeat(3, 1fr)', gap: 18 }}>
        {project.highlights.map((h, i) => {
          const s = spring({ frame: Math.max(0, frame - i * 8), fps, config: { damping: 13 } });
          return (
            <div
              key={h.label}
              style={{
                background: '#121713',
                border: `1px solid ${i === 0 ? accent.border : COLORS.border}`,
                borderRadius: 20,
                padding: 26,
                transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
                opacity: s,
              }}
            >
              <div style={{ fontSize: 13, color: COLORS.muted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                {h.label}
              </div>
              <div style={{ fontSize: isPortrait ? 40 : 36, fontWeight: 800, color: accent.main, marginTop: 10 }}>
                {h.value}
              </div>
              <div style={{ fontSize: 16, color: '#d4d4d8', marginTop: 8 }}>{h.detail}</div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        {project.tags.map((tag) => (
          <span
            key={tag}
            style={{
              padding: '10px 18px',
              borderRadius: 999,
              border: `1px solid ${COLORS.border}`,
              background: 'rgba(255,255,255,0.04)',
              fontSize: 16,
              fontWeight: 700,
              color: '#fff',
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const OutroScene: React.FC<{
  project: ShowcaseProject;
  accent: (typeof ACCENTS)['lime'];
  isPortrait: boolean;
  fps: number;
}> = ({ project, accent, isPortrait, fps }) => {
  const frame = useCurrentFrame();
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
            padding: '8px 18px',
            borderRadius: 999,
            background: '#c6ff45',
            color: '#09100a',
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: '0.1em',
          }}
        >
          ● ABIERTO A OPORTUNIDADES REMOTAS · PERÚ
        </div>
        <h2 style={{ margin: 0, fontSize: isPortrait ? 62 : 58, fontWeight: 800, letterSpacing: '-0.05em' }}>
          Jeysson Sánchez
        </h2>
        <p style={{ margin: 0, fontSize: isPortrait ? 26 : 24, color: '#d4d4d8', maxWidth: 760 }}>
          Frontend Angular & TypeScript · Full-Stack React, Node.js & Python
        </p>
        <div
          style={{
            marginTop: 14,
            padding: '14px 26px',
            borderRadius: 14,
            border: `1px solid ${accent.border}`,
            background: accent.soft,
            fontFamily: FONT_MONO,
            fontSize: isPortrait ? 20 : 18,
            color: '#fff',
            fontWeight: 700,
          }}
        >
          {project.repoShort}
        </div>
      </div>
    </AbsoluteFill>
  );
};
