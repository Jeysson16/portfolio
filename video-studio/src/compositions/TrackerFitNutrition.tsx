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

const TRACKER_PALETTE: ProductPalette = {
  bgFrom: '#f6f5fa',
  bgTo: '#e7efe9',
  orbA: 'rgba(18, 60, 50, 0.16)',
  orbB: 'rgba(99, 102, 241, 0.18)',
  text: '#111827',
  muted: '#4b5563',
  accent: '#123c32',
  accentSoft: 'rgba(18, 60, 50, 0.10)',
  accentText: '#ffffff',
  frameBg: '#ffffff',
  frameBorder: 'rgba(18, 60, 50, 0.22)',
  pillBg: 'rgba(17, 24, 39, 0.92)',
  pillText: '#ffffff',
  isLight: true,
};

const CUES = [
  { fromFrame: 72, toFrame: 220, step: 'Tracker Multi-Deporte', label: 'Calistenia + Karate Kumite, rutinas activas, mesociclos y vista semanal' },
  { fromFrame: 220, toFrame: 365, step: 'Sesión en Vivo', label: 'Ejercicios programados, series, historial y plan periodizado con IA' },
  { fromFrame: 365, toFrame: 500, step: 'NutriApp · 1,081 INS', label: 'Alimentos peruanos INS (palta, quinua, papaya), agua y macros diarios' },
  { fromFrame: 500, toFrame: 600, step: 'Chat Rápido IA', label: 'Asistente Gemini integrado para macros, recetas y salud digestiva' },
];

