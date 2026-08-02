import React, { useState, useEffect } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';

interface SvgPreviewProps {
  url: string;
}

export const SvgPreview: React.FC<SvgPreviewProps> = ({ url }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
  }, [url]);

  return (
    <div className="relative w-full h-full min-h-[300px] flex items-center justify-center bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg overflow-auto">
      {loading && !error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/50 dark:bg-black/50 z-10 backdrop-blur-sm">
          <Loader2 className="w-8 h-8 animate-spin text-blue-500 mb-2" />
          <span className="text-sm text-gray-500 dark:text-gray-400">Rendering preview...</span>
        </div>
      )}
      
      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white dark:bg-gray-900 z-10 p-6 text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-1">Failed to load preview</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm">
            There was an error generating the SVG from the API. Check the username or if the API server is running.
          </p>
        </div>
      )}

      <img
        src={url}
        alt="GitProfileX Preview"
        className={`max-w-full transition-opacity duration-300 ${loading ? 'opacity-0' : 'opacity-100'} ${error ? 'hidden' : 'block'}`}
        onLoad={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setError(true);
        }}
      />
    </div>
  );
};
