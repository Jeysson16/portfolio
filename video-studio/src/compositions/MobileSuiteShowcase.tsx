import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MOBILE_APPS, type MobileAppItem } from '../data';
import { ACCENTS, COLORS, FONT_MONO, FONT_SANS } from '../theme';
import { Phone3DFrame } from '../components/DeviceFrames';

export const MobileSuiteShowcase: React.FC = () => {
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
          width: 820,
          height: 820,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(198,255,69,0.22) 0%, transparent 65%)',
          top: -220,
          right: -180,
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
            padding: '6px 14px',
            borderRadius: 99,
            background: 'rgba(198,255,69,0.12)',
            border: '1px solid rgba(198,255,69,0.32)',
          }}
        >
          FLUTTER · CLEAN ARCHITECTURE
        </div>
      </div>

      <div style={{ position: 'absolute', top: 0, left: 0, height: 4, width: `${progress}%`, background: '#c6ff45', zIndex: 30 }} />

      {/* Intro: 0 - 80 */}
      <Sequence from={0} durationInFrames={80}>
        <MobileIntro isPortrait={isPortrait} />
      </Sequence>

      {/* 3 Individual Real Flutter App Spotlights: 120 frames each */}
      {MOBILE_APPS.map((app, idx) => (
        <Sequence key={app.id} from={80 + idx * 120} durationInFrames={120}>
          <MobileSpotlight app={app} index={idx + 1} isPortrait={isPortrait} />
        </Sequence>
      ))}

      {/* Trio Finale + CTA: 440 - 600 */}
      <Sequence from={440} durationInFrames={160}>
        <MobileTrioFinale isPortrait={isPortrait} />
      </Sequence>
    </AbsoluteFill>
  );
};

const MobileIntro: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });
  const exit = interpolate(frame, [66, 80], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ padding: isPortrait ? '140px 52px' : '105px 72px', justifyContent: 'center', opacity: exit }}>
      <div style={{ fontSize: 14, fontWeight: 800, color: '#c6ff45', letterSpacing: '0.16em' }}>
        SUITE MOBILE REAL · FLUTTER + DART + BLOC
      </div>
      <h1
        style={{
          margin: '18px 0 0',
          fontSize: isPortrait ? 76 : 70,
          fontWeight: 800,
          lineHeight: 0.96,
          letterSpacing: '-0.055em',
          transform: `translateY(${interpolate(s, [0, 1], [32, 0])}px)`,
          opacity: s,
        }}
      >
        3 apps móviles <span style={{ color: '#c6ff45' }}>reales</span> diseñadas para uso diario.
      </h1>
      <p style={{ margin: '22px 0 0', fontSize: isPortrait ? 27 : 24, color: '#d4d4d8', maxWidth: 820, lineHeight: 1.4 }}>
        Pedidos de restaurante, productividad offline-first y rutinas híbridas construidas con arquitectura limpia.
      </p>
    </AbsoluteFill>
  );
};

const MobileSpotlight: React.FC<{ app: MobileAppItem; index: number; isPortrait: boolean }> = ({
  app,
  index,
  isPortrait,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = ACCENTS[app.accent];

  const s = spring({ frame, fps, config: { damping: 14 } });
  const exit = interpolate(frame, [104, 120], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const spinY = interpolate(s, [0, 1], [index % 2 === 0 ? 34 : -34, index % 2 === 0 ? -8 : 8]) + Math.sin(frame / 18) * 3;
  const floatY = Math.sin(frame / 16) * 8;

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? '120px 48px 60px' : '86px 72px 46px',
        display: 'flex',
        flexDirection: isPortrait ? 'column' : 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: isPortrait ? 30 : 54,
        opacity: exit,
      }}
    >
      <div style={{ flex: 1, transform: `translateX(${interpolate(s, [0, 1], [-30, 0])}px)`, opacity: s }}>
        <div
          style={{
            display: 'inline-flex',
            padding: '7px 14px',
            borderRadius: 99,
            background: accent.soft,
            border: `1px solid ${accent.border}`,
            color: accent.main,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: '0.14em',
          }}
        >
          0{index} / 03 · {app.eyebrow}
        </div>
        <h2 style={{ margin: '18px 0 0', fontSize: isPortrait ? 56 : 52, fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 1.02 }}>
          {app.name}
        </h2>
        <p style={{ margin: '16px 0 0', fontSize: isPortrait ? 26 : 23, color: '#fff', fontWeight: 600, lineHeight: 1.35 }}>
          {app.headline}
        </p>
        <p style={{ margin: '12px 0 0', fontSize: isPortrait ? 21 : 18, color: '#a1a1aa', lineHeight: 1.45 }}>
          {app.detail}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
          {app.stack.map((t) => (
            <span
              key={t}
              style={{
                padding: '7px 14px',
                borderRadius: 99,
                border: `1px solid ${COLORS.border}`,
                background: 'rgba(255,255,255,0.05)',
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              {t}
            </span>
          ))}
        </div>
        <div style={{ marginTop: 18, fontFamily: FONT_MONO, fontSize: 14, color: accent.main }}>
          {app.repoShort}
        </div>
      </div>

      <div style={{ perspective: 1300, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Phone3DFrame
          image={app.image}
          accent={app.accent}
          width={isPortrait ? 330 : 268}
          height={isPortrait ? 660 : 535}
          rotateY={spinY}
          rotateX={4}
          translateY={floatY}
          scale={interpolate(s, [0, 1], [0.85, 1])}
          opacity={s}
        />
      </div>
    </AbsoluteFill>
  );
};

const MobileTrioFinale: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? '115px 36px 60px' : '74px 54px 36px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        textAlign: 'center',
      }}
    >
      <div style={{ opacity: s }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: '#c6ff45', letterSpacing: '0.15em' }}>
          JEYSSON SÁNCHEZ · FRONTEND & MOBILE DEVELOPER
        </div>
        <h2 style={{ margin: '8px 0 0', fontSize: isPortrait ? 46 : 40, fontWeight: 800, letterSpacing: '-0.045em' }}>
          Diseño limpio. Código mantenible.
        </h2>
      </div>

      <div
        style={{
          perspective: 1400,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: isPortrait ? 16 : 36,
        }}
      >
        {MOBILE_APPS.map((app, i) => {
          const offset = i - 1; // -1, 0, 1
          const itemSpring = spring({ frame: Math.max(0, frame - i * 6), fps, config: { damping: 14 } });
          return (
            <Phone3DFrame
              key={app.id}
              image={app.image}
              accent={app.accent}
              width={isPortrait ? (i === 1 ? 260 : 215) : i === 1 ? 215 : 185}
              height={isPortrait ? (i === 1 ? 520 : 430) : i === 1 ? 430 : 370}
              rotateY={offset * -18}
              rotateZ={offset * 3}
              translateY={Math.abs(offset) * 18 + Math.sin((frame + i * 20) / 16) * 6}
              scale={interpolate(itemSpring, [0, 1], [0.8, 1])}
              opacity={itemSpring}
            />
          );
        })}
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', fontFamily: FONT_MONO, fontSize: 16, opacity: s }}>
        <span style={{ padding: '10px 20px', borderRadius: 12, background: '#c6ff45', color: '#09100a', fontWeight: 800 }}>
          jeysson-portfolio.vercel.app
        </span>
        <span style={{ padding: '10px 20px', borderRadius: 12, border: `1px solid ${COLORS.border}`, background: 'rgba(255,255,255,0.05)', color: '#fff', fontWeight: 700 }}>
          github.com/Jeysson16
        </span>
      </div>
    </AbsoluteFill>
  );
};
