import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_CLEAN, FONT_MONO, type ProductPalette } from '../productThemes';

/**
 * Rich architectural studio backdrop: mesh orbs, subtle perspective grid,
 * diagonal light beams, and floating minimal geometric accents.
 */
export const StudioBackdrop: React.FC<{
  palette: ProductPalette;
  isPortrait: boolean;
}> = ({ palette, isPortrait }) => {
  const frame = useCurrentFrame();
  const gridColor = palette.isLight ? 'rgba(15, 23, 42, 0.055)' : 'rgba(248, 250, 252, 0.065)';
  const ringBorder = palette.isLight ? 'rgba(15, 23, 42, 0.07)' : 'rgba(255, 255, 255, 0.08)';
  const beamColor = palette.isLight ? 'rgba(255, 255, 255, 0.55)' : 'rgba(255, 255, 255, 0.055)';

  const orb1X = Math.cos(frame / 52) * 55;
  const orb1Y = Math.sin(frame / 44) * 40;
  const orb2X = Math.sin(frame / 60) * 45;
  const orb2Y = Math.cos(frame / 48) * 35;
  const ringRot = frame * 0.22;

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {/* Architectural dot + line grid */}
      <div
        style={{
          position: 'absolute',
          inset: -40,
          backgroundImage: `linear-gradient(to right, ${gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${gridColor} 1px, transparent 1px)`,
          backgroundSize: isPortrait ? '56px 56px' : '48px 48px',
          transform: `translateY(${(frame * 0.25) % 48}px)`,
          WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, black 35%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, black 35%, transparent 100%)',
        }}
      />

      {/* Mesh light orbs */}
      <div
        style={{
          position: 'absolute',
          width: isPortrait ? 760 : 940,
          height: isPortrait ? 760 : 940,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${palette.orbA} 0%, transparent 66%)`,
          top: -260 + orb1Y,
          left: -180 + orb1X,
          filter: 'blur(42px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: isPortrait ? 680 : 840,
          height: isPortrait ? 680 : 840,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${palette.orbB} 0%, transparent 66%)`,
          bottom: -260 + orb2Y,
          right: -160 + orb2X,
          filter: 'blur(44px)',
        }}
      />

      {/* Diagonal volumetric studio light beam */}
      <div
        style={{
          position: 'absolute',
          top: '-30%',
          left: `${18 + Math.sin(frame / 90) * 6}%`,
          width: '32%',
          height: '165%',
          background: `linear-gradient(90deg, transparent, ${beamColor}, transparent)`,
          transform: 'rotate(24deg)',
          filter: 'blur(26px)',
        }}
      />

      {/* Decorative rotating orbital ring */}
      <div
        style={{
          position: 'absolute',
          top: isPortrait ? 140 : -140,
          right: isPortrait ? -180 : -120,
          width: 460,
          height: 460,
          borderRadius: '50%',
          border: `1.5px dashed ${ringBorder}`,
          transform: `rotate(${ringRot}deg)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: isPortrait ? 160 : -170,
          left: isPortrait ? -160 : -110,
          width: 380,
          height: 380,
          borderRadius: '50%',
          border: `1px solid ${ringBorder}`,
          transform: `rotate(${-ringRot * 0.7}deg)`,
        }}
      />

      {/* Subtle studio corner reticles */}
      {[
        { top: 22, left: 22, bt: true, bl: true },
        { top: 22, right: 22, bt: true, br: true },
        { bottom: 22, left: 22, bb: true, bl: true },
        { bottom: 22, right: 22, bb: true, br: true },
      ].map((c, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            top: c.top,
            bottom: c.bottom,
            left: c.left,
            right: c.right,
            width: 18,
            height: 18,
            borderTop: c.bt ? `2px solid ${palette.accent}55` : undefined,
            borderBottom: c.bb ? `2px solid ${palette.accent}55` : undefined,
            borderLeft: c.bl ? `2px solid ${palette.accent}55` : undefined,
            borderRight: c.br ? `2px solid ${palette.accent}55` : undefined,
          }}
        />
      ))}
    </div>
  );
};

/**
 * Floating glassmorphic broadcast HUD along the top edge.
 */
export const TopStudioHud: React.FC<{
  brand: string;
  stack: string[];
  palette: ProductPalette;
  isPortrait: boolean;
  progress: number;
}> = ({ brand, stack, palette, isPortrait, progress }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 16 } });
  const pulse = 0.65 + Math.sin(frame / 10) * 0.35;

  const glassBg = palette.isLight ? 'rgba(255, 255, 255, 0.76)' : 'rgba(15, 23, 42, 0.72)';
  const glassBorder = palette.isLight ? 'rgba(15, 23, 42, 0.10)' : 'rgba(255, 255, 255, 0.14)';

  return (
    <div
      style={{
        position: 'absolute',
        top: isPortrait ? 44 : 20,
        left: isPortrait ? 38 : 34,
        right: isPortrait ? 38 : 34,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [-16, 0])}px)`,
        zIndex: 30,
      }}
    >
      {/* Brand glass pill */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: isPortrait ? '10px 18px' : '7px 14px',
          borderRadius: 999,
          background: glassBg,
          border: `1px solid ${glassBorder}`,
          boxShadow: '0 10px 28px rgba(15,23,42,0.10)',
          backdropFilter: 'blur(14px)',
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: 99,
            background: palette.accent,
            boxShadow: `0 0 12px ${palette.accent}`,
            opacity: pulse,
          }}
        />
        <span
          style={{
            fontFamily: FONT_CLEAN,
            fontSize: isPortrait ? 15 : 12,
            fontWeight: 800,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: palette.text,
          }}
        >
          {brand}
        </span>
        <span style={{ fontSize: isPortrait ? 13 : 11, color: palette.muted, fontWeight: 700 }}>
          · DEMO EN VIVO
        </span>
      </div>

      {/* Right tech pills + mini timeline bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {!isPortrait && (
          <div style={{ display: 'flex', gap: 6 }}>
            {stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                style={{
                  padding: '5px 11px',
                  borderRadius: 999,
                  background: glassBg,
                  border: `1px solid ${glassBorder}`,
                  fontSize: 11,
                  fontWeight: 700,
                  color: palette.muted,
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        )}
        <div
          style={{
            width: isPortrait ? 130 : 110,
            height: 6,
            borderRadius: 99,
            background: palette.isLight ? 'rgba(15,23,42,0.10)' : 'rgba(255,255,255,0.14)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${Math.max(4, Math.min(100, progress * 100))}%`,
              height: '100%',
              borderRadius: 99,
              background: palette.accent,
              boxShadow: `0 0 12px ${palette.accent}`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

/**
 * Broadcast-grade glassmorphic lower-third presentation card with
 * glowing accent bar, step counter, masked text reveal, and cue progress rail.
 */
export const LowerThirdCard: React.FC<{
  step: string;
  label: string;
  cueIndex: number;
  totalCues: number;
  cueProgress: number;
  cueLocalFrame: number;
  palette: ProductPalette;
  isPortrait: boolean;
}> = ({ step, label, cueIndex, totalCues, cueProgress, cueLocalFrame, palette, isPortrait }) => {
  const { fps } = useVideoConfig();
  const enter = spring({ frame: cueLocalFrame, fps, config: { damping: 14, stiffness: 110 } });
  const textEnter = spring({ frame: Math.max(0, cueLocalFrame - 5), fps, config: { damping: 15 } });

  const cardBg = palette.isLight
    ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.92) 0%, rgba(30, 41, 59, 0.90) 100%)'
    : 'linear-gradient(135deg, rgba(15, 23, 42, 0.88) 0%, rgba(30, 41, 59, 0.84) 100%)';

  return (
    <div
      style={{
        position: 'absolute',
        bottom: isPortrait ? 88 : 22,
        left: '50%',
        transform: `translateX(-50%) translateY(${interpolate(enter, [0, 1], [34, 0])}px) scale(${interpolate(enter, [0, 1], [0.95, 1])})`,
        opacity: enter,
        width: isPortrait ? '90%' : 'min(820px, 84%)',
        borderRadius: isPortrait ? 24 : 18,
        background: cardBg,
        border: `1px solid ${palette.accent}55`,
        boxShadow: `0 22px 54px rgba(2, 6, 23, 0.42), 0 0 0 1px rgba(255,255,255,0.08) inset, 0 0 36px ${palette.accent}24`,
        overflow: 'hidden',
        backdropFilter: 'blur(18px)',
        zIndex: 35,
      }}
    >
      {/* Top specular highlight */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '10%',
          right: '10%',
          height: 1,
          background: `linear-gradient(90deg, transparent, ${palette.accent}aa, rgba(255,255,255,0.6), ${palette.accent}aa, transparent)`,
        }}
      />

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: isPortrait ? 18 : 16,
          padding: isPortrait ? '18px 24px 20px' : '13px 20px 15px',
        }}
      >
        {/* Glowing vertical accent indicator + step badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 4,
              height: isPortrait ? 48 : 38,
              borderRadius: 99,
              background: palette.accent,
              boxShadow: `0 0 16px ${palette.accent}`,
            }}
          />
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minWidth: isPortrait ? 58 : 48,
              padding: isPortrait ? '8px 10px' : '6px 9px',
              borderRadius: 12,
              background: `${palette.accent}22`,
              border: `1px solid ${palette.accent}66`,
              fontFamily: FONT_MONO,
            }}
          >
            <span style={{ fontSize: isPortrait ? 18 : 15, fontWeight: 900, color: '#ffffff', lineHeight: 1 }}>
              0{cueIndex + 1}
            </span>
            <span style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.58)', marginTop: 2 }}>
              /0{totalCues}
            </span>
          </div>
        </div>

        {/* Two-tier kinetic copy */}
        <div style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              transform: `translateY(${interpolate(textEnter, [0, 1], [12, 0])}px)`,
              opacity: textEnter,
            }}
          >
            <span
              style={{
                display: 'inline-block',
                padding: '2px 9px',
                borderRadius: 99,
                background: palette.accent,
                color: palette.accentText,
                fontSize: isPortrait ? 12 : 10,
                fontWeight: 900,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              {step}
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: isPortrait ? 12 : 10,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: 'rgba(226, 232, 240, 0.58)',
                textTransform: 'uppercase',
              }}
            >
              MÓDULO EN PRODUCCIÓN
            </span>
          </div>
          <div
            style={{
              marginTop: 5,
              fontSize: isPortrait ? 21 : 16,
              fontWeight: 700,
              color: '#ffffff',
              letterSpacing: '-0.015em',
              lineHeight: 1.25,
              transform: `translateY(${interpolate(textEnter, [0, 1], [16, 0])}px)`,
              opacity: textEnter,
            }}
          >
            {label}
          </div>
        </div>
      </div>

      {/* Animated step progress rail */}
      <div style={{ height: 3, width: '100%', background: 'rgba(255,255,255,0.08)' }}>
        <div
          style={{
            height: '100%',
            width: `${Math.max(4, Math.min(100, cueProgress * 100))}%`,
            background: `linear-gradient(90deg, ${palette.accent}, #ffffff)`,
            boxShadow: `0 0 12px ${palette.accent}`,
          }}
        />
      </div>
    </div>
  );
};
