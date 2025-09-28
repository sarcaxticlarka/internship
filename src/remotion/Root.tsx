import { Composition } from 'remotion';
import { VideoWithCaptions } from './VideoWithCaptions';
import type { Caption } from '../types/caption.types';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VideoWithCaptions"
        component={VideoWithCaptions}
        durationInFrames={1800} // 30 seconds at 60fps
        fps={60}
        width={1920}
        height={1080}
        defaultProps={{
          videoSrc: '',
          captions: [] as Caption[],
          preset: 'bottom-centered'
        }}
      />
    </>
  );
};
