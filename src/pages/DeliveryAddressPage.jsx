import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  MapPin,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Info,
} from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { getWhatsAppCatalogueUrl } from '../components/WhatsAppButton';

const SUBMIT_ENDPOINT = '/.netlify/functions/submit-delivery-address';

const INITIAL_FORM = {
  fullName: '',
  mobileNumber: '',
  houseNumber: '',
  street: '',
  landmark: '',
  city: '',
  state: '',
  pinCode: '',
};

const INDIAN_STATES_AND_UTS = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
];

function normalizeMobileNumber(rawValue) {
  let digits = String(rawValue || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return digits;
}

function validateForm(form) {
  const errors = {};

  if (!form.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  }

  const mobileDigits = normalizeMobileNumber(form.mobileNumber);
  if (!form.mobileNumber.trim()) {
    errors.mobileNumber = 'Mobile number is required.';
  } else if (!/^[6-9]\d{9}$/.test(mobileDigits)) {
    errors.mobileNumber = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (!form.houseNumber.trim()) {
    errors.houseNumber = 'House / flat number is required.';
  }

  if (!form.street.trim()) {
    errors.street = 'Street / area is required.';
  }

  if (!form.city.trim()) {
    errors.city = 'City is required.';
  }

  if (!form.state.trim()) {
    errors.state = 'Please select your state.';
  }

  const pinDigits = form.pinCode.trim();
  if (!pinDigits) {
    errors.pinCode = 'PIN code is required.';
  } else if (!/^[1-9]\d{5}$/.test(pinDigits)) {
    errors.pinCode = 'Enter a valid 6-digit PIN code.';
  }

  return errors;
}

function sanitizeToken(rawToken) {
  const trimmed = String(rawToken || '').trim();
  if (!trimmed) return '';
  return /^[A-Za-z0-9_-]{4,128}$/.test(trimmed) ? trimmed : '';
}

export default function DeliveryAddressPage() {
  const [searchParams] = useSearchParams();
  const { settings } = useSettings();

  const rawToken =
    searchParams.get('token') ||
    searchParams.get('order_token') ||
    searchParams.get('orderToken') ||
    '';
  const orderToken = useMemo(() => sanitizeToken(rawToken), [rawToken]);
  const hasInvalidToken = Boolean(rawToken.trim()) && !orderToken;

  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedSubmission, setConfirmedSubmission] = useState(null);

  const catalogueUrl = getWhatsAppCatalogueUrl(settings);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Delivery Address | Nayana Sri Pickles';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValue =
      name === 'pinCode' ? value.replace(/\D/g, '').slice(0, 6) : value;

    setForm((prev) => ({ ...prev, [name]: nextValue }));
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const updated = { ...prev };
      delete updated[name];
      return updated;
    });

    if (submitStatus.type === 'error') {
      setSubmitStatus({ type: '', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitStatus({ type: '', message: '' });

    if (!orderToken) {
      setSubmitStatus({
        type: 'error',
        message: hasInvalidToken
          ? 'The order token in this link appears invalid. Please open the exact link shared with you on WhatsApp.'
          : 'A valid order token is required in the URL. Please open the unique delivery address link shared with you on WhatsApp.',
      });
      return;
    }

    const errors = validateForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitStatus({
        type: 'error',
        message: 'Please correct the highlighted fields and try again.',
      });
      const firstErrorField = Object.keys(errors)[0];
      const target = document.getElementById(`delivery-${firstErrorField}`);
      if (target) target.focus();
      return;
    }

    const payload = {
      orderToken,
      fullName: form.fullName.trim(),
      mobileNumber: normalizeMobileNumber(form.mobileNumber),
      houseNumber: form.houseNumber.trim(),
      street: form.street.trim(),
      landmark: form.landmark.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      pinCode: form.pinCode.trim(),
    };

    setIsSubmitting(true);

    try {
      const response = await fetch(SUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const contentType = response.headers.get('content-type') || '';
      const isJson = contentType.includes('application/json');
      const data = isJson ? await response.json().catch(() => null) : null;

      if (!response.ok || !isJson || data?.ok !== true) {
        if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
          setFieldErrors(data.fieldErrors);
        }

        const errorMessage =
          data?.error ||
          (!isJson
            ? 'Delivery address submission endpoint is unavailable right now. Please try again once the server is connected.'
            : 'Unable to confirm your delivery address with our server. Please try again.');

        setSubmitStatus({
          type: 'error',
          message: errorMessage,
        });
        return;
      }

      setConfirmedSubmission({
        orderToken: data.orderToken || payload.orderToken,
        fullName: payload.fullName,
        mobileNumber: payload.mobileNumber,
        houseNumber: payload.houseNumber,
        street: payload.street,
        landmark: payload.landmark,
        city: payload.city,
        state: payload.state,
        pinCode: payload.pinCode,
      });
      setSubmitStatus({
        type: 'success',
        message: data.message || 'Your delivery address has been received and confirmed.',
      });
      setFieldErrors({});
      setForm(INITIAL_FORM);
    } catch {
      setSubmitStatus({
        type: 'error',
        message:
          'Could not reach the server to confirm your address. Please check your connection and try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-banner">
        <img
          src="/images/promo-banner.jpg"
          alt="Delivery Address - Nayana Sri Pickles"
          className="page-banner-img"
        />
        <div className="page-banner-overlay" />
        <div className="container page-banner-content">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">Delivery Address</span>
          </nav>
          <h1 className="page-banner-title">Delivery Address</h1>
          <div className="page-banner-accent" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="delivery-grid">
            {/* Order Summary / Instructions Panel */}
            <aside className="contact-info-panel delivery-info-panel">
              <h2>Order Delivery Details</h2>
              <p className="contact-info-lead">
                Enter your complete shipping address so we can pack and dispatch your homemade
                pickles safely to your doorstep.
              </p>

              <div className="delivery-token-box">
                <div className="delivery-token-label">Order Token</div>
                {orderToken ? (
                  <div className="delivery-token-value" data-testid="order-token">
                    {orderToken}
                  </div>
                ) : (
                  <div className="delivery-token-missing">
                    {hasInvalidToken ? 'Invalid token format' : 'Not detected in URL'}
                  </div>
                )}
              </div>

              <div className="contact-detail-list delivery-highlights">
                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="contact-detail-label">Accurate Dispatch</div>
                    <div className="contact-detail-value">
                      Include house number, street, and 6-digit PIN code for smooth delivery.
                    </div>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <div className="contact-detail-label">Confirmed by Server</div>
                    <div className="contact-detail-value">
                      We only mark your address as submitted once our server confirms receipt.
                    </div>
                  </div>
                </div>
              </div>

              <div className="delivery-help-actions">
                <a
                  href={catalogueUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light"
                >
                  Open WhatsApp Catalogue
                </a>
                <Link to="/" className="delivery-back-link">
                  <ArrowLeft size={16} />
                  <span>Back to Home</span>
                </Link>
              </div>
            </aside>

            {/* Address Form or Confirmed State */}
            <div className="contact-form-card delivery-form-card">
              {confirmedSubmission ? (
                <div className="delivery-confirmation" role="status" aria-live="polite">
                  <div className="delivery-confirmation-icon">
                    <CheckCircle2 size={36} />
                  </div>
                  <h2>Address Confirmed</h2>
                  <p>{submitStatus.message}</p>

                  <div className="delivery-confirmation-summary">
                    <div className="delivery-summary-row">
                      <span>Order Token</span>
                      <strong>{confirmedSubmission.orderToken}</strong>
                    </div>
                    <div className="delivery-summary-row">
                      <span>Recipient</span>
                      <strong>{confirmedSubmission.fullName}</strong>
                    </div>
                    <div className="delivery-summary-row">
                      <span>Mobile Number</span>
                      <strong>+91 {confirmedSubmission.mobileNumber}</strong>
                    </div>
                    <div className="delivery-summary-row">
                      <span>Address</span>
                      <strong>
                        {confirmedSubmission.houseNumber}, {confirmedSubmission.street}
                        {confirmedSubmission.landmark
                          ? `, ${confirmedSubmission.landmark}`
                          : ''}
                        , {confirmedSubmission.city}, {confirmedSubmission.state} -{' '}
                        {confirmedSubmission.pinCode}
                      </strong>
                    </div>
                  </div>

                  <div className="delivery-confirmation-actions">
                    <Link to="/" className="btn btn-primary">
                      Continue Browsing
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <h2>Shipping Address Form</h2>
                  <p>
                    All fields marked with <span className="delivery-required-mark">*</span> are
                    required. Landmark is optional.
                  </p>

                  {!orderToken && (
                    <div className="alert-banner alert-banner--warning" role="alert">
                      <Info size={18} />
                      <span>
                        {hasInvalidToken
                          ? 'The order token in the URL is invalid. Please use the exact link sent to you on WhatsApp.'
                          : 'No order token found in the URL. Please open the unique delivery address link sent to you on WhatsApp (e.g., ?token=YOUR_TOKEN).'}
                      </span>
                    </div>
                  )}

                  {submitStatus.message && submitStatus.type === 'error' && (
                    <div className="alert-banner alert-banner--error" role="alert">
                      <AlertCircle size={18} />
                      <span>{submitStatus.message}</span>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate>
                    <input type="hidden" name="orderToken" value={orderToken} />

                    <div className="form-group">
                      <label htmlFor="delivery-fullName" className="form-label">
                        Full Name <span className="delivery-required-mark">*</span>
                      </label>
                      <input
                        id="delivery-fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        className={`form-control ${fieldErrors.fullName ? 'is-invalid' : ''}`}
                        placeholder="Enter recipient's full name"
                        value={form.fullName}
                        onChange={handleChange}
                        aria-invalid={Boolean(fieldErrors.fullName)}
                        aria-describedby={
                          fieldErrors.fullName ? 'error-fullName' : undefined
                        }
                        required
                      />
                      {fieldErrors.fullName && (
                        <p id="error-fullName" className="delivery-field-error" role="alert">
                          {fieldErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="delivery-mobileNumber" className="form-label">
                        Mobile Number <span className="delivery-required-mark">*</span>
                      </label>
                      <input
                        id="delivery-mobileNumber"
                        name="mobileNumber"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        className={`form-control ${
                          fieldErrors.mobileNumber ? 'is-invalid' : ''
                        }`}
                        placeholder="10-digit mobile number (e.g., 9876543210)"
                        value={form.mobileNumber}
                        onChange={handleChange}
                        aria-invalid={Boolean(fieldErrors.mobileNumber)}
                        aria-describedby={
                          fieldErrors.mobileNumber ? 'error-mobileNumber' : undefined
                        }
                        required
                      />
                      {fieldErrors.mobileNumber && (
                        <p
                          id="error-mobileNumber"
                          className="delivery-field-error"
                          role="alert"
                        >
                          {fieldErrors.mobileNumber}
                        </p>
                      )}
                    </div>

                    <div className="delivery-form-row">
                      <div className="form-group">
                        <label htmlFor="delivery-houseNumber" className="form-label">
                          House Number <span className="delivery-required-mark">*</span>
                        </label>
                        <input
                          id="delivery-houseNumber"
                          name="houseNumber"
                          type="text"
                          autoComplete="address-line1"
                          className={`form-control ${
                            fieldErrors.houseNumber ? 'is-invalid' : ''
                          }`}
                          placeholder="Door / Flat / House No."
                          value={form.houseNumber}
                          onChange={handleChange}
                          aria-invalid={Boolean(fieldErrors.houseNumber)}
                          aria-describedby={
                            fieldErrors.houseNumber ? 'error-houseNumber' : undefined
                          }
                          required
                        />
                        {fieldErrors.houseNumber && (
                          <p
                            id="error-houseNumber"
                            className="delivery-field-error"
                            role="alert"
                          >
                            {fieldErrors.houseNumber}
                          </p>
                        )}
                      </div>

                      <div className="form-group">
                        <label htmlFor="delivery-street" className="form-label">
                          Street <span className="delivery-required-mark">*</span>
                        </label>
                        <input
                          id="delivery-street"
                          name="street"
                          type="text"
                          autoComplete="address-line2"
                          className={`form-control ${fieldErrors.street ? 'is-invalid' : ''}`}
                          placeholder="Street name, colony, or area"
                          value={form.street}
                          onChange={handleChange}
                          aria-invalid={Boolean(fieldErrors.street)}
                          aria-describedby={
                            fieldErrors.street ? 'error-street' : undefined
                          }
                          required
                        />
                        {fieldErrors.street && (
                          <p id="error-street" className="delivery-field-error" role="alert">
                            {fieldErrors.street}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="delivery-landmark" className="form-label">
                        Landmark <span className="delivery-optional-label">(Optional)</span>
                      </label>
                      <input
                        id="delivery-landmark"
                        name="landmark"
                        type="text"
                        className="form-control"
                        placeholder="Nearby temple, school, or well-known spot"
                        value={form.landmark}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="delivery-form-row">
                      <div className="form-group">
                        <label htmlFor="delivery-city" className="form-label">
                          City <span className="delivery-required-mark">*</span>
                        </label>
                        <input
                          id="delivery-city"
                          name="city"
                          type="text"
                          autoComplete="address-level2"
                          className={`form-control ${fieldErrors.city ? 'is-invalid' : ''}`}
                          placeholder="Enter city or town"
                          value={form.city}
                          onChange={handleChange}
                          aria-invalid={Boolean(fieldErrors.city)}
                          aria-describedby={fieldErrors.city ? 'error-city' : undefined}
                          required
                        />
                        {fieldErrors.city && (
                          <p id="error-city" className="delivery-field-error" role="alert">
                            {fieldErrors.city}
                          </p>
                        )}
                      </div>

                      <div className="form-group">
                        <label htmlFor="delivery-state" className="form-label">
                          State <span className="delivery-required-mark">*</span>
                        </label>
                        <select
                          id="delivery-state"
                          name="state"
                          autoComplete="address-level1"
                          className={`form-control ${fieldErrors.state ? 'is-invalid' : ''}`}
                          value={form.state}
                          onChange={handleChange}
                          aria-invalid={Boolean(fieldErrors.state)}
                          aria-describedby={fieldErrors.state ? 'error-state' : undefined}
                          required
                        >
                          <option value="">Select state / UT</option>
                          {INDIAN_STATES_AND_UTS.map((stateName) => (
                            <option key={stateName} value={stateName}>
                              {stateName}
                            </option>
                          ))}
                        </select>
                        {fieldErrors.state && (
                          <p id="error-state" className="delivery-field-error" role="alert">
                            {fieldErrors.state}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="form-group delivery-pin-group">
                      <label htmlFor="delivery-pinCode" className="form-label">
                        PIN Code <span className="delivery-required-mark">*</span>
                      </label>
                      <input
                        id="delivery-pinCode"
                        name="pinCode"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        autoComplete="postal-code"
                        className={`form-control ${fieldErrors.pinCode ? 'is-invalid' : ''}`}
                        placeholder="6-digit PIN code"
                        value={form.pinCode}
                        onChange={handleChange}
                        aria-invalid={Boolean(fieldErrors.pinCode)}
                        aria-describedby={
                          fieldErrors.pinCode ? 'error-pinCode' : undefined
                        }
                        required
                      />
                      {fieldErrors.pinCode && (
                        <p id="error-pinCode" className="delivery-field-error" role="alert">
                          {fieldErrors.pinCode}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary btn-lg delivery-submit-btn"
                      disabled={isSubmitting || !orderToken}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={18} className="delivery-btn-spinner" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <span>Submit Address</span>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
