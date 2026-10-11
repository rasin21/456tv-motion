import React from 'react';
import {Composition} from 'remotion';
import {PremiumDemo} from './PremiumDemo';
import {demos} from './catalog';

export const RemotionRoot: React.FC = () => (
  <>
    {demos.map((demo) => (
      <Composition
        key={demo.id}
        id={`Motion-${demo.id.replace(/[^a-zA-Z0-9-]/g, '-')}`}
        component={PremiumDemo}
        defaultProps={{demo}}
        durationInFrames={demo.duration}
        fps={30}
        width={demo.vertical ? 1080 : 1280}
        height={demo.vertical ? 1920 : 720}
      />
    ))}
  </>
);
