import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Layout from '../components/Layout';
import { useAuth } from './_app';

export default function Dashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <Layout>
        <div className="min-h-[80vh] flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  if (!user) {
    return null;
  }

  const isPremium = user.plan === 'premium';

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back{user.email ? `, ${user.email.split('@')[0]}` : ''}!
          </h1>
          <p className="text-gray-600 mt-2">
            {isPremium
              ? 'You have unlimited access to all tools.'
              : 'You\'re on the Free plan. Upgrade for unlimited access.'}
          </p>
        </div>

        {/* Plan Status */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Your Plan</h2>
              <div className="flex items-center mt-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  isPremium
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  {isPremium ? 'Premium' : 'Free'}
                </span>
                {!isPremium && (
                  <span className="ml-3 text-sm text-gray-500">
                    Limited daily uses
                  </span>
                )}
              </div>
            </div>
            {!isPremium && (
              <Link href="/pricing" className="btn-primary">
                Upgrade to Premium
              </Link>
            )}
            {isPremium && (
              <Link href="/api/stripe/portal" className="btn-secondary">
                Manage Subscription
              </Link>
            )}
          </div>
        </div>

        {/* Daily Usage */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Daily Usage</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <UsageCard
              title="PDF Tools"
              used={0}
              limit={isPremium ? 'Unlimited' : 3}
              color="red"
            />
            <UsageCard
              title="Image Tools"
              used={0}
              limit={isPremium ? 'Unlimited' : 5}
              color="green"
            />
            <UsageCard
              title="Text Tools"
              used={0}
              limit={isPremium ? 'Unlimited' : 10}
              color="blue"
            />
          </div>
        </div>

        {/* Quick Access Tools */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Access</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <QuickTool
              href="/tools/pdf/merge"
              icon="📄"
              title="Merge PDF"
              color="red"
            />
            <QuickTool
              href="/tools/pdf/compress"
              icon="📦"
              title="Compress PDF"
              color="red"
            />
            <QuickTool
              href="/tools/image/resize"
              icon="🖼️"
              title="Resize Image"
              color="green"
            />
            <QuickTool
              href="/tools/image/compress"
              icon="🗜️"
              title="Compress Image"
              color="green"
            />
            <QuickTool
              href="/tools/text/word-count"
              icon="📝"
              title="Word Count"
              color="blue"
            />
            <QuickTool
              href="/tools/text/case-converter"
              icon="🔤"
              title="Case Converter"
              color="blue"
            />
            <QuickTool
              href="/tools/pdf/split"
              icon="✂️"
              title="Split PDF"
              color="red"
            />
            <QuickTool
              href="/tools/image/convert"
              icon="🔄"
              title="Convert Image"
              color="green"
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}

function UsageCard({ title, used, limit, color }) {
  const colors = {
    red: 'bg-red-500',
    green: 'bg-green-500',
    blue: 'bg-blue-500',
  };

  const percentage = limit === 'Unlimited' ? 0 : (used / limit) * 100;

  return (
    <div className="border rounded-lg p-4">
      <h3 className="font-medium text-gray-900">{title}</h3>
      <div className="mt-2">
        <span className="text-2xl font-bold text-gray-900">{used}</span>
        <span className="text-gray-500"> / {limit}</span>
      </div>
      {limit !== 'Unlimited' && (
        <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
          <div
            className={`${colors[color]} rounded-full h-2 transition-all`}
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      )}
    </div>
  );
}

function QuickTool({ href, icon, title, color }) {
  const colors = {
    red: 'hover:bg-red-50 hover:border-red-200',
    green: 'hover:bg-green-50 hover:border-green-200',
    blue: 'hover:bg-blue-50 hover:border-blue-200',
  };

  return (
    <Link
      href={href}
      className={`flex flex-col items-center p-4 border rounded-lg transition-all ${colors[color]}`}
    >
      <span className="text-2xl mb-2">{icon}</span>
      <span className="text-sm font-medium text-gray-700">{title}</span>
    </Link>
  );
}
