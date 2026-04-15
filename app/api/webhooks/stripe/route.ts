import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { sendOrderConfirmation } from '@/lib/email';
import { getProductById } from '@/config/products';
import { getTenantById } from '@/config/tenants';

function getStripe(): Stripe {
  return new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2024-06-20' });
}

async function getSupabaseClient() {
  const { createClient } = await import('@supabase/supabase-js');
  return createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_KEY!
  );
}

export async function POST(request: NextRequest) {
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: 'Stripe not configured' }, { status: 501 });
  }

  const body = await request.text();
  const sig = request.headers.get('stripe-signature');

  if (!sig) {
    return NextResponse.json({ error: 'Missing stripe signature' }, { status: 400 });
  }

  const stripe = getStripe();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Stripe webhook signature verification failed:', err);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const { orderId, productId, tenantId } = session.metadata ?? {};

    if (!orderId || !productId || !tenantId) {
      console.error('Missing metadata in Stripe session:', session.id);
      return NextResponse.json({ error: 'Missing metadata' }, { status: 400 });
    }

    const supabase = await getSupabaseClient();

    // Update order status → paid
    const { error: updateError } = await supabase
      .from('orders')
      .update({
        status: 'paid',
        stripe_payment_id: session.payment_intent as string,
      })
      .eq('id', orderId);

    if (updateError) {
      console.error('Failed to update order status:', updateError);
      return NextResponse.json({ error: 'DB update failed' }, { status: 500 });
    }

    // Trigger geospatial pipeline (stub — replace with actual endpoint)
    const pipelineUrl = process.env.PIPELINE_WEBHOOK_URL;
    if (pipelineUrl) {
      try {
        await fetch(pipelineUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${process.env.PIPELINE_API_KEY}` },
          body: JSON.stringify({ orderId, productId, tenantId }),
        });
      } catch (pipelineErr) {
        console.error('Pipeline trigger failed (non-fatal):', pipelineErr);
      }
    }

    // Send confirmation email
    try {
      const { data: order } = await supabase.from('orders').select('email').eq('id', orderId).single();
      const product = getProductById(productId);
      const tenant = getTenantById(tenantId);

      if (order && product) {
        await sendOrderConfirmation({
          to: order.email,
          orderNumber: orderId.slice(0, 8).toUpperCase(),
          productName: product.name,
          deliveryTime: product.deliveryTime,
          tenantName: tenant.name,
        });
      }
    } catch (emailErr) {
      console.error('Order confirmation email failed (non-fatal):', emailErr);
    }

    // Update status → processing
    await supabase.from('orders').update({ status: 'processing' }).eq('id', orderId);
  }

  return NextResponse.json({ received: true });
}
