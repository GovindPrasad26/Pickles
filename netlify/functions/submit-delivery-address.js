// Netlify Function for submitting delivery addresses to Make.com.
// Configure MAKE_DELIVERY_ADDRESS_WEBHOOK_URL and MAKE_DELIVERY_ADDRESS_WEBHOOK_API_KEY
// as server-side environment variables in Netlify (do NOT prefix them with VITE_).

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
  const trimmed = String(rawToken || '').trim();
  if (!/^[A-Za-z0-9_-]{32,128}$/.test(trimmed)) return false;
  // Reject trivial repeated/low-entropy strings.
  return new Set(trimmed).size >= 8;
}

function validatePayload(input) {
  const errors = {};
  const orderToken = String(input?.orderToken || '').trim();
  const fullName = String(input?.fullName || '').trim();
  const mobileNumber = normalizeMobileNumber(input?.mobileNumber);
  const houseNumber = String(input?.houseNumber || '').trim();
  const street = String(input?.street || '').trim();
  const landmark = String(input?.landmark || '').trim();
  const city = String(input?.city || '').trim();
  const state = String(input?.state || '').trim();
  const pinCode = String(input?.pinCode || '').trim();

  if (!isValidOrderToken(orderToken)) {
    errors.orderToken = 'A valid secure order token (minimum 32 characters) is required.';
  }
  if (!fullName) {
    errors.fullName = 'Full name is required.';
  }
  if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
    errors.mobileNumber = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (!houseNumber) {
    errors.houseNumber = 'House / flat number is required.';
  }
  if (!street) {
    errors.street = 'Street / area is required.';
  }
  if (!city) {
    errors.city = 'City is required.';
  }
  if (!state) {
    errors.state = 'State is required.';
  }
  if (!/^[1-9]\d{5}$/.test(pinCode)) {
    errors.pinCode = 'Enter a valid 6-digit PIN code.';
  }

  return {
    errors,
    sanitized: {
      orderToken,
      fullName,
      mobileNumber,
      houseNumber,
      street,
      landmark,
      city,
      state,
      pinCode,
    },
  };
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

  const { errors, sanitized } = validatePayload(body);
  if (Object.keys(errors).length > 0) {
    return jsonResponse(400, {
      ok: false,
      error: errors.orderToken || 'Please fix the invalid address fields.',
      fieldErrors: errors,
    });
  }

  const webhookUrl = String(process.env.MAKE_DELIVERY_ADDRESS_WEBHOOK_URL || '').trim();
  const webhookApiKey = String(process.env.MAKE_DELIVERY_ADDRESS_WEBHOOK_API_KEY || '').trim();
  if (!webhookUrl || !webhookUrl.startsWith('https://') || !webhookApiKey) {
    return jsonResponse(503, {
      ok: false,
      error:
        'Delivery address submission service is not yet configured. Please try again later.',
    });
  }

  try {
    const upstreamResponse = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-make-apikey': webhookApiKey,
      },
      body: JSON.stringify({
        ...sanitized,
        submittedAt: new Date().toISOString(),
        source: 'nayana-sri-pickles-web',
      }),
    });

    if (!upstreamResponse.ok) {
      return jsonResponse(502, {
        ok: false,
        error: 'Unable to confirm your delivery address right now. Please try again.',
      });
    }

    const contentType = String(upstreamResponse.headers?.get?.('content-type') || '');
    if (!contentType.toLowerCase().includes('application/json')) {
      return jsonResponse(502, {
        ok: false,
        error:
          'Unable to confirm that your delivery address was validated and saved. Please try again.',
      });
    }

    let upstreamData;
    try {
      upstreamData = await upstreamResponse.json();
    } catch {
      return jsonResponse(502, {
        ok: false,
        error:
          'Unable to confirm that your delivery address was validated and saved. Please try again.',
      });
    }

    if (!upstreamData || typeof upstreamData !== 'object' || upstreamData.ok !== true) {
      return jsonResponse(502, {
        ok: false,
        error:
          'Unable to confirm that your delivery address was validated and saved. Please try again.',
      });
    }

    return jsonResponse(200, {
      ok: true,
      message: 'Your delivery address has been validated and saved.',
    });
  } catch {
    return jsonResponse(502, {
      ok: false,
      error: 'Could not reach the confirmation service. Please try again.',
    });
  }
}
