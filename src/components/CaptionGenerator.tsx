'use client';

import { useState } from 'react';
import { Loader2, Wand2, CheckCircle } from 'lucide-react';
import type { Caption } from '../types/caption.types';

interface CaptionGeneratorProps {
  videoFile: File | null;
  onCaptionsGenerated: (captions: Caption[]) => void;
}

export const CaptionGenerator: React.FC<CaptionGeneratorProps> = ({
  videoFile,
  onCaptionsGenerated
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  
  const generateCaptions = async () => {
    if (!videoFile) return;
    
    setIsGenerating(true);
    setProgress(0);
    setIsCompleted(false);
    
    try {
      const formData = new FormData();
      formData.append('file', videoFile);
      
      // Show setup progress
      setProgress(25);
      
      const response = await fetch('/api/transcribe', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('Failed to transcribe video');
      }
      
      setProgress(75);
      
      const result = await response.json();
      const captions = result.captions;
      
      setProgress(100);
      onCaptionsGenerated(captions);
      setIsCompleted(true);
      
    } catch (error) {
      console.error('Caption generation failed:', error);
      alert('Caption generation failed. Please try again.');
    } finally {
      setIsGenerating(false);
      setTimeout(() => {
        setProgress(0);
        setIsCompleted(false);
      }, 2000);
    }
  };
  
  return (
    <div className="space-y-4">
      <button
        onClick={generateCaptions}
        disabled={!videoFile || isGenerating}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isCompleted ? (
          <>
            <CheckCircle size={20} />
            Captions Generated!
          </>
        ) : isGenerating ? (
          <>
            <Loader2 className="animate-spin" size={20} />
            Generating... {progress}%
          </>
        ) : (
          <>
            <Wand2 size={20} />
            Auto-generate Captions
          </>
        )}
      </button>
      
      {isGenerating && (
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
      
      {isGenerating && (
        <div className="space-y-2">
          <p className="text-sm text-gray-600 text-center">
            This may take a few minutes for longer videos...
          </p>
          <p className="text-xs text-gray-500 text-center">
            Converting video to audio format and processing with AI...
          </p>
        </div>
      )}
    </div>
  );
};
