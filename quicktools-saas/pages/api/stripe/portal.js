import { getUserFromRequest } from '../../../lib/auth';
import { getStripe } from '../../../lib/stripe';

export default async function handler(req, res) {
  const user = getUserFromRequest(req);
  if (!user) {
    return res.redirect('/login');
  }

  if (!user.stripeCustomerId) {
    return res.redirect('/pricing');
  }

  const stripe = getStripe();
  if (!stripe) {
    return res.redirect('/dashboard?error=stripe-not-configured');
  }

  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || `http://${req.headers.host}`;

    const session = await stripe.billingPortal.sessions.create({
      customer: user.stripeCustomerId,
      return_url: `${baseUrl}/dashboard`,
    });

    res.redirect(session.url);
  } catch (error) {
    console.error('Portal error:', error);
    res.redirect('/dashboard?error=portal-failed');
  }
}
