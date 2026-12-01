import React from 'react';
import {Composition} from 'remotion';
import {Reel1, Reel2, Reel3, Reel4} from './reels';

const base = {fps: 30, width: 1080, height: 1920};

export const Root: React.FC = () => (
  <>
    <Composition id="reel-1" component={Reel1} durationInFrames={405} defaultProps={{withIngredients: true}} {...base} />
    <Composition id="reel-1-zonder-ingredienten" component={Reel1} durationInFrames={315} defaultProps={{withIngredients: false}} {...base} />
    <Composition id="reel-2" component={Reel2} durationInFrames={390} {...base} />
    <Composition id="reel-3" component={Reel3} durationInFrames={450} {...base} />
    <Composition id="reel-4" component={Reel4} durationInFrames={450} {...base} />
  </>
);
