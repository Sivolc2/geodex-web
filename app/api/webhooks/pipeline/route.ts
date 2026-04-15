import { NextRequest, NextResponse } from 'next/server';
import { sendReportReadyEmail } from '@/lib/email';
import { getProductById } from '@/config/products';
import { getTenantById } from '@/config/tenants';

async function getSupabaseClient() {
  const { createClient } = await import('@supabase/supabase-js');
  return createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_KEY!
  );
}

/**
 * Called by the geospatial pipeline when a report is ready.
 * Payload: { orderId, reportUrl }
 */
export async function POST(request: NextRequest) {
  // Validate internal webhook secret
  const authHeader = request.headers.get('authorization');
  const expectedToken = process.env.PIPELINE_WEBHOOK_SECRET;
  if (!expectedToken || authHeader !== `Bearer ${expectedToken}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { orderId, reportUrl } = await request.json();

  if (!orderId || !reportUrl) {
    return NextResponse.json({ error: 'Missing orderId or reportUrl' }, { status: 400 });
  }

  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_KEY) {
    // Mock mode — just log and return success
    console.log('[mock] pipeline webhook received — skipping DB update (no Supabase config)');
    return NextResponse.json({ success: true, mock: true });
  }

  const supabase = await getSupabaseClient();

  // Fetch order
  const { data: order, error } = await supabase
    .from('orders')
    .select('*')
    .eq('id', orderId)
    .single();

  if (error || !order) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 });
  }

  // Update order → delivered with report URL
  await supabase
    .from('orders')
    .update({ status: 'delivered', report_url: reportUrl })
    .eq('id', orderId);

  // Send report-ready email
  try {
    const product = getProductById(order.product_id);
    const tenant = getTenantById(order.tenant_id);

    if (product) {
      await sendReportReadyEmail({
        to: order.email,
        orderNumber: orderId.slice(0, 8).toUpperCase(),
        productName: product.name,
        reportUrl,
        tenantName: tenant.name,
      });
    }
  } catch (emailErr) {
    console.error('Report delivery email failed:', emailErr);
  }

  return NextResponse.json({ success: true });
}
