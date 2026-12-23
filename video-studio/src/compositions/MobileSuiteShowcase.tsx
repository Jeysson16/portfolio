import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  Loop,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MOBILE_APPS, type MobileAppItem } from '../data';
import { FONT_CLEAN, FONT_MONO } from '../productThemes';

const APP_THEMES: Record<string, { bgFrom: string; bgTo: string; accent: string; glow: string }> = {
  restoflow: { bgFrom: '#160c08', bgTo: '#24120c', accent: '#fb923c', glow: 'rgba(251,146,60,0.22)' },
  jeytracker: { bgFrom: '#0b120c', bgTo: '#142115', accent: '#c6ff45', glow: 'rgba(198,255,69,0.20)' },
  trackerfit: { bgFrom: '#0a1414', bgTo: '#131829', accent: '#34d399', glow: 'rgba(52,211,153,0.22)' },
};

export const MobileSuiteShowcase: React.FC = () => {
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(145deg, #090d0a 0%, #111814 100%)',
        fontFamily: FONT_CLEAN,
        color: '#f8fafc',
        overflow: 'hidden',
      }}
    >
      <Sequence from={0} durationInFrames={65}>
        <MobileIntro isPortrait={isPortrait} />
      </Sequence>

      {MOBILE_APPS.map((app, idx) => (
        <Sequence key={app.id} from={65 + idx * 140} durationInFrames={140}>
          <MobileSpotlight app={app} index={idx + 1} isPortrait={isPortrait} />
        </Sequence>
      ))}

      <Sequence from={485} durationInFrames={145}>
        <MobileTrioFinale isPortrait={isPortrait} />
      </Sequence>
    </AbsoluteFill>
  );
};

