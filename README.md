# Video Captioning Studio

A Next.js application that automatically generates captions for videos using Remotion and local Whisper.cpp speech-to-text, with support for Hinglish text and multiple caption presets.

## Features

- 🎥 **Video Upload**: Support for MP4, MOV, AVI, and WebM files
- 🤖 **AI Captions**: Automatic speech-to-text using local Whisper.cpp
- 🌐 **Hinglish Support**: Proper rendering of Hindi and English mixed text
- 🎨 **Multiple Presets**: Bottom Centered, Top Bar, and Karaoke styles
- 👀 **Live Preview**: Real-time preview with Remotion Player
- 📱 **Responsive Design**: Works on desktop and mobile devices

## Technology Stack

- **Next.js 15**: React framework with App Router
- **Remotion 4**: Video rendering and composition
- **Whisper.cpp**: Local speech-to-text processing
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **Google Fonts**: Noto Sans for Hinglish support

## Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm
- FFmpeg (for video processing)

## Installation

1. **Clone and install dependencies:**
   ```bash
   cd project
   pnpm install
   ```

2. **Install FFmpeg** (required for video processing):
   
   **macOS:**
   ```bash
   brew install ffmpeg
   ```
   
   **Ubuntu/Debian:**
   ```bash
   sudo apt update
   sudo apt install ffmpeg
   ```
   
   **Windows:**
   Download from [ffmpeg.org](https://ffmpeg.org/download.html)

3. **Start the development server:**
   ```bash
   pnpm dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

1. **Upload Video**: Drag and drop or click to select a video file
2. **Generate Captions**: Click "Auto-generate Captions" to process the video with Whisper
3. **Select Style**: Choose from Bottom Centered, Top Bar, or Karaoke presets
4. **Preview**: See your video with captions in real-time
5. **Export**: Download the final video with captions (coming soon)

## Caption Presets

### Bottom Centered
Classic centered captions at the bottom with a semi-transparent background and blur effect.

### Top Bar
Clean horizontal bar at the top of the video with a subtle border.

### Karaoke Style
Word-by-word highlighting effect that progresses through the text as the video plays.

## Development

### Remotion Studio
To open the Remotion studio for development:
```bash
pnpm remotion
```

### Rendering Videos
To render a video with captions:
```bash
pnpm render VideoWithCaptions out/video.mp4 --props='{"videoSrc": "path/to/video.mp4", "captions": [...], "preset": "bottom-centered"}'
```

## Project Structure

```
src/
├── app/
│   ├── api/transcribe/     # API route for video processing
│   ├── globals.css         # Global styles with Hinglish fonts
│   └── page.tsx           # Main application page
├── components/
│   ├── VideoUploader.tsx  # File upload component
│   ├── CaptionGenerator.tsx # Caption generation UI
│   ├── PresetSelector.tsx # Caption style selector
│   └── VideoPreview.tsx   # Remotion player preview
├── remotion/
│   ├── presets/           # Caption preset components
│   ├── VideoWithCaptions.tsx # Main video composition
│   └── Root.tsx          # Remotion root configuration
├── types/
│   └── caption.types.ts   # TypeScript type definitions
└── utils/
    ├── sttService.ts      # Whisper.cpp integration
    └── fontLoader.ts      # Hinglish font utilities
```

## API Endpoints

### POST /api/transcribe
Processes uploaded video files and returns captions.

**Request:**
- `file`: Video file (multipart/form-data)

**Response:**
```json
{
  "captions": [
    {
      "text": "Hello world",
      "startInSeconds": 0.0,
      "endInSeconds": 2.5
    }
  ],
  "duration": 30.0
}
```

## Performance Notes

- First-time setup downloads Whisper.cpp and models (~500MB)
- Processing time depends on video length and hardware
- Large videos (>100MB) may take several minutes to process
- Generated captions are cached in memory during the session

## Troubleshooting

### Whisper Setup Issues
If Whisper.cpp fails to install:
1. Ensure you have sufficient disk space (~1GB)
2. Check your internet connection
3. Try running with administrator/sudo privileges

### Video Processing Errors
- Ensure FFmpeg is installed and accessible
- Check video file format compatibility
- Verify file size is under 100MB limit

### Font Rendering Issues
- Clear browser cache to reload fonts
- Check internet connection for Google Fonts
- Verify Hinglish text is properly encoded

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For issues and questions:
- Check the troubleshooting section above
- Open an issue on GitHub
- Review Remotion documentation at [remotion.dev](https://remotion.dev)