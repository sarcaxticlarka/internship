'use client';

import { useState } from 'react';
import type { CaptionPreset } from '../types/caption.types';

interface PresetSelectorProps {
  selectedPreset: string;
  onPresetChange: (preset: string) => void;
}

const presets: CaptionPreset[] = [
  {
    id: 'bottom-centered',
    name: 'Bottom Centered',
    description: 'Classic centered captions at the bottom'
  },
  {
    id: 'top-bar',
    name: 'Top Bar',
    description: 'Clean horizontal bar at the top'
  },
  {
    id: 'karaoke',
    name: 'Karaoke Style',
    description: 'Word-by-word highlighting effect'
  }
];

export const PresetSelector: React.FC<PresetSelectorProps> = ({ 
  selectedPreset, 
  onPresetChange 
}) => {
  return (
    <div className="space-y-3">
      {presets.map((preset) => (
        <div
          key={preset.id}
          className={`p-4 border rounded-lg cursor-pointer transition-colors ${
            selectedPreset === preset.id
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-200 hover:border-gray-300'
          }`}
          onClick={() => onPresetChange(preset.id)}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">{preset.name}</h3>
              <p className="text-sm text-gray-600">{preset.description}</p>
            </div>
            <div
              className={`w-4 h-4 rounded-full border-2 ${
                selectedPreset === preset.id
                  ? 'border-blue-500 bg-blue-500'
                  : 'border-gray-300'
              }`}
            >
              {selectedPreset === preset.id && (
                <div className="w-full h-full rounded-full bg-white scale-50" />
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
