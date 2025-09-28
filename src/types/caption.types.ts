export interface Caption {
  text: string;
  startInSeconds: number;
  endInSeconds: number;
}

export interface CaptionPreset {
  id: string;
  name: string;
  description: string;
}

export interface VideoWithCaptionsProps {
  videoSrc: string;
  captions: Caption[];
  preset: string;
}

export interface TranscriptionResult {
  captions: Caption[];
  duration: number;
  language?: string;
}
