import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { hinglishFontStyle } from '../../utils/fontLoader';
import type { Caption } from '../../types/caption.types';

interface KaraokeProps {
  captions: Caption[];
}

export const Karaoke: React.FC<KaraokeProps> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  
  const currentCaption = captions.find(
    caption => time >= caption.startInSeconds && time <= caption.endInSeconds
  );
  
  if (!currentCaption) return null;
  
  const progress = interpolate(
    time,
    [currentCaption.startInSeconds, currentCaption.endInSeconds],
    [0, 1],
    { extrapolateRight: 'clamp' }
  );
  
  const words = currentCaption.text.split(' ');
  const wordsToHighlight = Math.floor(progress * words.length);
  
  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          left: '50%',
          transform: 'translateX(-50%)',
          textAlign: 'center',
          maxWidth: '90%',
          ...hinglishFontStyle,
          fontSize: '28px',
          fontWeight: '700',
          lineHeight: 1.3
        }}
      >
        {words.map((word, index) => (
          <span
            key={index}
            style={{
              color: index < wordsToHighlight ? '#FFD700' : 'white',
              textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
              marginRight: '8px',
              transition: 'color 0.1s ease-in-out',
              display: 'inline-block'
            }}
          >
            {word}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