const MobileIntro: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });
  const exit = interpolate(frame, [52, 65], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? '0 64px' : '0 110px',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        opacity: exit,
      }}
    >
      <div
        style={{
          padding: '8px 18px',
          borderRadius: 99,
          border: '1px solid rgba(198,255,69,0.32)',
          background: 'rgba(198,255,69,0.08)',
          fontSize: 14,
          fontWeight: 800,
          letterSpacing: '0.2em',
          color: '#c6ff45',
        }}
      >
        FLUTTER · CLEAN ARCHITECTURE · APPS REALES
      </div>
      <h1
        style={{
          margin: '20px 0 0',
          fontSize: isPortrait ? 76 : 70,
          fontWeight: 800,
          lineHeight: 1.0,
          letterSpacing: '-0.05em',
          transform: `translateY(${interpolate(s, [0, 1], [26, 0])}px)`,
          opacity: s,
        }}
      >
        Suite Mobile en Producción<span style={{ color: '#c6ff45' }}>.</span>
      </h1>
      <p style={{ margin: '20px 0 0', fontSize: isPortrait ? 26 : 22, color: '#94a3b8', maxWidth: 780 }}>
        D&apos; Gilberth (pedidos con carga animada y Sliver), JeyTracker offline-first y TrackerFit Multi-Deporte + NutriApp IA.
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
  const theme = APP_THEMES[app.id] || APP_THEMES.restoflow;

  const s = spring({ frame, fps, config: { damping: 14 } });
  const exit = interpolate(frame, [124, 140], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const spinY = interpolate(s, [0, 1], [index % 2 === 0 ? 22 : -22, index % 2 === 0 ? -7 : 7]) + Math.sin(frame / 18) * 2.5;
  const floatY = Math.sin(frame / 16) * 7;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 65% 65% at 75% 35%, ${theme.glow}, transparent 68%), linear-gradient(145deg, ${theme.bgFrom} 0%, ${theme.bgTo} 100%)`,
        padding: isPortrait ? '110px 56px 64px' : '64px 88px',
        display: 'flex',
        flexDirection: isPortrait ? 'column' : 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: isPortrait ? 34 : 56,
        opacity: exit,
      }}
    >
      <div style={{ flex: 1, opacity: s, transform: `translateX(${interpolate(s, [0, 1], [-24, 0])}px)` }}>
        <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.18em', color: theme.accent }}>
          0{index} · {app.eyebrow}
        </div>
        <h2 style={{ margin: '12px 0 0', fontSize: isPortrait ? 58 : 52, fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 1.03 }}>
          {app.name}
        </h2>
        <p style={{ margin: '16px 0 0', fontSize: isPortrait ? 26 : 22, color: '#f1f5f9', fontWeight: 600, lineHeight: 1.35 }}>
          {app.headline}
        </p>
        <p style={{ margin: '12px 0 0', fontSize: isPortrait ? 20 : 17, color: '#94a3b8', lineHeight: 1.5 }}>
          {app.detail}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
          {app.stack.map((t) => (
            <span
              key={t}
              style={{
                padding: '7px 14px',
                borderRadius: 99,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                fontSize: 13,
                fontWeight: 700,
                color: '#e2e8f0',
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div style={{ perspective: 1350, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18 }}>
        <div
          style={{
            width: isPortrait ? 320 : 265,
            height: isPortrait ? 650 : 540,
            borderRadius: 38,
            padding: 9,
            background: 'linear-gradient(155deg, #2b3230 0%, #0d1110 65%, #1d2422 100%)',
            border: `1.5px solid ${theme.accent}55`,
            boxShadow: `0 34px 76px rgba(0,0,0,0.65), 0 0 42px ${theme.glow}`,
            transform: `translateY(${floatY}px) rotateY(${spinY}deg) rotateX(3deg) scale(${interpolate(s, [0, 1], [0.86, 1])})`,
            transformStyle: 'preserve-3d',
          }}
        >
          <div style={{ width: '100%', height: '100%', borderRadius: 30, overflow: 'hidden', background: '#0b0f0c' }}>
            {app.videoFile ? (
              <Loop durationInFrames={280}>
                <OffthreadVideo
                  src={staticFile(app.videoFile)}
                  muted
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Loop>
            ) : (
              <Img src={staticFile(app.image)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            )}
          </div>
        </div>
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
        background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(198,255,69,0.14), transparent 70%), linear-gradient(145deg, #090d0a 0%, #121a14 100%)',
        padding: isPortrait ? '110px 36px 70px' : '50px 54px 40px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        textAlign: 'center',
      }}
    >
      <div style={{ opacity: s }}>
        <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.2em', color: '#c6ff45' }}>
          MOBILE PRODUCT SUITE · 2026
        </div>
        <h2 style={{ margin: '8px 0 0', fontSize: isPortrait ? 48 : 42, fontWeight: 800, letterSpacing: '-0.045em' }}>
          Diseño real. Animaciones fluidas. Código limpio.
        </h2>
      </div>

      <div style={{ perspective: 1400, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: isPortrait ? 16 : 38 }}>
        {MOBILE_APPS.map((app, i) => {
          const offset = i - 1;
          const itemSpring = spring({ frame: Math.max(0, frame - i * 6), fps, config: { damping: 14 } });
          const theme = APP_THEMES[app.id] || APP_THEMES.restoflow;
          return (
            <div
              key={app.id}
              style={{
                width: isPortrait ? (i === 1 ? 255 : 210) : i === 1 ? 220 : 192,
                height: isPortrait ? (i === 1 ? 520 : 425) : i === 1 ? 445 : 390,
                borderRadius: 30,
                padding: 7,
                background: 'linear-gradient(155deg, #2b3230, #0d1110)',
                border: `1.5px solid ${theme.accent}55`,
                boxShadow: `0 26px 55px rgba(0,0,0,0.6), 0 0 30px ${theme.glow}`,
                transform: `translateY(${Math.abs(offset) * 16 + Math.sin((frame + i * 20) / 16) * 6}px) rotateY(${offset * -16}deg) rotateZ(${offset * 2.5}deg) scale(${interpolate(itemSpring, [0, 1], [0.82, 1])})`,
                opacity: itemSpring,
              }}
            >
              <div style={{ width: '100%', height: '100%', borderRadius: 24, overflow: 'hidden', background: '#0b0f0c' }}>
                <Img src={staticFile(app.image)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ fontSize: 16, color: '#94a3b8', fontWeight: 600, opacity: s }}>
        Desarrollado por <strong style={{ color: '#fff' }}>Jeysson Sánchez</strong> ·{' '}
        <span style={{ fontFamily: FONT_MONO, color: '#c6ff45' }}>github.com/Jeysson16</span>
      </div>
    </AbsoluteFill>
  );
};
