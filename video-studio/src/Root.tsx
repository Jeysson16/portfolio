import React from 'react';
import { Composition } from 'remotion';
import { ProjectShowcase } from './compositions/ProjectShowcase';
import { MobileSuiteShowcase } from './compositions/MobileSuiteShowcase';
import { Showreel } from './compositions/Showreel';
import { REAL_PROJECTS, type RealProjectConfig } from './data';

const WEB_PROJECT_IDS = Object.keys(REAL_PROJECTS) as RealProjectConfig['id'][];

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Showreel General 2026 (30s) */}
      <Composition
        id="showreel-landscape"
        component={Showreel}
        durationInFrames={900}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="showreel-linkedin"
        component={Showreel}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1350}
      />

      {/* Real Web Projects (20s each = 600 frames) */}
      {WEB_PROJECT_IDS.map((projectId) => (
        <React.Fragment key={projectId}>
          <Composition
            id={`${projectId}-landscape`}
            component={ProjectShowcase}
            durationInFrames={600}
            fps={30}
            width={1280}
            height={720}
            defaultProps={{ projectId }}
          />
          <Composition
            id={`${projectId}-linkedin`}
            component={ProjectShowcase}
            durationInFrames={600}
            fps={30}
            width={1080}
            height={1350}
            defaultProps={{ projectId }}
          />
        </React.Fragment>
      ))}

      {/* Real Flutter Mobile Suite (20s = 600 frames) */}
      <Composition
        id="mobile-suite-landscape"
        component={MobileSuiteShowcase}
        durationInFrames={600}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="mobile-suite-linkedin"
        component={MobileSuiteShowcase}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1350}
      />
    </>
  );
};
