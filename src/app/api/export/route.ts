import { NextRequest, NextResponse } from 'next/server';
import { renderMedia } from '@remotion/renderer';
import { bundle } from '@remotion/bundler';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const { videoSrc, captions, preset } = await request.json();
    
    if (!videoSrc || !captions || !preset) {
      return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 });
    }

    // Bundle the Remotion composition
    const bundleLocation = await bundle({
      entryPoint: path.resolve('./src/remotion/index.ts'),
      webpackOverride: (config) => config,
    });

    // Render the video
    const outputPath = path.join(process.cwd(), 'out', `video-${Date.now()}.mp4`);
    
    await renderMedia({
      composition: {
        id: 'VideoWithCaptions',
        width: 1920,
        height: 1080,
        fps: 60,
        durationInFrames: 1800, // 30 seconds
        defaultProps: {
          videoSrc,
          captions,
          preset
        }
      },
      serveUrl: bundleLocation,
      codec: 'h264',
      outputLocation: outputPath,
      inputProps: {
        videoSrc,
        captions,
        preset
      }
    });

    // Return the file path (in production, you'd want to upload to cloud storage)
    return NextResponse.json({ 
      success: true, 
      outputPath: outputPath,
      message: 'Video rendered successfully'
    });
    
  } catch (error) {
    console.error('Export error:', error);
    return NextResponse.json(
      { error: 'Failed to export video' }, 
      { status: 500 }
    );
  }
}