export const TrackerFitNutrition: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const isPortrait = height > width;

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_CLEAN,
        overflow: 'hidden',
        background: `linear-gradient(145deg, ${TRACKER_PALETTE.bgFrom} 0%, ${TRACKER_PALETTE.bgTo} 100%)`,
        color: TRACKER_PALETTE.text,
      }}
    >
      <StudioBackdrop palette={TRACKER_PALETTE} isPortrait={isPortrait} />

      <Sequence from={0} durationInFrames={66}>
        <IntroAct isPortrait={isPortrait} />
      </Sequence>

      <Sequence from={66} durationInFrames={524}>
        <LiveAppAct isPortrait={isPortrait} globalOffset={66} durationInFrames={524} />
      </Sequence>

      <Sequence from={590} durationInFrames={130}>
        <FinaleGalleryAct isPortrait={isPortrait} />
      </Sequence>

      {frame >= 60 && frame < 590 && (
        <TopStudioHud
          brand="TRACKERFIT · NUTRIAPP"
          stack={['Flutter', 'Riverpod', 'Firebase', 'Gemini AI']}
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
  const s2 = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const exit = interpolate(frame, [54, 66], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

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
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '8px 20px',
          borderRadius: 999,
          background: TRACKER_PALETTE.accentSoft,
          border: `1px solid ${TRACKER_PALETTE.accent}33`,
          fontSize: isPortrait ? 18 : 14,
          fontWeight: 800,
          letterSpacing: '0.2em',
          color: TRACKER_PALETTE.accent,
          opacity: s,
        }}
      >
        TRACKERFIT · NUTRIAPP (FLUTTER)
      </div>
      <h1
        style={{
          margin: '20px 0 0',
          fontSize: isPortrait ? 72 : 64,
          fontWeight: 900,
          lineHeight: 1.02,
          letterSpacing: '-0.05em',
          transform: `translateY(${interpolate(s, [0, 1], [26, 0])}px)`,
          opacity: s,
        }}
      >
        Entrenamiento multi-deporte y nutrición real en una app.
      </h1>
      <div
        style={{
          marginTop: 22,
          width: interpolate(s2, [0, 1], [0, 140]),
          height: 4,
          borderRadius: 99,
          background: `linear-gradient(90deg, transparent, ${TRACKER_PALETTE.accent}, transparent)`,
        }}
      />
      <p style={{ margin: '18px 0 0', fontSize: isPortrait ? 25 : 21, color: TRACKER_PALETTE.muted, maxWidth: 800, opacity: s2 }}>
        Calistenia + Karate Kumite, 1,081 alimentos peruanos INS, hidratación y Chat rápido con Gemini AI.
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
  const enter = spring({ frame, fps, config: { damping: 15, stiffness: 100 } });
  const exit = interpolate(frame, [durationInFrames - 14, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const globalFrame = frame + globalOffset;
  let activeCueIdx = CUES.findIndex((c) => globalFrame >= c.fromFrame && globalFrame < c.toFrame);
  if (activeCueIdx === -1) activeCueIdx = globalFrame < CUES[0].fromFrame ? 0 : CUES.length - 1;
  const activeCue = CUES[activeCueIdx];
  const cueLocal = Math.max(0, globalFrame - activeCue.fromFrame);
  const cueProgress = cueLocal / Math.max(1, activeCue.toFrame - activeCue.fromFrame);

  // Frameless crisp mobile live recording (NO phone frame or notch!)
  // Side-by-side layout in 16:9 with editorial module highlights; centered tall viewport in 4:5
  const vidW = isPortrait ? 450 : 285;
  const vidH = isPortrait ? 975 : 618;

  return (
    <AbsoluteFill
      style={{
        opacity: exit,
        padding: isPortrait ? '110px 48px 180px' : '64px 72px 24px',
        display: 'flex',
        flexDirection: isPortrait ? 'column' : 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: isPortrait ? 20 : 54,
      }}
    >
      {/* Frameless live Flutter Web recording of real TrackerFit (commit 52b2d18) */}
      <div
        style={{
          width: vidW,
          height: vidH,
          borderRadius: 22,
          overflow: 'hidden',
          border: '1.5px solid rgba(18, 60, 50, 0.22)',
          boxShadow: '0 28px 70px rgba(15, 23, 42, 0.22)',
          transform: `scale(${interpolate(enter, [0, 1], [0.94, 1])})`,
          opacity: enter,
          background: '#f6f5fa',
          flexShrink: 0,
        }}
      >
        <Loop durationInFrames={540}>
          <OffthreadVideo
            src={staticFile('recordings/trackerfit-real-live.mp4')}
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Loop>
      </div>

      {/* In landscape 16:9, show crisp secondary real screens + live highlight panel */}
      {!isPortrait && (
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            maxWidth: 680,
            opacity: enter,
            transform: `translateY(${interpolate(enter, [0, 1], [20, 0])}px)`,
          }}
        >
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.2em', color: TRACKER_PALETTE.accent }}>
              FLUTTER · RIVERPOD · FIREBASE · GEMINI AI
            </div>
            <h2 style={{ margin: '10px 0 0', fontSize: 42, fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.045em' }}>
              Tracker + NutriApp en una sola experiencia.
            </h2>
            <p style={{ margin: '10px 0 0', fontSize: 18, lineHeight: 1.45, color: TRACKER_PALETTE.muted }}>
              Cambia en un toque entre rutinas híbridas (Calistenia y Karate), mesociclos, registro con 1,081 alimentos peruanos INS y chat inteligente.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 16 }}>
            {[
              { img: 'captures/trackerfit-real-1-tracker.png', tag: 'Tracker Multi-Deporte' },
              { img: 'captures/trackerfit-real-4-nutriapp.png', tag: 'NutriApp · Macros & Agua' },
              { img: 'captures/trackerfit-real-5-logger.png', tag: '1,081 Alimentos INS Perú' },
            ].map((card) => (
              <div
                key={card.img}
                style={{
                  flex: 1,
                  borderRadius: 16,
                  overflow: 'hidden',
                  border: '1px solid rgba(18, 60, 50, 0.16)',
                  background: '#ffffff',
                  boxShadow: '0 14px 32px rgba(15, 23, 42, 0.10)',
                }}
              >
                <div style={{ height: 220, overflow: 'hidden' }}>
                  <Img src={staticFile(card.img)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }} />
                </div>
                <div style={{ padding: '8px 10px', fontSize: 12, fontWeight: 800, color: '#111827', textAlign: 'center' }}>
                  {card.tag}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <LowerThirdCard
        step={activeCue.step}
        label={activeCue.label}
        cueIndex={activeCueIdx}
        totalCues={CUES.length}
        cueProgress={cueProgress}
        cueLocalFrame={cueLocal}
        palette={TRACKER_PALETTE}
        isPortrait={isPortrait}
      />
    </AbsoluteFill>
  );
};

const FinaleGalleryAct: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });

  const screens = [
    'captures/trackerfit-real-1-tracker.png',
    'captures/trackerfit-real-4-nutriapp.png',
    'captures/trackerfit-real-5-logger.png',
  ];

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? '96px 40px 72px' : '44px 64px 36px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        textAlign: 'center',
      }}
    >
      <div style={{ zIndex: 10 }}>
        <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.2em', color: TRACKER_PALETTE.accent }}>
          TRACKERFIT · NUTRIAPP · COMMIT 52B2D18
        </div>
        <h2 style={{ margin: '8px 0 0', fontSize: isPortrait ? 46 : 40, fontWeight: 900, letterSpacing: '-0.04em' }}>
          Entrena, periodiza y nutre con datos reales del Perú.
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
                height: isPortrait ? (isCenter ? 560 : 450) : isCenter ? 465 : 385,
                borderRadius: 18,
                overflow: 'hidden',
                border: `1.5px solid ${isCenter ? '#123c3288' : 'rgba(15,23,42,0.16)'}`,
                boxShadow: '0 24px 55px rgba(15,23,42,0.18)',
                transform: `translateY(${interpolate(sp, [0, 1], [28, isCenter ? -10 : 12])}px)`,
                opacity: sp,
              }}
            >
              <Img src={staticFile(img)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }} />
            </div>
          );
        })}
      </div>

      <div style={{ opacity: s, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, zIndex: 10 }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: TRACKER_PALETTE.accent, fontWeight: 800 }}>
          Flutter · Riverpod · Firebase · Gemini AI · INS Tablas Peruanas
        </div>
        <div style={{ fontSize: 14, color: TRACKER_PALETTE.muted, fontWeight: 600 }}>
          Desarrollado por <strong style={{ color: TRACKER_PALETTE.text }}>Jeysson Sánchez</strong> · github.com/Jeysson16/TrackerFit
        </div>
      </div>
    </AbsoluteFill>
  );
};
