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
import { CleanStageViewport } from '../components/StudioMockups';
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

  // Clean frameless direct-navigation timeline (NO laptop mockups):
  // 0 .. 66                            : Brand Intro (2.2s)
  // 66 .. durationInFrames - 84        : Full-Size Crisp Live Navigation + Broadcast Lower-Third
  // durationInFrames - 84 .. end       : Studio Outro CTA (2.8s)
  const introLen = 66;
  const outroLen = 84;
  const walkthroughLen = Math.max(240, durationInFrames - introLen - outroLen);
  const outroStart = introLen + walkthroughLen;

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

      {frame >= introLen - 6 && frame < outroStart && (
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
        <DirectNavigationAct
          cfg={cfg}
          isPortrait={isPortrait}
          durationInFrames={walkthroughLen}
          globalOffset={introLen}
        />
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

  const s1 = spring({ frame, fps, config: { damping: 14, stiffness: 115 } });
  const s2 = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const exit = interpolate(frame, [durationInFrames - 12, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitScale = interpolate(frame, [durationInFrames - 12, durationInFrames], [1, 1.03], {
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
              background: palette.isLight ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.08)',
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

const DirectNavigationAct: React.FC<{
  cfg: ProductCommercialConfig;
  isPortrait: boolean;
  durationInFrames: number;
  globalOffset: number;
}> = ({ cfg, isPortrait, durationInFrames, globalOffset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { palette } = cfg;

  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 100 } });
  const exit = interpolate(frame, [durationInFrames - 14, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Maximize real UI resolution: 1184x666 in 1280x720 (rendered at 1.5x -> 1776x999 sharp pixels!)
  // In portrait 1080x1350: 1000x563 crisp 16:9 direct viewport with editorial header & glass lower-third
  const viewW = isPortrait ? 1000 : 1176;
  const viewH = isPortrait ? 563 : 661;

  const globalFrame = frame + globalOffset;
  let activeCueIndex = cfg.cues.findIndex((c) => globalFrame >= c.fromFrame && globalFrame < c.toFrame);
  if (activeCueIndex === -1 && frame >= 18 && frame < durationInFrames - 22 && cfg.cues.length > 0) {
    activeCueIndex = globalFrame < cfg.cues[0].fromFrame ? 0 : cfg.cues.length - 1;
  }
  const activeCue = activeCueIndex >= 0 ? cfg.cues[activeCueIndex] : undefined;
  const cueStart = activeCue ? (activeCueIndex === 0 ? Math.min(activeCue.fromFrame, globalOffset + 18) : activeCue.fromFrame) : 0;
  const cueEnd = activeCue ? (activeCueIndex === cfg.cues.length - 1 ? Math.max(activeCue.toFrame, globalOffset + durationInFrames - 22) : activeCue.toFrame) : 1;
  const cueLocal = activeCue ? Math.max(0, globalFrame - cueStart) : 0;
  const cueProgress = activeCue ? cueLocal / Math.max(1, cueEnd - cueStart) : 0;

  return (
    <AbsoluteFill
      style={{
        opacity: exit,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: isPortrait ? 40 : 28,
      }}
    >
      {isPortrait && (
        <div
          style={{
            position: 'absolute',
            top: 125,
            left: 48,
            right: 48,
            textAlign: 'center',
            opacity: enter,
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.2em', color: palette.accent }}>
            {cfg.sideEyebrow}
          </div>
          <h2
            style={{
              margin: '10px 0 0',
              fontSize: 44,
              fontWeight: 900,
              lineHeight: 1.06,
              letterSpacing: '-0.04em',
            }}
          >
            {cfg.depthHeadline}
          </h2>
          <p style={{ margin: '10px 0 0', fontSize: 21, color: palette.muted }}>{cfg.depthSub}</p>
        </div>
      )}

      <CleanStageViewport
        videoFile={cfg.videoFile}
        startFrom={0}
        clipFrames={cfg.clipFrames}
        width={viewW}
        height={viewH}
        scale={interpolate(enter, [0, 1], [0.95, 1])}
        translateY={isPortrait ? 45 : 8}
        opacity={enter}
        accentColor={palette.accent}
      />

      {activeCue && (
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

const StudioOutro: React.FC<{ cfg: ProductCommercialConfig; isPortrait: boolean }> = ({ cfg, isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { palette } = cfg;
  const s = spring({ frame, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ padding: isPortrait ? '0 64px' : '0 100px', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <div
        style={{
          opacity: s,
          transform: `scale(${interpolate(s, [0, 1], [0.94, 1])})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          padding: isPortrait ? '56px 44px' : '46px 64px',
          borderRadius: 28,
          background: palette.isLight ? 'rgba(255,255,255,0.72)' : 'rgba(15,23,42,0.72)',
          border: `1px solid ${palette.accent}44`,
          boxShadow: '0 28px 70px rgba(2,6,23,0.22)',
          backdropFilter: 'blur(18px)',
        }}
      >
        <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.22em', color: palette.accent }}>{cfg.brand}</div>
        <h2 style={{ margin: 0, fontSize: isPortrait ? 58 : 50, fontWeight: 900, letterSpacing: '-0.045em', maxWidth: 820 }}>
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
                border: `1px solid ${palette.accent}33`,
                color: palette.accent,
                fontSize: 14,
                fontWeight: 800,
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
            boxShadow: `0 16px 36px ${palette.accent}44`,
          }}
        >
          https://{cfg.liveUrl}
        </div>
        <div style={{ marginTop: 14, fontSize: isPortrait ? 18 : 15, color: palette.muted, fontWeight: 600 }}>
          Desarrollado por <strong style={{ color: palette.text }}>Jeysson Sánchez</strong> · {cfg.repoShort}
        </div>
      </div>
    </AbsoluteFill>
  );
};
