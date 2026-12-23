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
import { FONT_CLEAN, FONT_MONO, type ProductPalette } from '../productThemes';
import { LowerThirdCard, StudioBackdrop, TopStudioHud } from '../components/StudioMotionDecor';

const VIVEGOOD_PALETTE: ProductPalette = {
  bgFrom: '#08130d',
  bgTo: '#0c1c28',
  orbA: 'rgba(34, 197, 94, 0.24)',
  orbB: 'rgba(37, 99, 235, 0.22)',
  text: '#f8fafc',
  muted: '#94a3b8',
  accent: '#22c55e',
  accentSoft: 'rgba(34, 197, 94, 0.14)',
  accentText: '#052e16',
  frameBg: '#0b1210',
  frameBorder: 'rgba(34, 197, 94, 0.30)',
  pillBg: 'rgba(15, 23, 42, 0.92)',
  pillText: '#ffffff',
  isLight: false,
};

const CUES = [
  { fromFrame: 70, toFrame: 215, step: 'Dashboard de Hábitos', label: 'Seguimiento diario por categorías (Salud, Alimentación, Mente y Actividad)' },
  { fromFrame: 215, toFrame: 365, step: 'Calendario Dinámico', label: 'Horario diario con recordatorios, eventos y rachas sincronizadas' },
  { fromFrame: 365, toFrame: 515, step: 'Asistente IA · Voz & Chat', label: 'Recomendaciones personalizadas con Gemini AI y Clean Architecture + BLoC' },
];

export const ViveGoodAppShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const isPortrait = height > width;

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_CLEAN,
        overflow: 'hidden',
        background: `linear-gradient(145deg, ${VIVEGOOD_PALETTE.bgFrom} 0%, ${VIVEGOOD_PALETTE.bgTo} 100%)`,
        color: VIVEGOOD_PALETTE.text,
      }}
    >
      <StudioBackdrop palette={VIVEGOOD_PALETTE} isPortrait={isPortrait} />

      <Sequence from={0} durationInFrames={66}>
        <IntroAct isPortrait={isPortrait} />
      </Sequence>

      <Sequence from={66} durationInFrames={454}>
        <LiveAppAct isPortrait={isPortrait} globalOffset={66} durationInFrames={454} />
      </Sequence>

      <Sequence from={520} durationInFrames={140}>
        <FinaleAct isPortrait={isPortrait} />
      </Sequence>

      {frame >= 60 && frame < 520 && (
        <TopStudioHud
          brand="VIVEGOOD · APP FLUTTER"
          stack={['Flutter', 'BLoC', 'Supabase', 'Gemini AI']}
          palette={VIVEGOOD_PALETTE}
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
  const s2 = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const exit = interpolate(frame, [54, 66], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? '0 72px' : '0 130px',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        opacity: exit,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '9px 20px',
          borderRadius: 99,
          background: VIVEGOOD_PALETTE.accentSoft,
          border: `1px solid ${VIVEGOOD_PALETTE.frameBorder}`,
          fontSize: 14,
          fontWeight: 800,
          letterSpacing: '0.18em',
          color: VIVEGOOD_PALETTE.accent,
          opacity: s,
        }}
      >
        FLUTTER · CLEAN ARCHITECTURE · SUPABASE + IA
      </div>
      <h1
        style={{
          margin: '20px 0 0',
          fontSize: isPortrait ? 80 : 74,
          fontWeight: 800,
          lineHeight: 1.0,
          letterSpacing: '-0.05em',
          transform: `translateY(${interpolate(s, [0, 1], [28, 0])}px)`,
          opacity: s,
        }}
      >
        ViveGood · App Móvil<span style={{ color: VIVEGOOD_PALETTE.accent }}>.</span>
      </h1>
      <p
        style={{
          margin: '20px 0 0',
          fontSize: isPortrait ? 27 : 23,
          color: VIVEGOOD_PALETTE.muted,
          maxWidth: 780,
          lineHeight: 1.4,
          opacity: s2,
          transform: `translateY(${interpolate(s2, [0, 1], [18, 0])}px)`,
        }}
      >
        Aplicación real en Flutter para construir hábitos saludables con calendario diario, seguimiento offline-first y asistente inteligente por voz.
      </p>
    </AbsoluteFill>
  );
};

