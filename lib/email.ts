import { Resend } from 'resend';

let _resend: Resend | null = null;

function getResend(): Resend {
  if (!_resend) {
    _resend = new Resend(process.env.RESEND_API_KEY ?? 're_placeholder');
  }
  return _resend;
}

export async function sendOrderConfirmation({
  to,
  orderNumber,
  productName,
  deliveryTime,
  tenantName,
}: {
  to: string;
  orderNumber: string;
  productName: string;
  deliveryTime: string;
  tenantName: string;
}) {
  if (!process.env.RESEND_API_KEY) {
    console.log('[mock] sendOrderConfirmation skipped — no RESEND_API_KEY');
    return;
  }
  await getResend().emails.send({
    from: `${tenantName} <orders@terradexcompliance.com>`,
    to,
    subject: `Order Confirmed — ${productName}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1a365d;">Order Confirmed</h2>
        <p>Thank you for your order! Here are your details:</p>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #666;">Order #</td><td style="padding: 8px 0; font-weight: bold;">${orderNumber}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Report</td><td style="padding: 8px 0;">${productName}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Estimated Delivery</td><td style="padding: 8px 0; color: #38a169; font-weight: bold;">${deliveryTime}</td></tr>
        </table>
        <p style="margin-top: 24px; color: #666;">
          Our team is processing your order now. You will receive a follow-up email with your report as soon as it is ready.
        </p>
        <p style="color: #666;">Questions? Reply to this email or contact us at support@terradexcompliance.com</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 32px 0;" />
        <p style="font-size: 12px; color: #999;">${tenantName} · Licensed Environmental Professionals</p>
      </div>
    `,
  });
}

export async function sendReportReadyEmail({
  to,
  orderNumber,
  productName,
  reportUrl,
  tenantName,
}: {
  to: string;
  orderNumber: string;
  productName: string;
  reportUrl: string;
  tenantName: string;
}) {
  if (!process.env.RESEND_API_KEY) {
    console.log('[mock] sendReportReadyEmail skipped — no RESEND_API_KEY');
    return;
  }
  await getResend().emails.send({
    from: `${tenantName} <reports@terradexcompliance.com>`,
    to,
    subject: `Your Report is Ready — ${productName}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1a365d;">Your Report is Ready</h2>
        <p>Order #${orderNumber} — ${productName}</p>
        <a href="${reportUrl}" style="display: inline-block; margin: 24px 0; padding: 14px 28px; background: #38a169; color: white; text-decoration: none; border-radius: 6px; font-weight: bold;">
          Download Report
        </a>
        <p style="color: #666; font-size: 14px;">This download link expires in 7 days. Please save a copy for your records.</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 32px 0;" />
        <p style="font-size: 12px; color: #999;">${tenantName} · Licensed Environmental Professionals</p>
      </div>
    `,
  });
}
