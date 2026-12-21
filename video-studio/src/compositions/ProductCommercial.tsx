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

export type ProductCommercialProps = {
  projectId: ProductCommercialConfig['id'];
};

export const ProductCommercial: React.FC<ProductCommercialProps> = ({ projectId }) => {
  const cfg = PRODUCT_COMMERCIALS[projectId];
  const { palette } = cfg;
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;

  // Timeline (600 frames = 20s @ 30fps):
  // 0 - 75   (2.5s): Clean Studio Brand Intro (NO portfolio header!)
  // 75 - 195 (4.0s): 3D Angled Laptop Playing Real Live Video + Clean Side Copy
  // 195 - 405 (7.0s): Smooth Camera Straighten -> Protagonist Full-Screen Live Walkthrough + Step Cues
  // 405 - 515 (3.6s): Dual-Device 3D Depth Showcase (Clean modern evolution of ref2!)
  // 515 - 600 (2.9s): Clean Product Outro + Subtle Developer Signature

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(145deg, ${palette.bgFrom} 0%, ${palette.bgTo} 100%)`,
        fontFamily: FONT_CLEAN,
        color: palette.text,
        overflow: 'hidden',
      }}
    >
      {/* Soft Studio Lighting Orbs (moves gently with camera) */}
      <div
        style={{
          position: 'absolute',
          width: isPortrait ? 720 : 880,
          height: isPortrait ? 720 : 880,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${palette.orbA} 0%, transparent 68%)`,
          top: -220 + Math.sin(frame / 45) * 35,
          left: -160 + Math.cos(frame / 55) * 45,
          filter: 'blur(36px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: isPortrait ? 640 : 780,
          height: isPortrait ? 640 : 780,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${palette.orbB} 0%, transparent 68%)`,
          bottom: -240 - Math.sin(frame / 50) * 30,
          right: -140,
          filter: 'blur(40px)',
        }}
      />

      {/* ACT 1: Clean Brand Intro (0 - 75) */}
      <Sequence from={0} durationInFrames={75}>
        <BrandIntro cfg={cfg} isPortrait={isPortrait} />
      </Sequence>

      {/* ACT 2 & 3 CONTINUOUS REAL VIDEO SHOT (75 - 405 = 11 seconds of continuous real live app playback!) */}
      <Sequence from={75} durationInFrames={330}>
        <LiveWalkthroughAct cfg={cfg} isPortrait={isPortrait} />
      </Sequence>

      {/* ACT 4: Dual-Laptop 3D Depth Shot (405 - 515) */}
      <Sequence from={405} durationInFrames={110}>
        <DualDepthAct cfg={cfg} isPortrait={isPortrait} />
      </Sequence>

      {/* ACT 5: Clean Studio Outro (515 - 600) */}
      <Sequence from={515} durationInFrames={85}>
        <StudioOutro cfg={cfg} isPortrait={isPortrait} />
      </Sequence>
    </AbsoluteFill>
  );
};

const BrandIntro: React.FC<{ cfg: ProductCommercialConfig; isPortrait: boolean }> = ({ cfg, isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { palette } = cfg;

  const s1 = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });
  const s2 = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  const exit = interpolate(frame, [60, 75], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const exitScale = interpolate(frame, [60, 75], [1, 1.05], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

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
          fontSize: isPortrait ? 20 : 18,
          fontWeight: 800,
          letterSpacing: '0.24em',
          color: palette.accent,
          textTransform: 'uppercase',
          opacity: s1,
          transform: `translateY(${interpolate(s1, [0, 1], [16, 0])}px)`,
        }}
      >
        {cfg.brand}
      </div>

      <h1
        style={{
          margin: '18px 0 0',
          fontSize: isPortrait ? 78 : 74,
          fontWeight: 800,
          lineHeight: 1.02,
          letterSpacing: '-0.045em',
          maxWidth: isPortrait ? 920 : 980,
          opacity: s1,
          transform: `translateY(${interpolate(s1, [0, 1], [32, 0])}px)`,
        }}
      >
        {cfg.tagline}
      </h1>

      <p
        style={{
          margin: '24px 0 0',
          fontSize: isPortrait ? 28 : 24,
          lineHeight: 1.45,
          color: palette.muted,
          maxWidth: 780,
          opacity: s2,
          transform: `translateY(${interpolate(s2, [0, 1], [20, 0])}px)`,
        }}
      >
        {cfg.introSub}
      </p>
    </AbsoluteFill>
  );
};

const LiveWalkthroughAct: React.FC<{ cfg: ProductCommercialConfig; isPortrait: boolean }> = ({
  cfg,
  isPortrait,
}) => {
  const frame = useCurrentFrame(); // 0 .. 330 (global 75 .. 405)
  const { fps } = useVideoConfig();
  const { palette } = cfg;

  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 95 } });
  // Smooth camera transition from 3D angled side-shot (frames 0..110) into full protagonist front-shot (frames 110..315)
  const toFront = spring({ frame: Math.max(0, frame - 108), fps, config: { damping: 16, stiffness: 70 } });
  const exit = interpolate(frame, [314, 330], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const sideTextOpacity =
    interpolate(enter, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' }) *
    interpolate(toFront, [0, 0.45], [1, 0], { extrapolateRight: 'clamp' });

  // Camera kinematics on the real laptop playing the live recording
  const laptopW = isPortrait ? 900 : 1040;
  const laptopH = isPortrait ? 506 : 585;

  const rotateY = isPortrait
    ? interpolate(enter, [0, 1], [-22, -8]) * (1 - toFront)
    : interpolate(enter, [0, 1], [-28, -16]) * (1 - toFront);
  const rotateX = interpolate(enter, [0, 1], [14, 7]) * (1 - toFront);
  const translateX = isPortrait
    ? 0
    : interpolate(toFront, [0, 1], [240, 0]);
  const translateY = isPortrait
    ? interpolate(toFront, [0, 1], [185, -10])
    : interpolate(toFront, [0, 1], [10, -14]);
  const scale = isPortrait
    ? interpolate(toFront, [0, 1], [0.92, 1.07])
    : interpolate(toFront, [0, 1], [0.76, 1.03]);

  const sheenProgress = interpolate(frame, [6, 56], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Active floating step pill during front walkthrough
  const globalFrame = frame + 75;
  const activeCue = cfg.cues.find((c) => globalFrame >= c.fromFrame && globalFrame < c.toFrame);
  const cueLocal = activeCue ? globalFrame - activeCue.fromFrame : 0;
  const cueSpring = spring({ frame: cueLocal, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ opacity: exit, justifyContent: 'center', alignItems: 'center', perspective: 1600 }}>
      {/* Clean Side/Top Editorial Text (visible during Act 2 angled 3D shot, gracefully exits when camera pushes to full screen) */}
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
            fontSize: isPortrait ? 58 : 48,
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

      {/* Real Live Video Playing Inside 3D Studio Laptop */}
      <LaptopDisplay
        videoFile={cfg.videoFile}
        startFrom={0}
        clipFrames={cfg.id === 'sicom' ? 270 : 380}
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

      {/* Minimal Floating Step Caption during full-bleed walkthrough */}
      {activeCue && toFront > 0.7 && (
        <div
          style={{
            position: 'absolute',
            bottom: isPortrait ? 115 : 28,
            left: '50%',
            transform: `translateX(-50%) translateY(${interpolate(cueSpring, [0, 1], [24, 0])}px)`,
            opacity: cueSpring,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: isPortrait ? '16px 26px' : '11px 22px',
            borderRadius: 999,
            background: palette.pillBg,
            color: palette.pillText,
            boxShadow: '0 20px 50px rgba(15,23,42,0.28)',
            maxWidth: isPortrait ? '90%' : '82%',
            zIndex: 25,
          }}
        >
          <span
            style={{
              padding: '4px 10px',
              borderRadius: 99,
              background: palette.accent,
              color: palette.accentText,
              fontSize: isPortrait ? 14 : 12,
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              flexShrink: 0,
            }}
          >
            {activeCue.step}
          </span>
          <span style={{ fontSize: isPortrait ? 20 : 16, fontWeight: 600 }}>{activeCue.label}</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

const DualDepthAct: React.FC<{ cfg: ProductCommercialConfig; isPortrait: boolean }> = ({
  cfg,
  isPortrait,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { palette } = cfg;

  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 90 } });
  const exit = interpolate(frame, [95, 110], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const drift = interpolate(frame, [0, 110], [0, 18]);

  return (
    <AbsoluteFill
      style={{
        opacity: exit,
        padding: isPortrait ? '110px 52px' : '54px 64px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        perspective: 1600,
      }}
    >
      <div
        style={{
          textAlign: isPortrait ? 'center' : 'left',
          maxWidth: isPortrait ? '100%' : 580,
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

      {/* Two Laptops in Clean 3D Depth */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Back Secondary Screen */}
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

        {/* Front Hero Live Video Screen */}
        <div style={{ position: 'relative', marginLeft: isPortrait ? 90 : 280, marginTop: isPortrait ? 200 : 24, zIndex: 5 }}>
          <LaptopDisplay
            videoFile={cfg.videoFile}
            startFrom={cfg.id === 'sicom' ? 60 : 180}
            clipFrames={cfg.id === 'sicom' ? 200 : 240}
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
    <AbsoluteFill
      style={{
        padding: isPortrait ? '0 64px' : '0 100px',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          opacity: s,
          transform: `scale(${interpolate(s, [0, 1], [0.94, 1])})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: '0.22em', color: palette.accent }}>
          {cfg.brand}
        </div>
        <h2 style={{ margin: 0, fontSize: isPortrait ? 60 : 54, fontWeight: 800, letterSpacing: '-0.045em', maxWidth: 820 }}>
          Pruébalo en producción.
        </h2>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
          {cfg.stack.map((tech) => (
            <span
              key={tech}
              style={{
                padding: '8px 16px',
                borderRadius: 999,
                background: palette.accentSoft,
                color: palette.accent,
                fontSize: 15,
                fontWeight: 700,
              }}
            >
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
