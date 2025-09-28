'use client';

import { useState, useEffect } from 'react';
import type { Caption } from '../types/caption.types';

interface VideoPreviewProps {
  videoSrc: string;
  captions: Caption[];
  preset: string;
}

export const VideoPreview: React.FC<VideoPreviewProps> = ({ 
  videoSrc, 
  captions, 
  preset 
}) => {
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = document.getElementById('preview-video') as HTMLVideoElement;
    if (!video) return;

    const handleTimeUpdate = () => setCurrentTime(video.currentTime);
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
    };
  }, [videoSrc]);

  const getCurrentCaption = () => {
    return captions.find(
      caption => currentTime >= caption.startInSeconds && currentTime <= caption.endInSeconds
    );
  };

  const renderCaption = () => {
    const currentCaption = getCurrentCaption();
    if (!currentCaption) return null;

    const baseStyle = {
      position: 'absolute' as const,
      color: 'white',
      textAlign: 'center' as const,
      maxWidth: '90%',
      left: '50%',
      transform: 'translateX(-50%)',
      fontFamily: '"Noto Sans", "Noto Sans Devanagari", sans-serif',
      fontWeight: '600',
      lineHeight: 1.4,
      textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
      fontSize: '24px'
    };

    switch (preset) {
      case 'top-bar':
        return (
          <div
            style={{
              ...baseStyle,
              top: '20px',
              width: '100%',
              backgroundColor: 'rgba(0, 0, 0, 0.9)',
              padding: '16px',
              borderBottom: '2px solid #ffffff20',
              fontSize: '22px'
            }}
          >
            {currentCaption.text}
          </div>
        );
      
      case 'karaoke':
        const words = currentCaption.text.split(' ');
        const progress = (currentTime - currentCaption.startInSeconds) / 
                       (currentCaption.endInSeconds - currentCaption.startInSeconds);
        const wordsToHighlight = Math.floor(progress * words.length);
        
        return (
          <div
            style={{
              ...baseStyle,
              bottom: '15%',
              fontSize: '28px',
              fontWeight: '700'
            }}
          >
            {words.map((word, index) => (
              <span
                key={index}
                style={{
                  color: index < wordsToHighlight ? '#FFD700' : 'white',
                  marginRight: '8px',
                  display: 'inline-block'
                }}
              >
                {word}
              </span>
            ))}
          </div>
        );
      
      case 'bottom-centered':
      default:
        return (
          <div
            style={{
              ...baseStyle,
              bottom: '10%',
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              padding: '12px 24px',
              borderRadius: '8px',
              backdropFilter: 'blur(4px)',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)'
            }}
          >
            {currentCaption.text}
          </div>
        );
    }
  };

  if (!videoSrc) {
    return (
      <div className="w-full aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
        <p className="text-gray-500">Upload a video to see preview</p>
      </div>
    );
  }

  return (
    <div className="w-full relative">
      <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
        <video
          id="preview-video"
          src={videoSrc}
          controls
          className="w-full h-full object-cover"
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        />
        {renderCaption()}
      </div>
      
      {captions.length > 0 && (
        <div className="mt-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm text-gray-600">Timeline:</span>
            <span className="text-sm font-mono">
              {Math.floor(currentTime / 60)}:{(currentTime % 60).toFixed(1).padStart(4, '0')}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-100"
              style={{ 
                width: `${captions.length > 0 ? (currentTime / captions[captions.length - 1].endInSeconds) * 100 : 0}%` 
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};