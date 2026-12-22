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
import { LaptopDisplay } from '../components/StudioMockups';
import { LowerThirdCard, StudioBackdrop, TopStudioHud } from '../components/StudioMotionDecor';

export type ProductCommercialProps = {
  projectId: ProductCommercialConfig['id'];
};

export const ProductCommercial: React.FC<ProductCommercialProps> = ({ projectId }) => {
  const cfg = PRODUCT_COMMERCIALS[projectId];
  const { palette } = cfg;
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const isPortrait = height > width;

  // Dynamic full-product timeline:
  // 0 .. 72                              : Clean Brand Intro (2.4s)
  // 72 .. durationInFrames - 180         : FULL UNCUT Live Recording Walkthrough (3D Angle -> Full Protagonist)
  // durationInFrames - 180 .. -80        : Dual-Laptop 3D Depth Showcase (3.3s)
  // durationInFrames - 80 .. end         : Clean Product Outro + Subtle Developer Signature (2.7s)
  const introLen = 72;
  const dualLen = 100;
  const outroLen = 80;
  const walkthroughLen = Math.max(240, durationInFrames - introLen - dualLen - outroLen);
  const dualStart = introLen + walkthroughLen;
  const outroStart = dualStart + dualLen;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(145deg, ${palette.bgFrom} 0%, ${palette.bgTo} 100%)`,
        fontFamily: FONT_CLEAN,
        color: palette.text,
        overflow: 'hidden',
      }}
    >
      <StudioBackdrop palette={palette} isPortrait={isPortrait} />

      {frame >= introLen - 8 && frame < outroStart && (
        <TopStudioHud
          brand={cfg.brand}
          stack={cfg.stack}
          palette={palette}
          isPortrait={isPortrait}
          progress={frame / durationInFrames}
        />
      )}

      <Sequence from={0} durationInFrames={introLen}>
        <BrandIntro cfg={cfg} isPortrait={isPortrait} durationInFrames={introLen} />
      </Sequence>

      <Sequence from={introLen} durationInFrames={walkthroughLen}>
        <LiveWalkthroughAct
          cfg={cfg}
          isPortrait={isPortrait}
          durationInFrames={walkthroughLen}
          globalOffset={introLen}
        />
      </Sequence>

      <Sequence from={dualStart} durationInFrames={dualLen}>
        <DualDepthAct cfg={cfg} isPortrait={isPortrait} durationInFrames={dualLen} />
      </Sequence>

      <Sequence from={outroStart} durationInFrames={outroLen}>
        <StudioOutro cfg={cfg} isPortrait={isPortrait} />
      </Sequence>
    </AbsoluteFill>
  );
};

const BrandIntro: React.FC<{ cfg: ProductCommercialConfig; isPortrait: boolean; durationInFrames: number }> = ({
  cfg,
  isPortrait,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { palette } = cfg;

  const s1 = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });
  const s2 = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  const exit = interpolate(frame, [durationInFrames - 14, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitScale = interpolate(frame, [durationInFrames - 14, durationInFrames], [1, 1.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        padding: isPortrait ? '0 72px' : '0 120px',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        opacity: exit,
        transform: `scale(${exitScale})`,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '9px 20px',
          borderRadius: 999,
          background: palette.accentSoft,
          border: `1px solid ${palette.accent}44`,
          fontSize: isPortrait ? 18 : 15,
          fontWeight: 800,
          letterSpacing: '0.2em',
          color: palette.accent,
          textTransform: 'uppercase',
          opacity: s1,
          transform: `translateY(${interpolate(s1, [0, 1], [16, 0])}px)`,
        }}
      >
        <span style={{ width: 8, height: 8, borderRadius: 99, background: palette.accent, boxShadow: `0 0 12px ${palette.accent}` }} />
        {cfg.brand}
      </div>
      <h1
        style={{
          margin: '20px 0 0',
          fontSize: isPortrait ? 72 : 66,
          fontWeight: 900,
          lineHeight: 1.03,
          letterSpacing: '-0.045em',
          maxWidth: isPortrait ? 920 : 980,
          opacity: s1,
          transform: `translateY(${interpolate(s1, [0, 1], [30, 0])}px)`,
        }}
      >
        {cfg.tagline}
      </h1>
      <div
        style={{
          marginTop: 22,
          width: interpolate(s2, [0, 1], [0, 140]),
          height: 4,
          borderRadius: 99,
          background: `linear-gradient(90deg, transparent, ${palette.accent}, transparent)`,
        }}
      />
      <p
        style={{
          margin: '18px 0 0',
          fontSize: isPortrait ? 26 : 22,
          lineHeight: 1.45,
          color: palette.muted,
          maxWidth: 780,
          opacity: s2,
          transform: `translateY(${interpolate(s2, [0, 1], [18, 0])}px)`,
        }}
      >
        {cfg.introSub}
      </p>
      <div style={{ marginTop: 26, display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', opacity: s2 }}>
        {cfg.stack.slice(0, 4).map((tech) => (
          <span
            key={tech}
            style={{
              padding: '7px 15px',
              borderRadius: 999,
              background: palette.isLight ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.07)',
              border: `1px solid ${palette.isLight ? 'rgba(15,23,42,0.12)' : 'rgba(255,255,255,0.16)'}`,
              fontSize: isPortrait ? 16 : 13,
              fontWeight: 700,
              color: palette.text,
            }}
          >
            {tech}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const LiveWalkthroughAct: React.FC<{
  cfg: ProductCommercialConfig;
  isPortrait: boolean;
  durationInFrames: number;
  globalOffset: number;
}> = ({ cfg, isPortrait, durationInFrames, globalOffset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { palette } = cfg;

  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 95 } });
  const toFront = spring({ frame: Math.max(0, frame - 98), fps, config: { damping: 16, stiffness: 70 } });
  const exit = interpolate(frame, [durationInFrames - 16, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const sideTextOpacity =
    interpolate(enter, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' }) *
    interpolate(toFront, [0, 0.45], [1, 0], { extrapolateRight: 'clamp' });

  const laptopW = isPortrait ? 900 : 1040;
  const laptopH = isPortrait ? 506 : 585;

  const rotateY = isPortrait
    ? interpolate(enter, [0, 1], [-22, -8]) * (1 - toFront)
    : interpolate(enter, [0, 1], [-28, -16]) * (1 - toFront);
  const rotateX = interpolate(enter, [0, 1], [14, 7]) * (1 - toFront);
  const translateX = isPortrait ? 0 : interpolate(toFront, [0, 1], [240, 0]);
  const translateY = isPortrait ? interpolate(toFront, [0, 1], [185, -10]) : interpolate(toFront, [0, 1], [10, -14]);
  const scale = isPortrait ? interpolate(toFront, [0, 1], [0.92, 1.07]) : interpolate(toFront, [0, 1], [0.76, 1.03]);

  const sheenProgress = interpolate(frame, [6, 56], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const globalFrame = frame + globalOffset;
  const activeCueIndex = cfg.cues.findIndex((c) => globalFrame >= c.fromFrame && globalFrame < c.toFrame);
  const activeCue = activeCueIndex >= 0 ? cfg.cues[activeCueIndex] : undefined;
  const cueLocal = activeCue ? globalFrame - activeCue.fromFrame : 0;
  const cueProgress = activeCue ? cueLocal / Math.max(1, activeCue.toFrame - activeCue.fromFrame) : 0;

  return (
    <AbsoluteFill style={{ opacity: exit, justifyContent: 'center', alignItems: 'center', perspective: 1600 }}>
      <div
        style={{
          position: 'absolute',
          left: isPortrait ? 64 : 64,
          top: isPortrait ? 130 : '50%',
          right: isPortrait ? 64 : 'auto',
          width: isPortrait ? 'auto' : 365,
          transform: isPortrait
            ? `translateY(${interpolate(toFront, [0, 1], [0, -60])}px)`
            : `translateY(-50%) translateX(${interpolate(toFront, [0, 1], [0, -90])}px)`,
          opacity: sideTextOpacity,
          zIndex: 10,
        }}
      >
        <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.18em', color: palette.accent }}>
          {cfg.sideEyebrow}
        </div>
        <h2
          style={{
            margin: '14px 0 0',
            fontSize: isPortrait ? 56 : 46,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.045em',
            whiteSpace: 'pre-line',
          }}
        >
          {cfg.sideHeadline}
        </h2>
        <p style={{ margin: '18px 0 0', fontSize: isPortrait ? 24 : 20, lineHeight: 1.45, color: palette.muted }}>
          {cfg.sideBody}
        </p>
      </div>

      <LaptopDisplay
        videoFile={cfg.videoFile}
        startFrom={0}
        clipFrames={cfg.clipFrames}
        width={laptopW}
        height={laptopH}
        rotateY={rotateY}
        rotateX={rotateX}
        translateX={translateX}
        translateY={translateY}
        scale={scale * interpolate(enter, [0, 1], [0.88, 1])}
        opacity={enter}
        sheenProgress={sheenProgress}
        showBase={true}
      />

      {activeCue && toFront > 0.7 && (
        <LowerThirdCard
          step={activeCue.step}
          label={activeCue.label}
          cueIndex={activeCueIndex}
          totalCues={cfg.cues.length}
          cueProgress={cueProgress}
          cueLocalFrame={cueLocal}
          palette={palette}
          isPortrait={isPortrait}
        />
      )}
    </AbsoluteFill>
  );
};

const DualDepthAct: React.FC<{ cfg: ProductCommercialConfig; isPortrait: boolean; durationInFrames: number }> = ({
  cfg,
  isPortrait,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { palette } = cfg;

  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 90 } });
  const exit = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const drift = interpolate(frame, [0, durationInFrames], [0, 16]);

  return (
    <AbsoluteFill
      style={{
        opacity: exit,
        padding: isPortrait ? '132px 52px 80px' : '76px 64px 44px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        perspective: 1600,
      }}
    >
      <div
        style={{
          textAlign: isPortrait ? 'center' : 'left',
          maxWidth: isPortrait ? '100%' : 620,
          opacity: enter,
          transform: `translateY(${interpolate(enter, [0, 1], [22, 0])}px)`,
          zIndex: 20,
        }}
      >
        <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.18em', color: palette.accent }}>
          {cfg.brand} · SOLUCIÓN COMPLETA
        </div>
        <h2 style={{ margin: '10px 0 0', fontSize: isPortrait ? 52 : 44, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.06 }}>
          {cfg.depthHeadline}
        </h2>
        <p style={{ margin: '10px 0 0', fontSize: isPortrait ? 23 : 19, color: palette.muted }}>{cfg.depthSub}</p>
      </div>

      <div style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'absolute', left: isPortrait ? -40 : 18, top: isPortrait ? 50 : 20, zIndex: 1 }}>
          <LaptopDisplay
            imageFile={cfg.secondaryImage}
            width={isPortrait ? 560 : 540}
            height={isPortrait ? 315 : 304}
            rotateY={16}
            rotateX={6}
            translateX={interpolate(enter, [0, 1], [-80, 0]) - drift * 0.4}
            opacity={enter * 0.92}
            shadowStrength={0.22}
          />
        </div>

        <div style={{ position: 'relative', marginLeft: isPortrait ? 90 : 280, marginTop: isPortrait ? 200 : 24, zIndex: 5 }}>
          <LaptopDisplay
            videoFile={cfg.videoFile}
            startFrom={cfg.dualStartFrom}
            clipFrames={Math.max(180, cfg.clipFrames - cfg.dualStartFrom)}
            width={isPortrait ? 720 : 690}
            height={isPortrait ? 405 : 388}
            rotateY={-11 + drift * 0.15}
            rotateX={4}
            translateX={interpolate(enter, [0, 1], [90, 0])}
            opacity={enter}
            shadowStrength={0.34}
            sheenProgress={interpolate(frame, [10, 65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const StudioOutro: React.FC<{ cfg: ProductCommercialConfig; isPortrait: boolean }> = ({ cfg, isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { palette } = cfg;
  const s = spring({ frame, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ padding: isPortrait ? '0 64px' : '0 100px', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <div style={{ opacity: s, transform: `scale(${interpolate(s, [0, 1], [0.94, 1])})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
        <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: '0.22em', color: palette.accent }}>{cfg.brand}</div>
        <h2 style={{ margin: 0, fontSize: isPortrait ? 60 : 54, fontWeight: 800, letterSpacing: '-0.045em', maxWidth: 820 }}>
          Pruébalo en producción.
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
          {cfg.stack.map((tech) => (
            <span key={tech} style={{ padding: '8px 16px', borderRadius: 999, background: palette.accentSoft, color: palette.accent, fontSize: 15, fontWeight: 700 }}>
              {tech}
            </span>
          ))}
        </div>
        <div
          style={{
            marginTop: 8,
            padding: '14px 28px',
            borderRadius: 999,
            background: palette.accent,
            color: palette.accentText,
            fontFamily: FONT_MONO,
            fontSize: isPortrait ? 20 : 18,
            fontWeight: 800,
            boxShadow: '0 16px 36px rgba(15,23,42,0.18)',
          }}
        >
          https://{cfg.liveUrl}
        </div>
        <div style={{ marginTop: 22, fontSize: isPortrait ? 18 : 15, color: palette.muted, fontWeight: 600 }}>
          Desarrollado por <strong style={{ color: palette.text }}>Jeysson Sánchez</strong> · {cfg.repoShort}
        </div>
      </div>
    </AbsoluteFill>
  );
};
