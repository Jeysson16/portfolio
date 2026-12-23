import React from 'react';
import { Composition } from 'remotion';
import { ProductCommercial } from './compositions/ProductCommercial';
import { MobileSuiteShowcase } from './compositions/MobileSuiteShowcase';
import { TrackerFitNutrition } from './compositions/TrackerFitNutrition';
import { ViveGoodAppShowcase } from './compositions/ViveGoodAppShowcase';
import { Showreel } from './compositions/Showreel';
import { PRODUCT_COMMERCIALS, type ProductCommercialConfig } from './productThemes';

const PRODUCT_IDS = (Object.keys(PRODUCT_COMMERCIALS) as ProductCommercialConfig['id'][]).filter((id) => id !== 'vivegood');

export const RemotionRoot: React.FC = () => {
  return (
    <>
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

      {PRODUCT_IDS.map((projectId) => {
        const dur = PRODUCT_COMMERCIALS[projectId].durationInFrames;
        return (
          <React.Fragment key={projectId}>
            <Composition
              id={`${projectId}-landscape`}
              component={ProductCommercial}
              durationInFrames={dur}
              fps={30}
              width={1280}
              height={720}
              defaultProps={{ projectId }}
            />
            <Composition
              id={`${projectId}-linkedin`}
              component={ProductCommercial}
              durationInFrames={dur}
              fps={30}
              width={1080}
              height={1350}
              defaultProps={{ projectId }}
            />
          </React.Fragment>
        );
      })}

      <Composition
        id="vivegood-landscape"
        component={ViveGoodAppShowcase}
        durationInFrames={660}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="vivegood-linkedin"
        component={ViveGoodAppShowcase}
        durationInFrames={660}
        fps={30}
        width={1080}
        height={1350}
      />

      <Composition
        id="mobile-suite-landscape"
        component={MobileSuiteShowcase}
        durationInFrames={630}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="mobile-suite-linkedin"
        component={MobileSuiteShowcase}
        durationInFrames={630}
        fps={30}
        width={1080}
        height={1350}
      />

      <Composition
        id="trackerfit-nutricion-landscape"
        component={TrackerFitNutrition}
        durationInFrames={720}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="trackerfit-nutricion-linkedin"
        component={TrackerFitNutrition}
        durationInFrames={720}
        fps={30}
        width={1080}
        height={1350}
      />
    </>
  );
};
