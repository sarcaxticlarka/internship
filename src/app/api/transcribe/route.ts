import { NextRequest, NextResponse } from 'next/server';
import { LocalSTTService } from '../../../utils/sttService';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    console.log('Received file:', file.name, file.size, file.type);

    // Convert file to buffer
    const buffer = Buffer.from(await file.arrayBuffer());
    
    // Initialize STT service
    const sttService = new LocalSTTService();
    
    console.log('Starting transcription...');
    
    // Transcribe the audio
    const captions = await sttService.transcribeAudioFile(buffer, file.name);
    
    console.log('Transcription completed:', captions.length, 'captions');
    
    return NextResponse.json({ 
      captions,
      duration: captions.length > 0 ? captions[captions.length - 1].endInSeconds : 0
    });
    
  } catch (error) {
    console.error('Transcription error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to transcribe audio', 
        details: error.message 
      }, 
      { status: 500 }
    );
  }
}
