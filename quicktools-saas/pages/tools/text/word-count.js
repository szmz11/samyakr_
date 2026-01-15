import { useState, useEffect } from 'react';
import Layout from '../../../components/Layout';

export default function WordCount() {
  const [text, setText] = useState('');
  const [stats, setStats] = useState({
    characters: 0,
    charactersNoSpaces: 0,
    words: 0,
    sentences: 0,
    paragraphs: 0,
    readingTime: 0,
    speakingTime: 0,
  });

  useEffect(() => {
    const trimmedText = text.trim();

    // Characters
    const characters = text.length;
    const charactersNoSpaces = text.replace(/\s/g, '').length;

    // Words
    const words = trimmedText === '' ? 0 : trimmedText.split(/\s+/).filter(w => w.length > 0).length;

    // Sentences (rough approximation)
    const sentences = trimmedText === '' ? 0 : (trimmedText.match(/[.!?]+/g) || []).length || (trimmedText.length > 0 ? 1 : 0);

    // Paragraphs
    const paragraphs = trimmedText === '' ? 0 : trimmedText.split(/\n\n+/).filter(p => p.trim().length > 0).length || (trimmedText.length > 0 ? 1 : 0);

    // Reading time (average 200 words per minute)
    const readingTime = Math.ceil(words / 200);

    // Speaking time (average 150 words per minute)
    const speakingTime = Math.ceil(words / 150);

    setStats({
      characters,
      charactersNoSpaces,
      words,
      sentences,
      paragraphs,
      readingTime,
      speakingTime,
    });
  }, [text]);

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            <span className="text-3xl">📝</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Word Counter</h1>
          <p className="text-gray-600 mt-2">
            Count words, characters, sentences, and more
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste your text here..."
            className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
          />

          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard label="Words" value={stats.words} />
            <StatCard label="Characters" value={stats.characters} />
            <StatCard label="Characters (no spaces)" value={stats.charactersNoSpaces} />
            <StatCard label="Sentences" value={stats.sentences} />
            <StatCard label="Paragraphs" value={stats.paragraphs} />
            <StatCard label="Reading Time" value={`${stats.readingTime} min`} />
            <StatCard label="Speaking Time" value={`${stats.speakingTime} min`} />
          </div>

          <div className="mt-6 flex gap-4">
            <button
              onClick={() => setText('')}
              className="btn-secondary"
            >
              Clear
            </button>
            <button
              onClick={() => navigator.clipboard.writeText(text)}
              className="btn-secondary"
            >
              Copy Text
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="bg-gray-50 rounded-lg p-4 text-center">
      <div className="text-2xl font-bold text-gray-900">{value}</div>
      <div className="text-sm text-gray-600 mt-1">{label}</div>
    </div>
  );
}
