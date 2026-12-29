const webhookUrl = String(
  process.env.MAKE_DELIVERY_ADDRESS_WEBHOOK_URL || ''
).trim();

const webhookApiKey = String(
  process.env.MAKE_DELIVERY_ADDRESS_WEBHOOK_API_KEY || ''
).trim();

console.log('Webhook configuration:', {
  hasWebhookUrl: Boolean(webhookUrl),
  hasApiKey: Boolean(webhookApiKey),
  validUrlProtocol: webhookUrl.startsWith('https://'),
});

if (
  !webhookUrl ||
  !webhookUrl.startsWith('https://') ||
  !webhookApiKey
) {
  return jsonResponse(503, {
    ok: false,
    error: 'Delivery address submission service is not yet configured. Please try again later.',
  });
}