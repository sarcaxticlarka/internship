import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { hinglishFontStyle } from '../../utils/fontLoader';
import type { Caption } from '../../types/caption.types';

interface TopBarProps {
  captions: Caption[];
}

export const TopBar: React.FC<TopBarProps> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const time = frame / fps;
  
  const currentCaption = captions.find(
    caption => time >= caption.startInSeconds && time <= caption.endInSeconds
  );
  
  if (!currentCaption) return null;
  
  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: width,
          backgroundColor: 'rgba(0, 0, 0, 0.9)',
          padding: '16px',
          textAlign: 'center',
          ...hinglishFontStyle,
          fontSize: '22px',
          color: 'white',
          fontWeight: '500',
          borderBottom: '2px solid #ffffff20',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)'
        }}
      >
        {currentCaption.text}
      </div>
    </AbsoluteFill>
  );
};
