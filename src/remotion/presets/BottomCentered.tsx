import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { hinglishFontStyle } from '../../utils/fontLoader';
import type { Caption } from '../../types/caption.types';

interface BottomCenteredProps {
  captions: Caption[];
}

export const BottomCentered: React.FC<BottomCenteredProps> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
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
          bottom: '10%',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          padding: '12px 24px',
          borderRadius: '8px',
          maxWidth: '80%',
          textAlign: 'center',
          ...hinglishFontStyle,
          fontSize: '24px',
          color: 'white',
          fontWeight: '600',
          lineHeight: 1.4,
          backdropFilter: 'blur(4px)',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)'
        }}
      >
        {currentCaption.text}
      </div>
    </AbsoluteFill>
  );
};
