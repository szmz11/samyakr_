import { useState } from 'react';
import Layout from '../../../components/Layout';
import FileUpload, { FileList, DownloadButton } from '../../../components/FileUpload';

export default function MergePDF() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleFilesSelected = (newFiles) => {
    setFiles(prev => [...prev, ...newFiles]);
    setResult(null);
    setError('');
  };

  const handleRemoveFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      setError('Please select at least 2 PDF files to merge');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      // Convert files to base64
      const pdfsBase64 = await Promise.all(
        files.map(file => new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            const base64 = reader.result.split(',')[1];
            resolve(base64);
          };
          reader.onerror = reject;
          reader.readAsDataURL(file);
        }))
      );

      const response = await fetch('/api/tools/pdf-merge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pdfs: pdfsBase64 }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to merge PDFs');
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
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
            <span className="text-3xl">📄</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Merge PDF Files</h1>
          <p className="text-gray-600 mt-2">
            Combine multiple PDF files into a single document
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <FileUpload
            accept=".pdf,application/pdf"
            multiple={true}
            maxSize={50 * 1024 * 1024}
            onFilesSelected={handleFilesSelected}
          >
            <div className="text-4xl mb-4">📄</div>
            <p className="text-lg font-medium text-gray-700">
              Drag & drop PDF files here
            </p>
            <p className="text-sm text-gray-500 mt-2">
              or click to browse (select multiple files)
            </p>
          </FileUpload>

          <FileList files={files} onRemove={handleRemoveFile} />

          {error && (
            <div className="mt-4 bg-red-50 text-red-600 p-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {files.length >= 2 && !result && (
            <div className="mt-6">
              <button
                onClick={handleMerge}
                disabled={loading}
                className="w-full btn-primary disabled:opacity-50"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Merging...
                  </span>
                ) : (
                  `Merge ${files.length} PDF Files`
                )}
              </button>
            </div>
          )}

          {result && (
            <div className="mt-6 p-4 bg-green-50 rounded-lg">
              <div className="flex items-center text-green-700 mb-4">
                <svg className="w-6 h-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-medium">PDFs merged successfully!</span>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Combined {files.length} files into {result.pageCount} pages
              </p>
              <DownloadButton
                data={result.data}
                filename={result.filename}
                mimeType="application/pdf"
              />
            </div>
          )}
        </div>

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Files are processed securely and deleted immediately after processing.</p>
        </div>
      </div>
    </Layout>
  );
}
