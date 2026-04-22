import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileAudio, Loader2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface AudioUploadProps {
  onFileSelect: (file: File) => void;
  isLoading: boolean;
}

export function AudioUpload({ onFileSelect, isLoading }: AudioUploadProps) {
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      if (file.size > 20 * 1024 * 1024) { // 20MB limit
        setError("File size exceeds 20MB. Please upload a smaller audio file.");
        return;
      }
      setError(null);
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'audio/*': ['.mp3', '.wav', '.m4a', '.aac']
    },
    multiple: false,
    disabled: isLoading
  });

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        {...getRootProps()}
        className={cn(
          "relative group cursor-pointer rounded-3xl border-2 border-dashed p-12 transition-all duration-300 ease-in-out",
          isDragActive ? "border-blue-500 bg-blue-50" : "border-slate-200 hover:border-slate-300 bg-white",
          isLoading && "opacity-50 cursor-not-allowed pointer-events-none"
        )}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className={cn(
            "p-6 rounded-full transition-colors duration-300",
            isDragActive ? "bg-blue-100 text-blue-600" : "bg-slate-50 text-slate-400 group-hover:text-slate-500"
          )}>
            {isLoading ? (
              <Loader2 className="w-10 h-10 animate-spin" />
            ) : isDragActive ? (
              <Upload className="w-10 h-10" />
            ) : (
              <FileAudio className="w-10 h-10" />
            )}
          </div>
          
          <div className="text-center">
            <h3 className="text-xl font-semibold text-slate-800">
              {isLoading ? "Analyzing Speech Patterns..." : "Upload Sales Call"}
            </h3>
            <p className="mt-1 text-slate-500 text-sm">
              Drag & drop audio files (MP3, WAV) up to 20MB
            </p>
          </div>
        </div>
      </div>
      {error && <p className="mt-4 text-center text-red-500 text-sm font-medium">{error}</p>}
    </div>
  );
}
