import Stripe from 'stripe';

let _stripe: Stripe | null = null;

function getStripe(): Stripe {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('STRIPE_SECRET_KEY is not set');
  }
  if (!_stripe) {
    _stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2024-06-20',
    });
  }
  return _stripe;
}

export async function createCheckoutSession({
  productName,
  priceCents,
  productId,
  tenantId,
  email,
  orderId,
  successUrl,
  cancelUrl,
}: {
  productName: string;
  priceCents: number;
  productId: string;
  tenantId: string;
  email: string;
  orderId: string;
  successUrl: string;
  cancelUrl: string;
}) {
  const stripe = getStripe();
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'payment',
    customer_email: email,
    line_items: [
      {
        price_data: {
          currency: 'usd',
          unit_amount: priceCents,
          product_data: {
            name: productName,
          },
        },
        quantity: 1,
      },
    ],
    metadata: {
      orderId,
      productId,
      tenantId,
    },
    success_url: successUrl,
    cancel_url: cancelUrl,
  });

  return session;
}
