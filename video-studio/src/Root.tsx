import React from 'react';
import { Composition } from 'remotion';
import { ProjectShowcase } from './compositions/ProjectShowcase';
import { Showreel } from './compositions/Showreel';
import { SHOWREEL_ORDER } from './data';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* General Showreel: 16:9 Web/Portfolio & 4:5 LinkedIn Feed */}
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

      {/* Individual Project Showcases */}
      {SHOWREEL_ORDER.map((projectId) => (
        <React.Fragment key={projectId}>
          <Composition
            id={`${projectId}-landscape`}
            component={ProjectShowcase}
            durationInFrames={540}
            fps={30}
            width={1280}
            height={720}
            defaultProps={{ projectId }}
          />
          <Composition
            id={`${projectId}-linkedin`}
            component={ProjectShowcase}
            durationInFrames={540}
            fps={30}
            width={1080}
            height={1350}
            defaultProps={{ projectId }}
          />
        </React.Fragment>
      ))}
    </>
  );
};
