import Stripe from 'stripe';

// Initialize Stripe - will be null if no API key is set
let stripe = null;

export function getStripe() {
  if (!stripe && process.env.STRIPE_SECRET_KEY) {
    stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2023-10-16',
    });
  }
  return stripe;
}

// Price ID for the premium subscription
// You'll set this after creating your product in Stripe Dashboard
export const PREMIUM_PRICE_ID = process.env.STRIPE_PRICE_ID || 'price_xxx';

export async function createCheckoutSession(customerId, priceId, successUrl, cancelUrl) {
  const stripeClient = getStripe();
  if (!stripeClient) {
    throw new Error('Stripe is not configured. Please set STRIPE_SECRET_KEY environment variable.');
  }

  const session = await stripeClient.checkout.sessions.create({
    customer: customerId,
    payment_method_types: ['card'],
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    mode: 'subscription',
    success_url: successUrl,
    cancel_url: cancelUrl,
  });

  return session;
}

export async function createCustomer(email) {
  const stripeClient = getStripe();
  if (!stripeClient) {
    throw new Error('Stripe is not configured.');
  }

  const customer = await stripeClient.customers.create({
    email: email,
  });

  return customer;
}

export async function createPortalSession(customerId, returnUrl) {
  const stripeClient = getStripe();
  if (!stripeClient) {
    throw new Error('Stripe is not configured.');
  }

  const session = await stripeClient.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });

  return session;
}

export async function getSubscription(subscriptionId) {
  const stripeClient = getStripe();
  if (!stripeClient) {
    throw new Error('Stripe is not configured.');
  }

  return stripeClient.subscriptions.retrieve(subscriptionId);
}

export async function cancelSubscription(subscriptionId) {
  const stripeClient = getStripe();
  if (!stripeClient) {
    throw new Error('Stripe is not configured.');
  }

  return stripeClient.subscriptions.cancel(subscriptionId);
}
