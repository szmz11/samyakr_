import Link from 'next/link';
import { useState } from 'react';
import { useAuth } from '../pages/_app';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">Q</span>
                </div>
                <span className="ml-2 text-xl font-bold text-gray-900">QuickTools</span>
              </Link>

              <div className="hidden md:flex ml-10 space-x-4">
                <Link href="/tools/pdf" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                  PDF Tools
                </Link>
                <Link href="/tools/image" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                  Image Tools
                </Link>
                <Link href="/tools/text" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                  Text Tools
                </Link>
                <Link href="/pricing" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                  Pricing
                </Link>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              {user ? (
                <>
                  <span className="text-sm text-gray-600">
                    {user.email}
                    {user.plan === 'premium' && (
                      <span className="ml-2 px-2 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs rounded-full">
                        PRO
                      </span>
                    )}
                  </span>
                  <Link href="/dashboard" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                    Dashboard
                  </Link>
                  <button
                    onClick={logout}
                    className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                    Login
                  </Link>
                  <Link href="/signup" className="btn-primary text-sm py-2 px-4">
                    Sign Up Free
                  </Link>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-600 hover:text-gray-900"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link href="/tools/pdf" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50">
                PDF Tools
              </Link>
              <Link href="/tools/image" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50">
                Image Tools
              </Link>
              <Link href="/tools/text" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50">
                Text Tools
              </Link>
              <Link href="/pricing" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50">
                Pricing
              </Link>
              {user ? (
                <>
                  <Link href="/dashboard" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50">
                    Dashboard
                  </Link>
                  <button
                    onClick={logout}
                    className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50">
                    Login
                  </Link>
                  <Link href="/signup" className="block px-3 py-2 rounded-md text-base font-medium text-primary-600 hover:text-primary-700 hover:bg-gray-50">
                    Sign Up Free
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Main content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">Q</span>
                </div>
                <span className="ml-2 text-xl font-bold">QuickTools</span>
              </div>
              <p className="text-gray-400 text-sm">
                Free online tools to help you work with PDFs, images, and text. No installation required.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">PDF Tools</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/tools/pdf/merge" className="hover:text-white">Merge PDF</Link></li>
                <li><Link href="/tools/pdf/split" className="hover:text-white">Split PDF</Link></li>
                <li><Link href="/tools/pdf/compress" className="hover:text-white">Compress PDF</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Image Tools</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/tools/image/resize" className="hover:text-white">Resize Image</Link></li>
                <li><Link href="/tools/image/compress" className="hover:text-white">Compress Image</Link></li>
                <li><Link href="/tools/image/convert" className="hover:text-white">Convert Format</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Text Tools</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/tools/text/word-count" className="hover:text-white">Word Counter</Link></li>
                <li><Link href="/tools/text/case-converter" className="hover:text-white">Case Converter</Link></li>
                <li><Link href="/tools/text/lorem-generator" className="hover:text-white">Lorem Ipsum</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} QuickTools. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
