import { useState } from 'react';
import Layout from '../../../components/Layout';
import FileUpload, { DownloadButton } from '../../../components/FileUpload';

export default function CompressImage() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [quality, setQuality] = useState('medium');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleFilesSelected = (newFiles) => {
    const selectedFile = newFiles[0];
    setFile(selectedFile);
    setResult(null);
    setError('');

    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(selectedFile);
  };

  const handleCompress = async () => {
    if (!file) {
      setError('Please select an image');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      const response = await fetch('/api/tools/image-compress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: base64, quality }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to compress image');
      }

      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <span className="text-3xl">🗜️</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Compress Image</h1>
          <p className="text-gray-600 mt-2">
            Reduce image file size for faster loading
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          {!file ? (
            <FileUpload
              accept="image/*"
              multiple={false}
              maxSize={50 * 1024 * 1024}
              onFilesSelected={handleFilesSelected}
            >
              <div className="text-4xl mb-4">🖼️</div>
              <p className="text-lg font-medium text-gray-700">
                Drag & drop an image here
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Supports JPG, PNG, WebP
              </p>
            </FileUpload>
          ) : (
            <div className="space-y-6">
              <div className="flex items-start justify-between bg-gray-50 rounded-lg p-4">
                <div className="flex items-center">
                  {preview && (
                    <img
                      src={preview}
                      alt="Preview"
                      className="w-20 h-20 object-cover rounded mr-4"
                    />
                  )}
                  <div>
                    <p className="font-medium text-gray-700">{file.name}</p>
                    <p className="text-sm text-gray-500">
                      {formatSize(file.size)}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setFile(null);
                    setPreview(null);
                    setResult(null);
                  }}
                  className="text-red-500 hover:text-red-700"
                >
                  Remove
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Compression Level
                </label>
                <div className="grid grid-cols-3 gap-4">
                  {['low', 'medium', 'high'].map((level) => (
                    <button
                      key={level}
                      onClick={() => setQuality(level)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        quality === level
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-medium text-gray-900 capitalize">{level}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {level === 'low' && 'Best quality'}
                        {level === 'medium' && 'Balanced'}
                        {level === 'high' && 'Smallest size'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-4 bg-red-50 text-red-600 p-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {file && !result && (
            <div className="mt-6">
              <button
                onClick={handleCompress}
                disabled={loading}
                className="w-full btn-primary disabled:opacity-50"
              >
                {loading ? 'Compressing...' : 'Compress Image'}
              </button>
            </div>
          )}

          {result && (
            <div className="mt-6 p-4 bg-green-50 rounded-lg">
              <div className="flex items-center text-green-700 mb-4">
                <svg className="w-6 h-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-medium">Image compressed successfully!</span>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                <div>
                  <div className="text-sm text-gray-500">Original</div>
                  <div className="font-semibold text-gray-900">{formatSize(result.originalSize)}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Compressed</div>
                  <div className="font-semibold text-gray-900">{formatSize(result.compressedSize)}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Saved</div>
                  <div className="font-semibold text-green-600">{result.compressionRatio}%</div>
                </div>
              </div>

              <DownloadButton
                data={result.data}
                filename={result.filename}
                mimeType={`image/${result.format}`}
              />
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
