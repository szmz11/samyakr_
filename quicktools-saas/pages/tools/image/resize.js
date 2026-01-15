import { useState } from 'react';
import Layout from '../../../components/Layout';
import FileUpload, { DownloadButton } from '../../../components/FileUpload';

export default function ResizeImage() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [maintainAspectRatio, setMaintainAspectRatio] = useState(true);
  const [format, setFormat] = useState('png');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleFilesSelected = (newFiles) => {
    const selectedFile = newFiles[0];
    setFile(selectedFile);
    setResult(null);
    setError('');

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(selectedFile);
  };

  const handleResize = async () => {
    if (!file) {
      setError('Please select an image');
      return;
    }

    if (!width && !height) {
      setError('Please specify at least width or height');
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

      const response = await fetch('/api/tools/image-resize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: base64,
          width: width || null,
          height: height || null,
          maintainAspectRatio,
          format,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to resize image');
      }

      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <span className="text-3xl">🖼️</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Resize Image</h1>
          <p className="text-gray-600 mt-2">
            Change the dimensions of your images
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
                Supports JPG, PNG, WebP, GIF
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
                      {(file.size / 1024).toFixed(1)} KB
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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Width (px)
                  </label>
                  <input
                    type="number"
                    value={width}
                    onChange={(e) => setWidth(e.target.value)}
                    placeholder="e.g., 800"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Height (px)
                  </label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="e.g., 600"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="aspectRatio"
                  checked={maintainAspectRatio}
                  onChange={(e) => setMaintainAspectRatio(e.target.checked)}
                  className="h-4 w-4 text-primary-600 rounded"
                />
                <label htmlFor="aspectRatio" className="ml-2 text-sm text-gray-700">
                  Maintain aspect ratio
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Output Format
                </label>
                <div className="flex gap-4">
                  {['png', 'jpeg', 'webp'].map((f) => (
                    <button
                      key={f}
                      onClick={() => setFormat(f)}
                      className={`px-4 py-2 rounded-lg border-2 transition-all ${
                        format === f
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {f.toUpperCase()}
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
                onClick={handleResize}
                disabled={loading}
                className="w-full btn-primary disabled:opacity-50"
              >
                {loading ? 'Resizing...' : 'Resize Image'}
              </button>
            </div>
          )}

          {result && (
            <div className="mt-6 p-4 bg-green-50 rounded-lg">
              <div className="flex items-center text-green-700 mb-4">
                <svg className="w-6 h-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-medium">Image resized successfully!</span>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                {result.originalWidth}x{result.originalHeight} → {result.newWidth}x{result.newHeight}
              </p>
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
