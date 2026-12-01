import React from 'react';
import {Composition} from 'remotion';
import {LegalEaseLaunch} from './LegalEaseLaunch';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="LegalEaseLaunch"
      component={LegalEaseLaunch}
      durationInFrames={3870}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
