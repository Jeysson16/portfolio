import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { REAL_PROJECTS, type RealProjectConfig, type RealScreenSlide } from '../data';
import { ACCENTS, COLORS, FONT_MONO, FONT_SANS } from '../theme';
import { Browser3DFrame } from '../components/DeviceFrames';

export type ProjectShowcaseProps = {
  projectId: RealProjectConfig['id'];
};

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ projectId }) => {
  const project = REAL_PROJECTS[projectId];
  const accent = ACCENTS[project.accent];
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const isPortrait = height > width;

  const progress = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateRight: 'clamp',
  });

  const introDuration = 95;
  const slideDuration = 125; // 3 slides * 125 = 375 frames (4.16s each)
  const outroStart = introDuration + project.slides.length * slideDuration; // 470
  const outroDuration = durationInFrames - outroStart; // 130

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

      {/* Ambient moving radial glow */}
      <div
        style={{
          position: 'absolute',
          width: isPortrait ? 840 : 960,
          height: isPortrait ? 840 : 960,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accent.glow} 0%, transparent 65%)`,
          top: -260 + Math.sin(frame / 45) * 40,
          right: -180 + Math.cos(frame / 55) * 50,
          filter: 'blur(42px)',
        }}
      />

      {/* Top brand bar */}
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
        <div style={{ fontSize: isPortrait ? 20 : 18, fontWeight: 800, letterSpacing: '-0.04em' }}>
          JEYSSON<span style={{ color: '#c6ff45' }}>.DEV</span>
        </div>
        <div
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: '#d4d4d8',
            padding: '7px 14px',
            borderRadius: 999,
            border: `1px solid ${COLORS.border}`,
            background: 'rgba(17,22,18,0.85)',
            fontFamily: FONT_MONO,
          }}
        >
          {project.repoShort}
        </div>
      </div>

      {/* Progress Bar */}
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

      {/* Scene 1: Problem -> Solution Hook */}
      <Sequence from={0} durationInFrames={introDuration}>
        <IntroScene project={project} accent={accent} isPortrait={isPortrait} />
      </Sequence>

      {/* Scenes 2-4: Real App Screens with 3D rotations, slides & solution captions */}
      {project.slides.map((slide, idx) => (
        <Sequence
          key={slide.stepLabel}
          from={introDuration + idx * slideDuration}
          durationInFrames={slideDuration}
        >
          <RealScreenScene
            slide={slide}
            project={project}
            accent={accent}
            isPortrait={isPortrait}
            durationInFrames={slideDuration}
          />
        </Sequence>
      ))}

      {/* Final Scene: Stack + Live URL + Hire CTA */}
      <Sequence from={outroStart} durationInFrames={outroDuration}>
        <OutroScene project={project} accent={accent} isPortrait={isPortrait} />
      </Sequence>
    </AbsoluteFill>
  );
};

const IntroScene: React.FC<{
  project: RealProjectConfig;
  accent: (typeof ACCENTS)['lime'];
  isPortrait: boolean;
}> = ({ project, accent, isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 14 } });
  const cardsSpring = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 14 } });
  const exit = interpolate(frame, [80, 95], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? '145px 52px' : '105px 72px',
        justifyContent: 'center',
        opacity: exit,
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
          margin: '22px 0 0',
          fontSize: isPortrait ? 72 : 66,
          fontWeight: 800,
          lineHeight: 0.98,
          letterSpacing: '-0.05em',
          transform: `translateY(${interpolate(titleSpring, [0, 1], [34, 0])}px)`,
          opacity: titleSpring,
        }}
      >
        {project.title}
      </h1>

      <p
        style={{
          margin: '20px 0 0',
          fontSize: isPortrait ? 27 : 24,
          lineHeight: 1.4,
          color: '#d4d4d8',
          maxWidth: 900,
          opacity: titleSpring,
        }}
      >
        {project.subtitle}
      </p>

      <div
        style={{
          marginTop: 34,
          display: 'grid',
          gridTemplateColumns: isPortrait ? '1fr' : '1fr 1fr',
          gap: 18,
          transform: `translateY(${interpolate(cardsSpring, [0, 1], [28, 0])}px)`,
          opacity: cardsSpring,
        }}
      >
        <div style={{ padding: 22, borderRadius: 18, background: 'rgba(255,255,255,0.04)', border: `1px solid ${COLORS.border}` }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: COLORS.dim, letterSpacing: '0.14em' }}>EL RETO</div>
          <div style={{ fontSize: isPortrait ? 21 : 18, color: '#e4e4e7', marginTop: 8, lineHeight: 1.42 }}>{project.problem}</div>
        </div>
        <div style={{ padding: 22, borderRadius: 18, background: accent.soft, border: `1px solid ${accent.border}` }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: accent.main, letterSpacing: '0.14em' }}>LA SOLUCIÓN REAL</div>
          <div style={{ fontSize: isPortrait ? 21 : 18, color: '#fff', marginTop: 8, lineHeight: 1.42, fontWeight: 600 }}>{project.solution}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const RealScreenScene: React.FC<{
  slide: RealScreenSlide;
  project: RealProjectConfig;
  accent: (typeof ACCENTS)['lime'];
  isPortrait: boolean;
  durationInFrames: number;
}> = ({ slide, project, accent, isPortrait, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textSpring = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 14 } });
  const exitOpacity = interpolate(frame, [durationInFrames - 14, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? '110px 40px 54px' : '74px 48px 34px',
        display: 'flex',
        flexDirection: 'column',
        gap: isPortrait ? 24 : 16,
        opacity: exitOpacity,
      }}
    >
      {/* Narrative Headline Presenting the Real Screen as a Solution */}
      <div
        style={{
          display: 'flex',
          flexDirection: isPortrait ? 'column' : 'row',
          justifyContent: 'space-between',
          alignItems: isPortrait ? 'flex-start' : 'flex-end',
          gap: 12,
          transform: `translateY(${interpolate(textSpring, [0, 1], [18, 0])}px)`,
          opacity: textSpring,
        }}
      >
        <div>
          <div style={{ fontSize: 13, fontWeight: 800, color: accent.main, letterSpacing: '0.15em' }}>
            {slide.stepLabel}
          </div>
          <div style={{ fontSize: isPortrait ? 38 : 28, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.1, marginTop: 4 }}>
            {slide.headline}
          </div>
        </div>
        {!isPortrait && (
          <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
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
        )}
      </div>

      {/* Real App Inside 3D Animated Browser Frame */}
      <div style={{ flex: 1, minHeight: 0 }}>
        <Browser3DFrame
          image={slide.image}
          url={slide.windowUrl}
          accent={project.accent}
          motion={slide.motion}
          focusX={slide.focusX}
          focusY={slide.focusY}
          durationInFrames={durationInFrames}
          compact={isPortrait}
        />
      </div>

      {/* Solution Caption Bar */}
      <div
        style={{
          padding: isPortrait ? '18px 22px' : '12px 18px',
          borderRadius: 16,
          background: 'rgba(17, 22, 18, 0.92)',
          border: `1px solid ${COLORS.border}`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 16,
          transform: `translateY(${interpolate(textSpring, [0, 1], [14, 0])}px)`,
          opacity: textSpring,
        }}
      >
        <span style={{ fontSize: isPortrait ? 20 : 15, color: '#e4e4e7', lineHeight: 1.35, fontWeight: 500 }}>
          {slide.caption}
        </span>
        <span
          style={{
            flexShrink: 0,
            fontSize: 11,
            fontWeight: 800,
            padding: '5px 11px',
            borderRadius: 99,
            background: '#c6ff45',
            color: '#09100a',
            letterSpacing: '0.08em',
          }}
        >
          PROYECTO REAL
        </span>
      </div>
    </AbsoluteFill>
  );
};

const OutroScene: React.FC<{
  project: RealProjectConfig;
  accent: (typeof ACCENTS)['lime'];
  isPortrait: boolean;
}> = ({ project, accent, isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? '140px 52px' : '100px 72px',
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
        <h2 style={{ margin: 0, fontSize: isPortrait ? 62 : 56, fontWeight: 800, letterSpacing: '-0.05em' }}>
          Jeysson Sánchez
        </h2>
        <p style={{ margin: 0, fontSize: isPortrait ? 25 : 22, color: '#d4d4d8', maxWidth: 780 }}>
          Frontend Angular & TypeScript · Full-Stack React, Node.js, Python & Flutter
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 4 }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                padding: '8px 16px',
                borderRadius: 99,
                border: `1px solid ${COLORS.border}`,
                background: 'rgba(255,255,255,0.05)',
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', marginTop: 10, fontFamily: FONT_MONO, fontSize: isPortrait ? 18 : 16 }}>
          <span style={{ padding: '12px 22px', borderRadius: 12, background: accent.soft, border: `1px solid ${accent.border}`, color: '#fff', fontWeight: 700 }}>
            {project.liveUrl}
          </span>
          <span style={{ padding: '12px 22px', borderRadius: 12, background: 'rgba(198,255,69,0.14)', border: '1px solid rgba(198,255,69,0.4)', color: '#c6ff45', fontWeight: 700 }}>
            jeysson-portfolio.vercel.app
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
