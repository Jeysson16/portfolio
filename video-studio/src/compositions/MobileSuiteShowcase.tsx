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
import { FONT_CLEAN, FONT_MONO } from '../productThemes';
import { StudioPhone } from '../components/StudioMockups';

const APP_THEMES: Record<string, { bgFrom: string; bgTo: string; accent: string }> = {
  restoflow: { bgFrom: '#fff7ed', bgTo: '#ffedd5', accent: '#ea580c' },
  jeytracker: { bgFrom: '#f4f7f2', bgTo: '#e2efd9', accent: '#3f6212' },
  trackerfit: { bgFrom: '#fdf2f8', bgTo: '#fce7f3', accent: '#db2777' },
};

export const MobileSuiteShowcase: React.FC = () => {
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(145deg, #f8fafc 0%, #e2e8f0 100%)',
        fontFamily: FONT_CLEAN,
        color: '#0f172a',
        overflow: 'hidden',
      }}
    >
      <Sequence from={0} durationInFrames={75}>
        <MobileIntro isPortrait={isPortrait} />
      </Sequence>

      {MOBILE_APPS.map((app, idx) => (
        <Sequence key={app.id} from={75 + idx * 125} durationInFrames={125}>
          <MobileSpotlight app={app} index={idx + 1} isPortrait={isPortrait} />
        </Sequence>
      ))}

      <Sequence from={450} durationInFrames={150}>
        <MobileTrioFinale isPortrait={isPortrait} />
      </Sequence>
    </AbsoluteFill>
  );
};

const MobileIntro: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });
  const exit = interpolate(frame, [60, 75], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ padding: isPortrait ? '0 64px' : '0 110px', justifyContent: 'center', alignItems: 'center', textAlign: 'center', opacity: exit }}>
      <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: '0.22em', color: '#475569' }}>
        FLUTTER · CLEAN ARCHITECTURE
      </div>
      <h1
        style={{
          margin: '18px 0 0',
          fontSize: isPortrait ? 76 : 70,
          fontWeight: 800,
          lineHeight: 1.0,
          letterSpacing: '-0.05em',
          transform: `translateY(${interpolate(s, [0, 1], [28, 0])}px)`,
          opacity: s,
        }}
      >
        Apps móviles diseñadas para el uso real.
      </h1>
      <p style={{ margin: '22px 0 0', fontSize: isPortrait ? 27 : 23, color: '#475569', maxWidth: 760 }}>
        Pedidos de restaurante, productividad offline-first y rutinas híbridas construidas en Flutter.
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
  const exit = interpolate(frame, [110, 125], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const spinY = interpolate(s, [0, 1], [index % 2 === 0 ? 32 : -32, index % 2 === 0 ? -9 : 9]) + Math.sin(frame / 18) * 3;
  const floatY = Math.sin(frame / 16) * 8;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(145deg, ${theme.bgFrom} 0%, ${theme.bgTo} 100%)`,
        padding: isPortrait ? '110px 56px 64px' : '64px 88px',
        display: 'flex',
        flexDirection: isPortrait ? 'column' : 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: isPortrait ? 34 : 56,
        opacity: exit,
      }}
    >
      <div style={{ flex: 1, opacity: s, transform: `translateX(${interpolate(s, [0, 1], [-28, 0])}px)` }}>
        <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.18em', color: theme.accent }}>
          0{index} · {app.eyebrow}
        </div>
        <h2 style={{ margin: '14px 0 0', fontSize: isPortrait ? 58 : 54, fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 1.02 }}>
          {app.name}
        </h2>
        <p style={{ margin: '16px 0 0', fontSize: isPortrait ? 27 : 23, color: '#0f172a', fontWeight: 600, lineHeight: 1.35 }}>
          {app.headline}
        </p>
        <p style={{ margin: '12px 0 0', fontSize: isPortrait ? 21 : 18, color: '#475569', lineHeight: 1.45 }}>
          {app.detail}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
          {app.stack.map((t) => (
            <span
              key={t}
              style={{
                padding: '7px 15px',
                borderRadius: 99,
                background: 'rgba(15,23,42,0.07)',
                fontSize: 14,
                fontWeight: 700,
                color: '#0f172a',
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div style={{ perspective: 1350, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <StudioPhone
          image={app.image}
          width={isPortrait ? 330 : 275}
          height={isPortrait ? 660 : 550}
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
        background: 'linear-gradient(145deg, #ffffff 0%, #e2e8f0 100%)',
        padding: isPortrait ? '110px 36px 70px' : '56px 54px 42px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        textAlign: 'center',
      }}
    >
      <div style={{ opacity: s }}>
        <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.2em', color: '#475569' }}>
          MOBILE PRODUCT SUITE
        </div>
        <h2 style={{ margin: '8px 0 0', fontSize: isPortrait ? 48 : 42, fontWeight: 800, letterSpacing: '-0.045em' }}>
          Diseño limpio. Código mantenible.
        </h2>
      </div>

      <div style={{ perspective: 1400, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: isPortrait ? 16 : 38 }}>
        {MOBILE_APPS.map((app, i) => {
          const offset = i - 1;
          const itemSpring = spring({ frame: Math.max(0, frame - i * 6), fps, config: { damping: 14 } });
          return (
            <StudioPhone
              key={app.id}
              image={app.image}
              width={isPortrait ? (i === 1 ? 265 : 215) : i === 1 ? 225 : 190}
              height={isPortrait ? (i === 1 ? 530 : 430) : i === 1 ? 450 : 380}
              rotateY={offset * -18}
              rotateZ={offset * 3}
              translateY={Math.abs(offset) * 16 + Math.sin((frame + i * 20) / 16) * 6}
              scale={interpolate(itemSpring, [0, 1], [0.82, 1])}
              opacity={itemSpring}
            />
          );
        })}
      </div>

      <div style={{ fontSize: 16, color: '#475569', fontWeight: 600, opacity: s }}>
        Desarrollado por <strong style={{ color: '#0f172a' }}>Jeysson Sánchez</strong> ·{' '}
        <span style={{ fontFamily: FONT_MONO, color: '#0f172a' }}>github.com/Jeysson16</span>
      </div>
    </AbsoluteFill>
  );
};
