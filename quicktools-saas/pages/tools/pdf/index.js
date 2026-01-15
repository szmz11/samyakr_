import Link from 'next/link';
import Layout from '../../../components/Layout';

const pdfTools = [
  {
    name: 'Merge PDF',
    description: 'Combine multiple PDF files into a single document',
    href: '/tools/pdf/merge',
    icon: '📄',
  },
  {
    name: 'Split PDF',
    description: 'Extract specific pages from your PDF document',
    href: '/tools/pdf/split',
    icon: '✂️',
  },
  {
    name: 'Compress PDF',
    description: 'Reduce your PDF file size while maintaining quality',
    href: '/tools/pdf/compress',
    icon: '📦',
  },
];

export default function PDFTools() {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-4">
            <span className="text-4xl">📄</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900">PDF Tools</h1>
          <p className="text-xl text-gray-600 mt-2">
            Powerful tools to work with your PDF documents
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pdfTools.map((tool, index) => (
            <Link
              key={index}
              href={tool.href}
              className="tool-card group"
            >
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-red-200 transition-colors">
                <span className="text-3xl">{tool.icon}</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 group-hover:text-red-600 transition-colors">
                {tool.name}
              </h2>
              <p className="text-gray-600 mt-2">{tool.description}</p>
              <div className="mt-4 text-red-600 font-medium flex items-center">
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
