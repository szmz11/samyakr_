import { useState } from 'react';
import Layout from '../../../components/Layout';

export default function CaseConverter() {
  const [text, setText] = useState('');
  const [result, setResult] = useState('');

  const conversions = [
    {
      name: 'UPPERCASE',
      description: 'ALL CAPS',
      convert: (t) => t.toUpperCase(),
    },
    {
      name: 'lowercase',
      description: 'all small',
      convert: (t) => t.toLowerCase(),
    },
    {
      name: 'Title Case',
      description: 'First Letter Capitalized',
      convert: (t) => t.toLowerCase().replace(/\b\w/g, c => c.toUpperCase()),
    },
    {
      name: 'Sentence case',
      description: 'First letter of sentence capitalized',
      convert: (t) => {
        return t.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase());
      },
    },
    {
      name: 'aLtErNaTiNg',
      description: 'Alternating caps',
      convert: (t) => {
        let result = '';
        let upper = true;
        for (const char of t) {
          if (/[a-zA-Z]/.test(char)) {
            result += upper ? char.toUpperCase() : char.toLowerCase();
            upper = !upper;
          } else {
            result += char;
          }
        }
        return result;
      },
    },
    {
      name: 'InVeRsE cAsE',
      description: 'Swap uppercase and lowercase',
      convert: (t) => {
        return t.split('').map(c => {
          if (c === c.toUpperCase()) return c.toLowerCase();
          return c.toUpperCase();
        }).join('');
      },
    },
  ];

  const handleConvert = (convertFn) => {
    setResult(convertFn(text));
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result || text);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            <span className="text-3xl">🔤</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Case Converter</h1>
          <p className="text-gray-600 mt-2">
            Transform your text to different cases
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Input Text
              </label>
              <textarea
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  setResult('');
                }}
                placeholder="Type or paste your text here..."
                className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Choose Conversion
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {conversions.map((conv, index) => (
                  <button
                    key={index}
                    onClick={() => handleConvert(conv.convert)}
                    className="p-3 rounded-lg border-2 border-gray-200 hover:border-primary-500 hover:bg-primary-50 transition-all text-left"
                  >
                    <div className="font-medium text-gray-900">{conv.name}</div>
                    <div className="text-xs text-gray-500 mt-1">{conv.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {result && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Result
                </label>
                <div className="w-full min-h-32 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <pre className="whitespace-pre-wrap font-sans text-gray-900">{result}</pre>
                </div>
              </div>
            )}

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setText('');
                  setResult('');
                }}
                className="btn-secondary"
              >
                Clear
              </button>
              <button
                onClick={copyToClipboard}
                disabled={!result && !text}
                className="btn-primary disabled:opacity-50"
              >
                Copy Result
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
