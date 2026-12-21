import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONT_CLEAN, FONT_MONO, PRODUCT_COMMERCIALS, type ProductCommercialConfig } from '../productThemes';
import { MOBILE_APPS } from '../data';
import { LaptopDisplay, StudioPhone } from '../components/StudioMockups';

const REEL_IDS: ProductCommercialConfig['id'][] = ['dechy', 'edusync', 'sicom', 'catalogo-jieda'];

export const Showreel: React.FC = () => {
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_CLEAN, overflow: 'hidden' }}>
      {/* Clean Studio Intro: 0 - 80 */}
      <Sequence from={0} durationInFrames={80}>
        <ReelIntro isPortrait={isPortrait} />
      </Sequence>

      {/* 4 Live Video Clips with each product's own clean studio palette: 145 frames each */}
      {REEL_IDS.map((id, i) => (
        <Sequence key={id} from={80 + i * 145} durationInFrames={145}>
          <ReelLiveClip cfg={PRODUCT_COMMERCIALS[id]} index={i + 1} isPortrait={isPortrait} />
        </Sequence>
      ))}

      {/* 5th Spotlight: Flutter Mobile Trio (660 - 785) */}
      <Sequence from={660} durationInFrames={125}>
        <ReelMobileTrio isPortrait={isPortrait} />
      </Sequence>

      {/* Clean Finale CTA (785 - 900) */}
      <Sequence from={785} durationInFrames={115}>
        <ReelFinale isPortrait={isPortrait} />
      </Sequence>
    </AbsoluteFill>
  );
};

const ReelIntro: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });
  const exit = interpolate(frame, [66, 80], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(145deg, #ffffff 0%, #f1f5f9 100%)',
        color: '#0f172a',
        padding: isPortrait ? '0 64px' : '0 110px',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        opacity: exit,
      }}
    >
      <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.24em', color: '#2563eb' }}>
        PRODUCT SHOWREEL 2026
      </div>
      <h1
        style={{
          margin: '18px 0 0',
          fontSize: isPortrait ? 80 : 74,
          fontWeight: 800,
          lineHeight: 0.98,
          letterSpacing: '-0.055em',
          transform: `translateY(${interpolate(s, [0, 1], [28, 0])}px)`,
          opacity: s,
        }}
      >
        Software real, en movimiento.
      </h1>
      <p style={{ margin: '22px 0 0', fontSize: isPortrait ? 27 : 24, color: '#475569', maxWidth: 780 }}>
        Jeysson Sánchez · Frontend Angular & Full-Stack Developer
      </p>
    </AbsoluteFill>
  );
};

const ReelLiveClip: React.FC<{ cfg: ProductCommercialConfig; index: number; isPortrait: boolean }> = ({
  cfg,
  index,
  isPortrait,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { palette } = cfg;

  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const exit = interpolate(frame, [130, 145], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const dir = index % 2 === 0 ? 1 : -1;
  const rotateY = interpolate(enter, [0, 1], [dir * 22, dir * 5]) - dir * interpolate(frame, [20, 145], [0, 8], { extrapolateLeft: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(145deg, ${palette.bgFrom} 0%, ${palette.bgTo} 100%)`,
        color: palette.text,
        padding: isPortrait ? '96px 40px 64px' : '44px 56px 36px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        perspective: 1550,
        opacity: exit,
      }}
    >
      <div style={{ textAlign: 'center', opacity: enter, transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px)` }}>
        <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.2em', color: palette.accent }}>
          0{index} · {cfg.brand}
        </div>
        <div style={{ fontSize: isPortrait ? 42 : 34, fontWeight: 800, letterSpacing: '-0.04em', marginTop: 4 }}>
          {cfg.tagline}
        </div>
      </div>

      <LaptopDisplay
        videoFile={cfg.videoFile}
        startFrom={cfg.id === 'edusync' ? 95 : 15}
        clipFrames={cfg.id === 'sicom' ? 240 : 320}
        width={isPortrait ? 920 : 940}
        height={isPortrait ? 518 : 528}
        rotateY={rotateY}
        rotateX={interpolate(enter, [0, 1], [10, 2])}
        scale={interpolate(enter, [0, 1], [0.9, 1])}
        opacity={enter}
        sheenProgress={interpolate(frame, [5, 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
      />

      <div style={{ fontSize: isPortrait ? 20 : 15, color: palette.muted, fontWeight: 600 }}>
        {cfg.stack.join(' · ')}
      </div>
    </AbsoluteFill>
  );
};

const ReelMobileTrio: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = interpolate(frame, [110, 125], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(145deg, #ffffff 0%, #e2e8f0 100%)',
        color: '#0f172a',
        padding: isPortrait ? '100px 36px 64px' : '48px 52px 36px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        textAlign: 'center',
        opacity: exit,
      }}
    >
      <div>
        <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.2em', color: '#ea580c' }}>
          05 · FLUTTER MOBILE APPS
        </div>
        <div style={{ fontSize: isPortrait ? 42 : 34, fontWeight: 800, letterSpacing: '-0.04em', marginTop: 4 }}>
          D&apos; Gilberth · JeyTracker · TrackerFit
        </div>
      </div>

      <div style={{ perspective: 1400, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: isPortrait ? 16 : 36 }}>
        {MOBILE_APPS.map((app, i) => {
          const offset = i - 1;
          const s = spring({ frame: Math.max(0, frame - i * 5), fps, config: { damping: 14 } });
          return (
            <StudioPhone
              key={app.id}
              image={app.image}
              width={isPortrait ? (i === 1 ? 265 : 215) : i === 1 ? 225 : 190}
              height={isPortrait ? (i === 1 ? 530 : 430) : i === 1 ? 450 : 380}
              rotateY={offset * -18 + Math.sin(frame / 18) * 4}
              rotateZ={offset * 3}
              translateY={Math.abs(offset) * 16}
              scale={interpolate(s, [0, 1], [0.82, 1])}
              opacity={s}
            />
          );
        })}
      </div>

      <div style={{ fontSize: 16, color: '#475569', fontWeight: 600 }}>
        Flutter · Clean Architecture · BLoC · Firebase · SQLite
      </div>
    </AbsoluteFill>
  );
};

const ReelFinale: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(145deg, #0f172a 0%, #1e293b 100%)',
        color: '#ffffff',
        padding: isPortrait ? '0 64px' : '0 100px',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <div style={{ opacity: s, transform: `scale(${interpolate(s, [0, 1], [0.94, 1])})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
        <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.2em', color: '#38bdf8' }}>
          DISPONIBLE PARA OPORTUNIDADES REMOTAS · PERÚ
        </div>
        <h2 style={{ margin: 0, fontSize: isPortrait ? 64 : 58, fontWeight: 800, letterSpacing: '-0.045em' }}>
          Jeysson Sánchez
        </h2>
        <p style={{ margin: 0, fontSize: isPortrait ? 25 : 22, color: '#cbd5e1', maxWidth: 760 }}>
          Frontend Angular & TypeScript · Full-Stack React, Astro, Node.js, Python & Flutter
        </p>
        <div style={{ marginTop: 10, display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', fontFamily: FONT_MONO, fontSize: 17 }}>
          <span style={{ padding: '12px 24px', borderRadius: 999, background: '#ffffff', color: '#0f172a', fontWeight: 800 }}>
            jeysson-portfolio.vercel.app
          </span>
          <span style={{ padding: '12px 24px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.28)', color: '#ffffff', fontWeight: 700 }}>
            github.com/Jeysson16
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
