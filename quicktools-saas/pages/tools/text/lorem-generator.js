import { useState } from 'react';
import Layout from '../../../components/Layout';

const loremWords = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
  'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
  'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud',
  'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo',
  'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate',
  'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint',
  'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia',
  'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum', 'perspiciatis', 'unde',
  'omnis', 'iste', 'natus', 'error', 'voluptatem', 'accusantium', 'doloremque',
  'laudantium', 'totam', 'rem', 'aperiam', 'eaque', 'ipsa', 'quae', 'ab', 'illo',
  'inventore', 'veritatis', 'quasi', 'architecto', 'beatae', 'vitae', 'dicta',
];

function generateWord() {
  return loremWords[Math.floor(Math.random() * loremWords.length)];
}

function generateSentence(minWords = 5, maxWords = 15) {
  const numWords = Math.floor(Math.random() * (maxWords - minWords + 1)) + minWords;
  const words = [];
  for (let i = 0; i < numWords; i++) {
    words.push(generateWord());
  }
  words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
  return words.join(' ') + '.';
}

function generateParagraph(minSentences = 3, maxSentences = 7) {
  const numSentences = Math.floor(Math.random() * (maxSentences - minSentences + 1)) + minSentences;
  const sentences = [];
  for (let i = 0; i < numSentences; i++) {
    sentences.push(generateSentence());
  }
  return sentences.join(' ');
}

export default function LoremGenerator() {
  const [type, setType] = useState('paragraphs');
  const [count, setCount] = useState(3);
  const [result, setResult] = useState('');
  const [startWithLorem, setStartWithLorem] = useState(true);

  const generate = () => {
    let output = '';

    if (type === 'paragraphs') {
      const paragraphs = [];
      for (let i = 0; i < count; i++) {
        paragraphs.push(generateParagraph());
      }
      output = paragraphs.join('\n\n');
    } else if (type === 'sentences') {
      const sentences = [];
      for (let i = 0; i < count; i++) {
        sentences.push(generateSentence());
      }
      output = sentences.join(' ');
    } else if (type === 'words') {
      const words = [];
      for (let i = 0; i < count; i++) {
        words.push(generateWord());
      }
      output = words.join(' ');
    }

    if (startWithLorem && output.length > 0) {
      output = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. ' + output.slice(output.indexOf('.') + 2);
    }

    setResult(output);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            <span className="text-3xl">📜</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Lorem Ipsum Generator</h1>
          <p className="text-gray-600 mt-2">
            Generate placeholder text for your designs
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Generate
                </label>
                <div className="flex gap-2">
                  {['paragraphs', 'sentences', 'words'].map((t) => (
                    <button
                      key={t}
                      onClick={() => setType(t)}
                      className={`flex-1 py-2 px-4 rounded-lg border-2 transition-all capitalize ${
                        type === t
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Count
                </label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={count}
                  onChange={(e) => setCount(Math.max(1, Math.min(100, parseInt(e.target.value) || 1)))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="startWithLorem"
                checked={startWithLorem}
                onChange={(e) => setStartWithLorem(e.target.checked)}
                className="h-4 w-4 text-primary-600 rounded"
              />
              <label htmlFor="startWithLorem" className="ml-2 text-sm text-gray-700">
                Start with "Lorem ipsum dolor sit amet..."
              </label>
            </div>

            <button
              onClick={generate}
              className="w-full btn-primary"
            >
              Generate Lorem Ipsum
            </button>

            {result && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Generated Text
                </label>
                <div className="w-full max-h-96 overflow-auto p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <pre className="whitespace-pre-wrap font-sans text-gray-900">{result}</pre>
                </div>
                <div className="mt-4 flex gap-4">
                  <button
                    onClick={copyToClipboard}
                    className="btn-primary"
                  >
                    Copy to Clipboard
                  </button>
                  <button
                    onClick={() => setResult('')}
                    className="btn-secondary"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
