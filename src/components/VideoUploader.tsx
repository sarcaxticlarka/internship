'use client';

import { useDropzone } from 'react-dropzone';
import { Upload } from 'lucide-react';

interface VideoUploaderProps {
  onVideoUpload: (file: File) => void;
}

export const VideoUploader: React.FC<VideoUploaderProps> = ({ onVideoUpload }) => {
  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    accept: {
      'video/mp4': ['.mp4'],
      'video/mov': ['.mov'],
      'video/avi': ['.avi'],
      'video/webm': ['.webm']
    },
    onDrop: (acceptedFiles, rejectedFiles) => {
      console.log('Files dropped:', acceptedFiles);
      console.log('Rejected files:', rejectedFiles);
      
      if (acceptedFiles.length > 0) {
        console.log('Selected file:', acceptedFiles[0].name, acceptedFiles[0].size);
        onVideoUpload(acceptedFiles[0]);
      }
      
      if (rejectedFiles.length > 0) {
        console.error('File rejected:', rejectedFiles[0].errors);
        alert(`File rejected: ${rejectedFiles[0].errors.map(e => e.message).join(', ')}`);
      }
    },
    multiple: false,
    maxSize: 100 * 1024 * 1024, // 100MB
    onDropAccepted: (files) => {
      console.log('File accepted:', files[0]);
    },
    onDropRejected: (fileRejections) => {
      console.error('File rejected:', fileRejections);
    }
  });
  
  return (
    <div className="space-y-2">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          isDragActive 
            ? 'border-blue-500 bg-blue-50' 
            : 'border-gray-300 hover:border-gray-400'
        }`}
      >
        <input {...getInputProps()} />
        <Upload className="mx-auto mb-4 text-gray-400" size={48} />
        <p className="text-lg font-medium text-gray-700">
          {isDragActive ? 'Drop your video here...' : 'Drag & drop video or click to select'}
        </p>
        <p className="text-sm text-gray-500 mt-2">
          Supports MP4, MOV, AVI, WebM files up to 100MB
        </p>
      </div>
      
      {fileRejections.length > 0 && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-800">
            <strong>Error:</strong> {fileRejections[0].errors.map(e => e.message).join(', ')}
          </p>
        </div>
      )}
    </div>
  );
};
