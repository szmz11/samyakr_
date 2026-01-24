import React from 'react';
import { Composition } from 'remotion';
import { MacOSTerminal } from './MacOSTerminal';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MacOSTerminal"
        component={MacOSTerminal}
        durationInFrames={150}
        fps={30}
        width={1280}
        height={1000}
      />
    </>
  );
};
