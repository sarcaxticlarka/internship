'use client';

import { useState, useEffect } from 'react';
import { VideoUploader } from '../components/VideoUploader';
import { CaptionGenerator } from '../components/CaptionGenerator';
import { PresetSelector } from '../components/PresetSelector';
import { VideoPreview } from '../components/VideoPreview';
import { loadHinglishFonts } from '../utils/fontLoader';
import { demoCaptions } from '../data/demo-captions';
import type { Caption } from '../types/caption.types';

export default function Home() {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [captions, setCaptions] = useState<Caption[]>([]);
  const [selectedPreset, setSelectedPreset] = useState('bottom-centered');
  const [videoSrc, setVideoSrc] = useState<string>('');
  
  useEffect(() => {
    loadHinglishFonts();
  }, []);
  
  useEffect(() => {
    if (videoFile) {
      console.log('Video file set:', videoFile.name, videoFile.size, videoFile.type);
      const url = URL.createObjectURL(videoFile);
      setVideoSrc(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [videoFile]);
  
  const handleExportVideo = async () => {
    if (!videoSrc || captions.length === 0) return;
    
    try {
      const response = await fetch('/api/export', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          videoSrc,
          captions,
          preset: selectedPreset
        }),
      });
      
      if (response.ok) {
        const result = await response.json();
        alert('Video exported successfully! Check the console for the file path.');
        console.log('Exported video:', result.outputPath);
      } else {
        throw new Error('Export failed');
      }
    } catch (error) {
      console.error('Export error:', error);
      alert('Failed to export video. Please try again.');
    }
  };
  
  const handleExportSRT = () => {
    if (captions.length === 0) return;
    
    const srtContent = captions.map((caption, index) => {
      const startTime = formatSRTTime(caption.startInSeconds);
      const endTime = formatSRTTime(caption.endInSeconds);
      
      return `${index + 1}\n${startTime} --> ${endTime}\n${caption.text}\n`;
    }).join('\n');
    
    const blob = new Blob([srtContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'captions.srt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  
  const formatSRTTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    const milliseconds = Math.floor((seconds % 1) * 1000);
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')},${milliseconds.toString().padStart(3, '0')}`;
  };
  
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Video Captioning Studio
          </h1>
          <p className="text-lg text-gray-600">
            Upload your video, generate captions with AI, and apply beautiful presets
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Controls */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold">1</span>
                Upload Video
              </h2>
              <VideoUploader onVideoUpload={setVideoFile} />
              {videoFile && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-800">
                    <strong>Selected:</strong> {videoFile.name} ({(videoFile.size / 1024 / 1024).toFixed(1)} MB)
                  </p>
                  <p className="text-xs text-green-600 mt-1">
                    Type: {videoFile.type} | Size: {videoFile.size} bytes
                  </p>
                </div>
              )}
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold">2</span>
                Generate Captions
              </h2>
              <CaptionGenerator 
                videoFile={videoFile}
                onCaptionsGenerated={setCaptions}
              />
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-2">Or try with demo captions:</p>
                <button
                  onClick={() => setCaptions(demoCaptions)}
                  className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Load Demo Captions
                </button>
                <p className="text-xs text-gray-500 mt-2">
                  Note: Real transcription requires FFmpeg. Install with: <code className="bg-gray-100 px-1 rounded">brew install ffmpeg</code>
                </p>
              </div>
              {captions.length > 0 && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-800">
                    <strong>Generated:</strong> {captions.length} caption segments
                  </p>
                </div>
              )}
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold">3</span>
                Select Caption Style
              </h2>
              <PresetSelector 
                selectedPreset={selectedPreset}
                onPresetChange={setSelectedPreset}
              />
            </div>
          </div>
          
          {/* Right Panel - Preview */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4">Live Preview</h2>
            <VideoPreview 
              videoSrc={videoSrc}
              captions={captions}
              preset={selectedPreset}
            />
            
            {captions.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-medium mb-3">Caption Timeline</h3>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {captions.map((caption, index) => (
                    <div key={index} className="p-2 bg-gray-50 rounded text-sm">
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>{caption.startInSeconds.toFixed(1)}s</span>
                        <span>{caption.endInSeconds.toFixed(1)}s</span>
                      </div>
                      <p className="text-gray-800">{caption.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Export Section */}
        {captions.length > 0 && (
          <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4">Export Options</h2>
            <div className="flex gap-4">
              <button 
                onClick={handleExportVideo}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Download Video with Captions
              </button>
              <button 
                onClick={handleExportSRT}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Export Captions (SRT)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}