import { useState, useCallback } from 'react';

export default function FileUpload({
  accept,
  multiple = false,
  maxSize = 10 * 1024 * 1024, // 10MB default
  onFilesSelected,
  children,
}) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    processFiles(files);
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleFileInput = useCallback((e) => {
    const files = Array.from(e.target.files);
    processFiles(files);
    // Reset input so same file can be selected again
    e.target.value = '';
  }, []);

  const processFiles = (files) => {
    const validFiles = files.filter(file => {
      // Check file size
      if (file.size > maxSize) {
        alert(`File ${file.name} exceeds maximum size of ${Math.round(maxSize / 1024 / 1024)}MB`);
        return false;
      }
      return true;
    });

    if (validFiles.length > 0) {
      if (multiple) {
        onFilesSelected(validFiles);
      } else {
        onFilesSelected([validFiles[0]]);
      }
    }
  };

  return (
    <div
      className={`upload-zone ${isDragOver ? 'dragover' : ''}`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <input
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleFileInput}
        className="hidden"
        id="file-input"
      />
      <label htmlFor="file-input" className="cursor-pointer">
        {children || (
          <>
            <div className="text-4xl mb-4">📁</div>
            <p className="text-lg font-medium text-gray-700">
              Drag & drop files here
            </p>
            <p className="text-sm text-gray-500 mt-2">
              or click to browse
            </p>
          </>
        )}
      </label>
    </div>
  );
}

export function FileList({ files, onRemove }) {
  if (!files || files.length === 0) return null;

  return (
    <div className="mt-4 space-y-2">
      {files.map((file, index) => (
        <div
          key={index}
          className="flex items-center justify-between bg-gray-50 rounded-lg p-3"
        >
          <div className="flex items-center">
            <span className="text-2xl mr-3">
              {file.type?.includes('pdf') ? '📄' : '🖼️'}
            </span>
            <div>
              <p className="text-sm font-medium text-gray-700 truncate max-w-xs">
                {file.name}
              </p>
              <p className="text-xs text-gray-500">
                {(file.size / 1024).toFixed(1)} KB
              </p>
            </div>
          </div>
          {onRemove && (
            <button
              onClick={() => onRemove(index)}
              className="text-red-500 hover:text-red-700 p-1"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export function DownloadButton({ data, filename, mimeType = 'application/octet-stream' }) {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = `data:${mimeType};base64,${data}`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button
      onClick={handleDownload}
      className="btn-primary flex items-center justify-center"
    >
      <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
      Download {filename}
    </button>
  );
}