const LiveAppAct: React.FC<{ isPortrait: boolean; globalOffset: number; durationInFrames: number }> = ({
  isPortrait,
  globalOffset,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = frame + globalOffset;
  const s = spring({ frame, fps, config: { damping: 14 } });
  const exit = interpolate(frame, [durationInFrames - 18, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const floatY = Math.sin(frame / 20) * 7;
  const rotY = interpolate(s, [0, 1], [-18, -5]) + Math.sin(frame / 28) * 3;
  const activeCueIndex = CUES.findIndex((c) => globalFrame >= c.fromFrame && globalFrame < c.toFrame);
  const activeCue = activeCueIndex >= 0 ? CUES[activeCueIndex] : undefined;

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? '120px 56px 130px' : '92px 92px 96px',
        display: 'flex',
        flexDirection: isPortrait ? 'column' : 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: isPortrait ? 32 : 64,
        opacity: exit,
      }}
    >
      <div style={{ flex: 1, opacity: s, transform: `translateX(${interpolate(s, [0, 1], [-24, 0])}px)` }}>
        <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.18em', color: VIVEGOOD_PALETTE.accent }}>
          APP REAL EN EJECUCIÓN
        </div>
        <h2 style={{ margin: '12px 0 0', fontSize: isPortrait ? 54 : 52, fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 1.04 }}>
          Hábitos, calendario y asistente IA en tu bolsillo.
        </h2>
        <p style={{ margin: '16px 0 0', fontSize: isPortrait ? 22 : 19, color: VIVEGOOD_PALETTE.muted, lineHeight: 1.5, maxWidth: 520 }}>
          Construida con BLoC, Hive + SQLite offline-first, Supabase Realtime y Google Generative AI para guiar tu bienestar día a día.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
          {['BLoC Pattern', 'Hive Offline', 'Supabase', 'Gemini AI', 'Voice UI'].map((tag) => (
            <span
              key={tag}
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
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div style={{ perspective: 1400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            width: isPortrait ? 320 : 262,
            height: isPortrait ? 650 : 535,
            borderRadius: 38,
            padding: 9,
            background: 'linear-gradient(155deg, #27332e 0%, #0d1311 65%, #1d2924 100%)',
            border: `1.5px solid ${VIVEGOOD_PALETTE.frameBorder}`,
            boxShadow: '0 36px 80px rgba(0,0,0,0.65), 0 0 40px rgba(34,197,94,0.18)',
            transform: `translateY(${floatY}px) rotateY(${rotY}deg) rotateX(3deg) scale(${interpolate(s, [0, 1], [0.88, 1])})`,
            transformStyle: 'preserve-3d',
            position: 'relative',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 30,
              overflow: 'hidden',
              background: '#ffffff',
            }}
          >
            <Loop durationInFrames={270}>
              <OffthreadVideo
                src={staticFile('recordings/vivegood-real-live.mp4')}
                muted
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </Loop>
          </div>
        </div>
      </div>

      {activeCue && (
        <LowerThirdCard
          step={activeCue.step}
          label={activeCue.label}
          cueIndex={activeCueIndex}
          totalCues={CUES.length}
          cueProgress={(globalFrame - activeCue.fromFrame) / Math.max(1, activeCue.toFrame - activeCue.fromFrame)}
          cueLocalFrame={globalFrame - activeCue.fromFrame}
          palette={VIVEGOOD_PALETTE}
          isPortrait={isPortrait}
          key={activeCue.step}
        />
      )}
    </AbsoluteFill>
  );
};

const FinaleAct: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });

  const screens = [
    { src: 'captures/vivegood-real-5-onboarding.png', title: 'Onboarding' },
    { src: 'captures/vivegood-real-1-dashboard.png', title: 'Dashboard' },
    { src: 'captures/vivegood-real-3-calendar.png', title: 'Calendario' },
    { src: 'captures/vivegood-real-4-assistant.png', title: 'Asistente IA' },
  ];

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? '100px 36px 70px' : '50px 60px 44px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        textAlign: 'center',
      }}
    >
      <div style={{ opacity: s }}>
        <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.2em', color: VIVEGOOD_PALETTE.accent }}>
          VIVEGOOD · FLUTTER MOBILE APP
        </div>
        <h2 style={{ margin: '8px 0 0', fontSize: isPortrait ? 48 : 42, fontWeight: 800, letterSpacing: '-0.045em' }}>
          Bienestar diario con arquitectura limpia e IA.
        </h2>
      </div>

      <div style={{ perspective: 1500, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: isPortrait ? 14 : 26 }}>
        {screens.map((scr, idx) => {
          const offset = idx - 1.5;
          const sp = spring({ frame: Math.max(0, frame - idx * 5), fps, config: { damping: 14 } });
          return (
            <div
              key={scr.src}
              style={{
                width: isPortrait ? 185 : 196,
                height: isPortrait ? 380 : 400,
                borderRadius: 28,
                padding: 7,
                background: 'linear-gradient(155deg, #27332e, #0d1311)',
                border: `1.5px solid ${VIVEGOOD_PALETTE.frameBorder}`,
                boxShadow: '0 26px 55px rgba(0,0,0,0.55)',
                transform: `translateY(${Math.abs(offset) * 14 + Math.sin((frame + idx * 14) / 16) * 5}px) rotateY(${offset * -10}deg) scale(${interpolate(sp, [0, 1], [0.84, 1])})`,
                opacity: sp,
              }}
            >
              <div style={{ width: '100%', height: '100%', borderRadius: 22, overflow: 'hidden', background: '#fff' }}>
                <Img src={staticFile(scr.src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ fontSize: 16, color: VIVEGOOD_PALETTE.muted, fontWeight: 600, opacity: s }}>
        Desarrollado por <strong style={{ color: '#fff' }}>Jeysson Sánchez</strong> ·{' '}
        <span style={{ fontFamily: FONT_MONO, color: VIVEGOOD_PALETTE.accent }}>github.com/Jeysson16/vive-good</span>
      </div>
    </AbsoluteFill>
  );
};
