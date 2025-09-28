import { installWhisperCpp, downloadWhisperModel, transcribe } from '@remotion/install-whisper-cpp';
import { convertToCaptions } from '@remotion/captions';
import path from 'path';
import fs from 'fs';
import type { Caption } from '../types/caption.types';

const whisperPath = path.join(process.cwd(), 'whisper-cpp');

export class LocalSTTService {
  private isSetup = false;
  
  async setupWhisper() {
    if (this.isSetup) return;
    
    try {
      // Ensure the whisper directory exists
      if (!fs.existsSync(whisperPath)) {
        fs.mkdirSync(whisperPath, { recursive: true });
      }
      
      console.log('Installing Whisper.cpp to:', whisperPath);
      
      // Install Whisper.cpp
      await installWhisperCpp({ 
        folder: whisperPath,
        version: 'v1.5.4'
      });
      
      console.log('Downloading Whisper model...');
      
      // Download model (base model for balance of speed/accuracy)
      await downloadWhisperModel({
        folder: whisperPath,
        model: 'base'
      });
      
      this.isSetup = true;
      console.log('Whisper setup completed successfully');
    } catch (error) {
      console.error('Failed to setup Whisper:', error);
      throw new Error(`Failed to setup Whisper.cpp: ${error.message}`);
    }
  }
  
  async transcribeVideo(videoPath: string): Promise<Caption[]> {
    await this.setupWhisper();
    
    try {
      const transcription = await transcribe({
        inputPath: videoPath,
        whisperPath: whisperPath,
        model: 'base',
        tokenLevelTimestamps: true
      });
      
      return convertToCaptions(transcription);
    } catch (error) {
      console.error('Transcription failed:', error);
      throw new Error('Failed to transcribe video');
    }
  }
  
  async transcribeAudioFile(audioBuffer: Buffer, filename: string): Promise<Caption[]> {
    await this.setupWhisper();
    
    // Create temporary file
    const tempDir = path.join(process.cwd(), 'temp');
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }
    
    const tempPath = path.join(tempDir, filename);
    fs.writeFileSync(tempPath, audioBuffer);
    
    try {
      const transcription = await transcribe({
        inputPath: tempPath,
        whisperPath: whisperPath,
        model: 'base',
        tokenLevelTimestamps: true
      });
      
      return convertToCaptions(transcription);
    } finally {
      // Clean up temporary file
      if (fs.existsSync(tempPath)) {
        fs.unlinkSync(tempPath);
      }
    }
  }
}
