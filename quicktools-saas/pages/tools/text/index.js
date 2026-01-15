import Link from 'next/link';
import Layout from '../../../components/Layout';

const textTools = [
  {
    name: 'Word Counter',
    description: 'Count words, characters, sentences, and paragraphs',
    href: '/tools/text/word-count',
    icon: '📝',
  },
  {
    name: 'Case Converter',
    description: 'Transform text to uppercase, lowercase, title case, and more',
    href: '/tools/text/case-converter',
    icon: '🔤',
  },
  {
    name: 'Lorem Generator',
    description: 'Generate placeholder Lorem Ipsum text',
    href: '/tools/text/lorem-generator',
    icon: '📜',
  },
];

export default function TextTools() {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-4">
            <span className="text-4xl">📝</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900">Text Tools</h1>
          <p className="text-xl text-gray-600 mt-2">
            Helpful utilities for working with text
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {textTools.map((tool, index) => (
            <Link
              key={index}
              href={tool.href}
              className="tool-card group"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                <span className="text-3xl">{tool.icon}</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                {tool.name}
              </h2>
              <p className="text-gray-600 mt-2">{tool.description}</p>
              <div className="mt-4 text-blue-600 font-medium flex items-center">
                Use tool
                <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}
