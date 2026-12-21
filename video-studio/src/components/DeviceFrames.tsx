import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { ACCENTS, COLORS, FONT_MONO, type AccentKey } from '../theme';
import type { MotionStyle } from '../data';

interface Browser3DFrameProps {
  image: string;
  url: string;
  accent: AccentKey;
  motion?: MotionStyle;
  focusX?: number;
  focusY?: number;
  durationInFrames: number;
  compact?: boolean;
}

export const Browser3DFrame: React.FC<Browser3DFrameProps> = ({
  image,
  url,
  accent,
  motion = 'spin-left',
  focusX = 50,
  focusY = 45,
  durationInFrames,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accentColors = ACCENTS[accent];

  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });
  const exit = interpolate(frame, [durationInFrames - 16, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Dynamic 3D rotation choreography (giros + slides + zooms)
  let rotateY = 0;
  let rotateX = 0;
  let translateX = 0;
  let translateY = 0;
  let imgScale = 1;

  if (motion === 'spin-left') {
    rotateY = interpolate(enter, [0, 1], [-24, 3]) + interpolate(frame, [20, durationInFrames], [0, -5], { extrapolateLeft: 'clamp' });
    rotateX = interpolate(enter, [0, 1], [12, 1.5]);
    translateX = interpolate(enter, [0, 1], [-90, 0]) + exit * 110;
    imgScale = interpolate(frame, [0, durationInFrames], [1.0, 1.09], { extrapolateRight: 'clamp' });
  } else if (motion === 'spin-right') {
    rotateY = interpolate(enter, [0, 1], [24, -3]) + interpolate(frame, [20, durationInFrames], [0, 5], { extrapolateLeft: 'clamp' });
    rotateX = interpolate(enter, [0, 1], [10, 1.5]);
    translateX = interpolate(enter, [0, 1], [90, 0]) - exit * 110;
    imgScale = interpolate(frame, [0, durationInFrames], [1.02, 1.11], { extrapolateRight: 'clamp' });
  } else if (motion === 'slide-zoom') {
    rotateY = interpolate(frame, [0, durationInFrames], [-4, 4]);
    rotateX = interpolate(enter, [0, 1], [16, 0]);
    translateY = interpolate(enter, [0, 1], [85, 0]) - exit * 70;
    imgScale = interpolate(frame, [0, durationInFrames], [1.0, 1.16], { extrapolateRight: 'clamp' });
  } else {
    // pan-detail
    rotateY = interpolate(enter, [0, 1], [-14, 0]);
    rotateX = interpolate(frame, [0, durationInFrames], [4, -2]);
    translateY = interpolate(enter, [0, 1], [55, 0]) - exit * 60;
    imgScale = interpolate(frame, [0, durationInFrames], [1.03, 1.13], { extrapolateRight: 'clamp' });
  }

  const opacity = interpolate(enter, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' }) * (1 - exit);
  const sheenX = interpolate(frame, [6, 52], [-40, 145], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        perspective: 1450,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: compact ? 18 : 22,
          border: `1.5px solid ${accentColors.border}`,
          background: '#0d110e',
          boxShadow: `0 36px 90px rgba(0,0,0,0.75), 0 0 65px ${accentColors.soft}`,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          opacity,
          transform: `translate3d(${translateX}px, ${translateY}px, 0) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(${interpolate(enter, [0, 1], [0.9, 1])})`,
          transformStyle: 'preserve-3d',
          position: 'relative',
        }}
      >
        {/* Browser Chrome */}
        <div
          style={{
            height: compact ? 36 : 40,
            background: '#141915',
            borderBottom: `1px solid ${COLORS.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 16px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ display: 'flex', gap: 7 }}>
              <span style={{ width: 10, height: 10, borderRadius: 99, background: '#ef4444' }} />
              <span style={{ width: 10, height: 10, borderRadius: 99, background: '#f59e0b' }} />
              <span style={{ width: 10, height: 10, borderRadius: 99, background: '#22c55e' }} />
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: compact ? 11 : 12,
                color: '#d4d4d8',
                background: 'rgba(0,0,0,0.42)',
                padding: '4px 12px',
                borderRadius: 8,
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              https://{url}
            </div>
          </div>
          <div
            style={{
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: '0.12em',
              color: accentColors.main,
              background: accentColors.soft,
              padding: '3px 10px',
              borderRadius: 99,
            }}
          >
            LIVE APP
          </div>
        </div>

        {/* Real App Screenshot with Ken Burns Zoom */}
        <div style={{ position: 'relative', flex: 1, overflow: 'hidden', background: '#090c09' }}>
          <Img
            src={staticFile(image)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'top center',
              transformOrigin: `${focusX}% ${focusY}%`,
              transform: `scale(${imgScale})`,
            }}
          />

          {/* Specular glass reflection sweep */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              background: `linear-gradient(115deg, transparent ${sheenX - 18}%, rgba(255,255,255,0.16) ${sheenX}%, transparent ${sheenX + 18}%)`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

interface Phone3DFrameProps {
  image: string;
  accent: AccentKey;
  width?: number;
  height?: number;
  rotateY?: number;
  rotateX?: number;
  rotateZ?: number;
  translateX?: number;
  translateY?: number;
  scale?: number;
  opacity?: number;
}

export const Phone3DFrame: React.FC<Phone3DFrameProps> = ({
  image,
  accent,
  width = 250,
  height = 515,
  rotateY = 0,
  rotateX = 0,
  rotateZ = 0,
  translateX = 0,
  translateY = 0,
  scale = 1,
  opacity = 1,
}) => {
  const accentColors = ACCENTS[accent];

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 38,
        padding: 10,
        background: 'linear-gradient(145deg, #272d29, #0e120f)',
        border: `2px solid ${accentColors.border}`,
        boxShadow: `0 35px 80px rgba(0,0,0,0.75), 0 0 50px ${accentColors.soft}`,
        transform: `translate3d(${translateX}px, ${translateY}px, 0) rotateY(${rotateY}deg) rotateX(${rotateX}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
        opacity,
        position: 'relative',
        flexShrink: 0,
      }}
    >
      {/* Dynamic Island notch */}
      <div
        style={{
          position: 'absolute',
          top: 16,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 74,
          height: 18,
          borderRadius: 99,
          background: '#050605',
          zIndex: 10,
        }}
      />
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 28,
          overflow: 'hidden',
          background: '#090c09',
        }}
      >
        <Img
          src={staticFile(image)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'top center',
          }}
        />
      </div>
    </div>
  );
};
