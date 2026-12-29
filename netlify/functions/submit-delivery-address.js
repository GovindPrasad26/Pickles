const JSON_HEADERS = {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store',
};

function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: JSON_HEADERS,
    body: JSON.stringify(payload),
  };
}

function normalizeMobileNumber(rawValue) {
  let digits = String(rawValue || '').replace(/\D/g, '');

  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }

  return digits;
}

function isValidOrderToken(rawToken) {
  const token = String(rawToken || '').trim();

  return (
    /^[A-Za-z0-9_-]{32,128}$/.test(token) &&
    new Set(token).size >= 8
  );
}

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return jsonResponse(405, {
      ok: false,
      error: 'Method not allowed.',
    });
  }

  let body;

  try {
    body = JSON.parse(event.body || '{}');
  } catch {
    return jsonResponse(400, {
      ok: false,
      error: 'Invalid JSON request body.',
    });
  }

  const payload = {
    orderToken: String(body?.orderToken || '').trim(),
    fullName: String(body?.fullName || '').trim(),
    mobileNumber: normalizeMobileNumber(body?.mobileNumber),
    houseNumber: String(body?.houseNumber || '').trim(),
    street: String(body?.street || '').trim(),
    landmark: String(body?.landmark || '').trim(),
    city: String(body?.city || '').trim(),
    state: String(body?.state || '').trim(),
    pinCode: String(body?.pinCode || '').trim(),
  };

  const errors = {};

  if (!isValidOrderToken(payload.orderToken)) {
    errors.orderToken = 'A valid order token is required.';
  }

  if (!payload.fullName) {
    errors.fullName = 'Full name is required.';
  }

  if (!/^[6-9]\d{9}$/.test(payload.mobileNumber)) {
    errors.mobileNumber = 'Enter a valid mobile number.';
  }

  if (!payload.houseNumber) {
    errors.houseNumber = 'House number is required.';
  }

  if (!payload.street) {
    errors.street = 'Street is required.';
  }

  if (!payload.city) {
    errors.city = 'City is required.';
  }

  if (!payload.state) {
    errors.state = 'State is required.';
  }

  if (!/^[1-9]\d{5}$/.test(payload.pinCode)) {
    errors.pinCode = 'Enter a valid 6-digit PIN code.';
  }

  if (Object.keys(errors).length > 0) {
    return jsonResponse(400, {
      ok: false,
      error: errors.orderToken || 'Please fix the invalid address fields.',
      fieldErrors: errors,
    });
  }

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
      error: 'Delivery address submission service is not yet configured.',
    });
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      redirect: 'error',
      headers: {
        'Content-Type': 'application/json',
        'x-make-apikey': webhookApiKey,
      },
      body: JSON.stringify({
        ...payload,
        submittedAt: new Date().toISOString(),
        source: 'nayana-sri-pickles-web',
      }),
    });

    console.log('Make webhook status:', response.status);

    if (!response.ok) {
      return jsonResponse(502, {
        ok: false,
        error: 'Make.com could not process the delivery address.',
      });
    }

    const contentType =
      response.headers.get('content-type') || '';

    if (!contentType.toLowerCase().includes('application/json')) {
      return jsonResponse(502, {
        ok: false,
        error: 'Address received but confirmation is unavailable.',
      });
    }

    const result = await response.json();

    if (result?.ok !== true) {
      return jsonResponse(502, {
        ok: false,
        error: 'Delivery address verification failed.',
      });
    }

    return jsonResponse(200, {
      ok: true,
      message: 'Your delivery address has been validated and saved.',
    });
  } catch (error) {
    console.error('Webhook request failed:', error.name);

    return jsonResponse(502, {
      ok: false,
      error: 'Could not reach the confirmation service. Please try again.',
    });
  }
}