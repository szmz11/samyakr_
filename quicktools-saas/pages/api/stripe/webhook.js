import { buffer } from 'micro';
import { getStripe } from '../../../lib/stripe';
import { updateUser, getUsers } from '../../../lib/db';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const stripe = getStripe();
  if (!stripe) {
    return res.status(500).json({ error: 'Stripe not configured' });
  }

  const buf = await buffer(req);
  const sig = req.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    if (webhookSecret) {
      event = stripe.webhooks.constructEvent(buf, sig, webhookSecret);
    } else {
      // For development without webhook secret
      event = JSON.parse(buf.toString());
    }
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).json({ error: `Webhook Error: ${err.message}` });
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object;
      const customerId = session.customer;
      const subscriptionId = session.subscription;

      // Find user by customer ID
      const users = getUsers();
      const user = users.find(u => u.stripeCustomerId === customerId);

      if (user) {
        updateUser(user.id, {
          plan: 'premium',
          stripeSubscriptionId: subscriptionId,
        });
        console.log(`User ${user.email} upgraded to premium`);
      }
      break;
    }

    case 'customer.subscription.deleted': {
      const subscription = event.data.object;
      const customerId = subscription.customer;

      // Find user by customer ID
      const users = getUsers();
      const user = users.find(u => u.stripeCustomerId === customerId);

      if (user) {
        updateUser(user.id, {
          plan: 'free',
          stripeSubscriptionId: null,
        });
        console.log(`User ${user.email} downgraded to free`);
      }
      break;
    }

    case 'customer.subscription.updated': {
      const subscription = event.data.object;
      const customerId = subscription.customer;
      const status = subscription.status;

      // Find user by customer ID
      const users = getUsers();
      const user = users.find(u => u.stripeCustomerId === customerId);

      if (user) {
        const plan = status === 'active' ? 'premium' : 'free';
        updateUser(user.id, { plan });
        console.log(`User ${user.email} subscription status: ${status}`);
      }
      break;
    }

    default:
      console.log(`Unhandled event type: ${event.type}`);
  }

  res.status(200).json({ received: true });
}
