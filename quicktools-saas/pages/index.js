import Layout from '../components/Layout';
import Link from 'next/link';
import { useAuth } from './_app';

const tools = [
  {
    category: 'PDF Tools',
    icon: '📄',
    color: 'from-red-500 to-pink-500',
    items: [
      { name: 'Merge PDF', desc: 'Combine multiple PDFs into one', href: '/tools/pdf/merge' },
      { name: 'Split PDF', desc: 'Extract pages from PDF', href: '/tools/pdf/split' },
      { name: 'Compress PDF', desc: 'Reduce PDF file size', href: '/tools/pdf/compress' },
    ],
  },
  {
    category: 'Image Tools',
    icon: '🖼️',
    color: 'from-green-500 to-teal-500',
    items: [
      { name: 'Resize Image', desc: 'Change image dimensions', href: '/tools/image/resize' },
      { name: 'Compress Image', desc: 'Reduce image file size', href: '/tools/image/compress' },
      { name: 'Convert Format', desc: 'JPG, PNG, WebP conversion', href: '/tools/image/convert' },
    ],
  },
  {
    category: 'Text Tools',
    icon: '📝',
    color: 'from-blue-500 to-indigo-500',
    items: [
      { name: 'Word Counter', desc: 'Count words and characters', href: '/tools/text/word-count' },
      { name: 'Case Converter', desc: 'Transform text case', href: '/tools/text/case-converter' },
      { name: 'Lorem Generator', desc: 'Generate placeholder text', href: '/tools/text/lorem-generator' },
    ],
  },
];

const stats = [
  { number: '500K+', label: 'Files Processed' },
  { number: '50K+', label: 'Happy Users' },
  { number: '99.9%', label: 'Uptime' },
  { number: '100%', label: 'Free to Start' },
];

export default function Home() {
  const { user } = useAuth();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="gradient-bg text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Free Online Tools for
              <br />
              <span className="text-yellow-300">PDFs, Images & Text</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Powerful, easy-to-use tools that work right in your browser.
              No installation, no signup required for basic use.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="#tools" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg text-lg transition-all">
                Explore Tools
              </Link>
              {!user && (
                <Link href="/signup" className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-semibold py-3 px-8 rounded-lg text-lg transition-all">
                  Sign Up Free
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary-600">{stat.number}</div>
                <div className="text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section id="tools" className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              All the Tools You Need
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive suite of tools to handle your everyday document and media tasks
            </p>
          </div>

          <div className="space-y-16">
            {tools.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <div className="flex items-center mb-6">
                  <span className="text-3xl mr-3">{category.icon}</span>
                  <h3 className="text-2xl font-bold text-gray-900">{category.category}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {category.items.map((tool, toolIndex) => (
                    <Link key={toolIndex} href={tool.href} className="tool-card group">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center mb-4`}>
                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                      <h4 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                        {tool.name}
                      </h4>
                      <p className="text-gray-600 mt-1">{tool.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary-600 to-purple-600 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need Unlimited Access?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Upgrade to Premium for unlimited daily uses, priority processing, and exclusive features.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/pricing" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg text-lg transition-all">
                View Pricing
              </Link>
              <div className="text-2xl font-bold flex items-center justify-center">
                Starting at just $9.99/month
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose QuickTools?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Secure & Private</h3>
              <p className="text-gray-600">All files are processed locally or deleted immediately after processing. Your data stays yours.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Lightning Fast</h3>
              <p className="text-gray-600">Optimized processing ensures your files are ready in seconds, not minutes.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Works Everywhere</h3>
              <p className="text-gray-600">No installation needed. Works on any device with a modern web browser.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Create a free account to unlock more daily uses and save your processing history.
            </p>
            <Link href="/signup" className="btn-primary text-lg py-4 px-10 inline-block">
              Create Free Account
            </Link>
          </div>
        </section>
      )}
    </Layout>
  );
}
