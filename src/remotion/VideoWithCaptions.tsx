import { AbsoluteFill, Video, useVideoConfig } from 'remotion';
import { BottomCentered } from './presets/BottomCentered';
import { TopBar } from './presets/TopBar';
import { Karaoke } from './presets/Karaoke';
import type { VideoWithCaptionsProps } from '../types/caption.types';

export const VideoWithCaptions: React.FC<VideoWithCaptionsProps> = ({ 
  videoSrc, 
  captions, 
  preset 
}) => {
  const { width, height } = useVideoConfig();
  
  const renderPreset = () => {
    switch (preset) {
      case 'top-bar':
        return <TopBar captions={captions} />;
      case 'karaoke':
        return <Karaoke captions={captions} />;
      case 'bottom-centered':
      default:
        return <BottomCentered captions={captions} />;
    }
  };
  
  return (
    <AbsoluteFill>
      <Video
        src={videoSrc}
        style={{
          width,
          height,
          objectFit: 'cover'
        }}
      />
      {renderPreset()}
    </AbsoluteFill>
  );
};
