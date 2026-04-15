import { NextRequest, NextResponse } from 'next/server';
import { createCheckoutSession } from '@/lib/stripe';
import { getProductById } from '@/config/products';
import { getTenantById } from '@/config/tenants';
import { CreateOrderInput } from '@/types';

// In-memory mock store for local dev (no Supabase/Stripe keys required)
const mockOrders: Record<string, {
  id: string;
  tenant_id: string;
  product_id: string;
  address: string;
  apn?: string;
  email: string;
  status: string;
  created_at: string;
}> = {};

const HAS_STRIPE = !!process.env.STRIPE_SECRET_KEY;
const HAS_SUPABASE = !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY);
// Mock mode only when neither Stripe nor Supabase is configured
const IS_MOCK = !HAS_STRIPE && !HAS_SUPABASE;

async function getSupabaseClient() {
  const { createClient } = await import('@supabase/supabase-js');
  return createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_KEY!
  );
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateOrderInput = await request.json();
    const { tenantId, productId, address, apn, email } = body;

    if (!tenantId || !productId || !address || !email) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const product = getProductById(productId);
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const tenant = getTenantById(tenantId);
    if (!tenant.productIds.includes(productId)) {
      return NextResponse.json({ error: 'Product not available for this storefront' }, { status: 403 });
    }

    if (!product.priceCents) {
      return NextResponse.json({ error: 'This product requires enterprise pricing — contact us' }, { status: 400 });
    }

    const host = request.headers.get('host') ?? 'localhost:3000';
    const protocol = host.startsWith('localhost') ? 'http' : 'https';
    const baseUrl = `${protocol}://${host}`;

    if (IS_MOCK) {
      // Mock mode: create a fake order and redirect to success page
      const orderId = `mock-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      mockOrders[orderId] = {
        id: orderId,
        tenant_id: tenantId,
        product_id: productId,
        address,
        apn: apn ?? undefined,
        email,
        status: 'pending',
        created_at: new Date().toISOString(),
      };
      const successUrl = `${baseUrl}/order-success?orderId=${orderId}&mock=1`;
      return NextResponse.json({ checkoutUrl: successUrl, orderId });
    }

    if (HAS_STRIPE && !HAS_SUPABASE) {
      // Stripe-only mode: use in-memory order store + real Stripe Checkout
      const orderId = `stripe-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      mockOrders[orderId] = {
        id: orderId,
        tenant_id: tenantId,
        product_id: productId,
        address,
        apn: apn ?? undefined,
        email,
        status: 'pending',
        created_at: new Date().toISOString(),
      };

      const session = await createCheckoutSession({
        productName: product.name,
        priceCents: product.priceCents,
        productId,
        tenantId,
        email,
        orderId,
        successUrl: `${baseUrl}/order-success?orderId=${orderId}`,
        cancelUrl: `${baseUrl}/order?productId=${productId}`,
      });

      return NextResponse.json({ checkoutUrl: session.url, orderId });
    }

    // Full mode: Supabase + Stripe
    const supabase = await getSupabaseClient();
    const { data: order, error: dbError } = await supabase
      .from('orders')
      .insert({
        tenant_id: tenantId,
        product_id: productId,
        address,
        apn: apn ?? null,
        email,
        status: 'pending',
      })
      .select()
      .single();

    if (dbError || !order) {
      console.error('DB error creating order:', dbError);
      return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
    }

    const session = await createCheckoutSession({
      productName: product.name,
      priceCents: product.priceCents,
      productId,
      tenantId,
      email,
      orderId: order.id,
      successUrl: `${baseUrl}/order-success?orderId=${order.id}`,
      cancelUrl: `${baseUrl}/order?productId=${productId}`,
    });

    await supabase
      .from('orders')
      .update({ stripe_session_id: session.id })
      .eq('id', order.id);

    return NextResponse.json({ checkoutUrl: session.url, orderId: order.id });
  } catch (err) {
    console.error('Order creation error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get('email');
  const orderId = searchParams.get('orderId');

  if (IS_MOCK) {
    if (orderId) {
      const order = mockOrders[orderId];
      if (!order) return NextResponse.json({ error: 'Order not found' }, { status: 404 });
      return NextResponse.json(order);
    }
    if (email) {
      const orders = Object.values(mockOrders).filter((o) => o.email === email);
      return NextResponse.json(orders);
    }
    return NextResponse.json({ error: 'Provide orderId or email parameter' }, { status: 400 });
  }

  const supabase = await getSupabaseClient();

  if (orderId) {
    const { data, error } = await supabase
      .from('orders')
      .select('id, tenant_id, product_id, address, email, status, created_at')
      .eq('id', orderId)
      .single();

    if (error || !data) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }
    return NextResponse.json(data);
  }

  if (email) {
    const { data, error } = await supabase
      .from('orders')
      .select('id, tenant_id, product_id, address, email, status, created_at')
      .eq('email', email)
      .order('created_at', { ascending: false })
      .limit(20);

    if (error) {
      return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
    }
    return NextResponse.json(data ?? []);
  }

  return NextResponse.json({ error: 'Provide orderId or email parameter' }, { status: 400 });
}
