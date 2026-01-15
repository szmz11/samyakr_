import { useState } from 'react';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';
import { useAuth } from './_app';

export default function Pricing() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleUpgrade = async () => {
    if (!user) {
      router.push('/signup?redirect=/pricing');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();

      if (data.url) {
        window.location.href = data.url;
      } else if (data.error) {
        alert(data.error);
      }
    } catch (error) {
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Start free, upgrade when you need more. No hidden fees, cancel anytime.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Plan */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">Free</h2>
            <p className="text-gray-600 mt-2">Perfect for occasional use</p>
            <div className="mt-6">
              <span className="text-5xl font-bold text-gray-900">$0</span>
              <span className="text-gray-600">/month</span>
            </div>

            <ul className="mt-8 space-y-4">
              <Feature text="3 PDF tool uses per day" />
              <Feature text="5 Image tool uses per day" />
              <Feature text="10 Text tool uses per day" />
              <Feature text="Max 10MB file size" />
              <Feature text="Standard processing speed" />
            </ul>

            <button
              disabled
              className="w-full mt-8 py-3 px-6 rounded-lg font-semibold bg-gray-100 text-gray-600 cursor-default"
            >
              {user ? 'Current Plan' : 'Free Forever'}
            </button>
          </div>

          {/* Premium Plan */}
          <div className="bg-gradient-to-br from-primary-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white relative">
            <div className="absolute top-0 right-0 bg-yellow-400 text-gray-900 text-sm font-bold px-4 py-1 rounded-bl-lg rounded-tr-xl">
              POPULAR
            </div>
            <h2 className="text-2xl font-bold">Premium</h2>
            <p className="text-blue-100 mt-2">For power users & professionals</p>
            <div className="mt-6">
              <span className="text-5xl font-bold">$9.99</span>
              <span className="text-blue-100">/month</span>
            </div>

            <ul className="mt-8 space-y-4">
              <FeatureWhite text="Unlimited PDF tools" />
              <FeatureWhite text="Unlimited Image tools" />
              <FeatureWhite text="Unlimited Text tools" />
              <FeatureWhite text="Max 50MB file size" />
              <FeatureWhite text="Priority processing" />
              <FeatureWhite text="No ads" />
              <FeatureWhite text="Email support" />
            </ul>

            <button
              onClick={handleUpgrade}
              disabled={loading || (user?.plan === 'premium')}
              className="w-full mt-8 py-3 px-6 rounded-lg font-semibold bg-white text-primary-600 hover:bg-gray-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading
                ? 'Processing...'
                : user?.plan === 'premium'
                ? 'Current Plan'
                : 'Upgrade Now'}
            </button>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-24 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            <FAQ
              question="Can I cancel anytime?"
              answer="Yes! You can cancel your subscription at any time from your dashboard. You'll continue to have access until the end of your billing period."
            />
            <FAQ
              question="What payment methods do you accept?"
              answer="We accept all major credit cards (Visa, MasterCard, American Express) through our secure payment processor, Stripe."
            />
            <FAQ
              question="Is my data secure?"
              answer="Absolutely. All files are processed securely and deleted immediately after processing. We never store your files or share your data."
            />
            <FAQ
              question="Can I upgrade or downgrade my plan?"
              answer="Yes, you can change your plan at any time. If you downgrade, you'll keep premium access until the end of your billing period."
            />
            <FAQ
              question="Do you offer refunds?"
              answer="Yes, we offer a 30-day money-back guarantee. If you're not satisfied, contact us for a full refund."
            />
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to get started?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of users who trust QuickTools for their daily tasks.
          </p>
          <button
            onClick={handleUpgrade}
            disabled={loading}
            className="btn-primary text-lg py-4 px-10"
          >
            {loading ? 'Processing...' : 'Start Your Free Trial'}
          </button>
        </div>
      </div>
    </Layout>
  );
}

function Feature({ text }) {
  return (
    <li className="flex items-center">
      <svg className="w-5 h-5 text-green-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
      <span className="text-gray-600">{text}</span>
    </li>
  );
}

function FeatureWhite({ text }) {
  return (
    <li className="flex items-center">
      <svg className="w-5 h-5 text-yellow-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
      <span className="text-white">{text}</span>
    </li>
  );
}

function FAQ({ question, answer }) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900">{question}</h3>
      <p className="text-gray-600 mt-2">{answer}</p>
    </div>
  );
}
