import React from 'react';
import { Img, Loop, OffthreadVideo, staticFile } from 'remotion';

interface LaptopDisplayProps {
  videoFile?: string;
  imageFile?: string;
  startFrom?: number;
  clipFrames?: number;
  width: number;
  height: number;
  rotateY?: number;
  rotateX?: number;
  rotateZ?: number;
  translateX?: number;
  translateY?: number;
  scale?: number;
  opacity?: number;
  shadowStrength?: number;
  sheenProgress?: number; // 0..1
  showBase?: boolean;
}

export const LaptopDisplay: React.FC<LaptopDisplayProps> = ({
  videoFile,
  imageFile,
  startFrom = 0,
  clipFrames = 260,
  width,
  height,
  rotateY = 0,
  rotateX = 0,
  rotateZ = 0,
  translateX = 0,
  translateY = 0,
  scale = 1,
  opacity = 1,
  shadowStrength = 0.32,
  sheenProgress = -1,
  showBase = true,
}) => {
  const sheenX = sheenProgress >= 0 ? -35 + sheenProgress * 175 : -100;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transform: `translate3d(${translateX}px, ${translateY}px, 0) rotateY(${rotateY}deg) rotateX(${rotateX}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
        transformStyle: 'preserve-3d',
        opacity,
      }}
    >
      {/* Aluminum Bezel Screen */}
      <div
        style={{
          width,
          height,
          borderRadius: 20,
          padding: 10,
          background: 'linear-gradient(155deg, #2b303a 0%, #11141a 55%, #1d222b 100%)',
          border: '1.5px solid rgba(255,255,255,0.22)',
          boxShadow: `0 42px 90px rgba(15,23,42,${shadowStrength}), 0 12px 28px rgba(15,23,42,${shadowStrength * 0.6})`,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Subtle camera dot */}
        <div
          style={{
            position: 'absolute',
            top: 4,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 5,
            height: 5,
            borderRadius: 99,
            background: '#475569',
            zIndex: 10,
          }}
        />
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 12,
            overflow: 'hidden',
            background: '#0f172a',
            position: 'relative',
          }}
        >
          {videoFile ? (
            <Loop durationInFrames={clipFrames}>
              <OffthreadVideo
                src={staticFile(videoFile)}
                startFrom={startFrom}
                muted
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </Loop>
          ) : imageFile ? (
            <Img
              src={staticFile(imageFile)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'top center',
              }}
            />
          ) : null}

          {sheenProgress >= 0 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                background: `linear-gradient(112deg, transparent ${sheenX - 16}%, rgba(255,255,255,0.18) ${sheenX}%, transparent ${sheenX + 16}%)`,
              }}
            />
          )}
        </div>
      </div>

      {/* Sleek metallic laptop lip/base */}
      {showBase && (
        <div
          style={{
            width: width * 1.12,
            height: 15,
            marginTop: -2,
            borderRadius: '2px 2px 14px 14px',
            background: 'linear-gradient(180deg, #cbd5e1 0%, #94a3b8 45%, #475569 100%)',
            boxShadow: '0 22px 45px rgba(15,23,42,0.34)',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: width * 0.16,
              height: 4,
              borderRadius: '0 0 6px 6px',
              background: '#64748b',
            }}
          />
        </div>
      )}
    </div>
  );
};

export const CleanStageViewport: React.FC<{
  videoFile?: string;
  imageFile?: string;
  startFrom?: number;
  clipFrames?: number;
  width: number;
  height: number;
  scale?: number;
  translateY?: number;
  opacity?: number;
  accentColor?: string;
  objectFit?: 'cover' | 'contain';
}> = ({
  videoFile,
  imageFile,
  startFrom = 0,
  clipFrames = 260,
  width,
  height,
  scale = 1,
  translateY = 0,
  opacity = 1,
  accentColor = '#38bdf8',
  objectFit = 'cover',
}) => (
  <div
    style={{
      width,
      height,
      borderRadius: 16,
      overflow: 'hidden',
      background: '#090d16',
      border: `1.5px solid ${accentColor}44`,
      boxShadow: `0 28px 70px rgba(2, 6, 23, 0.36), 0 0 0 1px rgba(255,255,255,0.10) inset`,
      transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
      opacity,
      position: 'relative',
      flexShrink: 0,
    }}
  >
    {videoFile ? (
      <Loop durationInFrames={clipFrames}>
        <OffthreadVideo
          src={staticFile(videoFile)}
          startFrom={startFrom}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit,
          }}
        />
      </Loop>
    ) : imageFile ? (
      <Img
        src={staticFile(imageFile)}
        style={{
          width: '100%',
          height: '100%',
          objectFit,
          objectPosition: 'top center',
        }}
      />
    ) : null}
  </div>
);

interface StudioPhoneProps {
  image: string;
  width: number;
  height: number;
  rotateY?: number;
  rotateX?: number;
  rotateZ?: number;
  translateX?: number;
  translateY?: number;
  scale?: number;
  opacity?: number;
}

export const StudioPhone: React.FC<StudioPhoneProps> = ({
  image,
  width,
  height,
  rotateY = 0,
  rotateX = 0,
  rotateZ = 0,
  translateX = 0,
  translateY = 0,
  scale = 1,
  opacity = 1,
}) => (
  <div
    style={{
      width,
      height,
      borderRadius: 42,
      padding: 10,
      background: 'linear-gradient(145deg, #334155 0%, #0f172a 55%, #1e293b 100%)',
      border: '2px solid rgba(255,255,255,0.38)',
      boxShadow: '0 36px 75px rgba(15,23,42,0.28), 0 10px 24px rgba(15,23,42,0.18)',
      transform: `translate3d(${translateX}px, ${translateY}px, 0) rotateY(${rotateY}deg) rotateX(${rotateX}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
      opacity,
      position: 'relative',
      flexShrink: 0,
    }}
  >
    <div
      style={{
        position: 'absolute',
        top: 16,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 72,
        height: 18,
        borderRadius: 99,
        background: '#020617',
        zIndex: 10,
      }}
    />
    <div style={{ width: '100%', height: '100%', borderRadius: 32, overflow: 'hidden', background: '#0f172a' }}>
      <Img src={staticFile(image)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }} />
    </div>
  </div>
);
