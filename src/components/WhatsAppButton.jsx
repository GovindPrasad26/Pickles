import React from 'react';
import { useSettings } from '../context/SettingsContext';

const FALLBACK_WHATSAPP_NUMBER = '918897217273';
const ENV_WHATSAPP_NUMBER = String(import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '');
const RESOLVED_WHATSAPP_NUMBER = ENV_WHATSAPP_NUMBER || FALLBACK_WHATSAPP_NUMBER;
const ENV_WHATSAPP_CATALOGUE_URL = String(import.meta.env.VITE_WHATSAPP_CATALOGUE_URL || '').trim();

export const DEFAULT_WHATSAPP_CATALOGUE_URL =
  ENV_WHATSAPP_CATALOGUE_URL || `https://wa.me/c/${RESOLVED_WHATSAPP_NUMBER}`;

export const DEFAULT_WHATSAPP_CONTACT_URL = `https://wa.me/${RESOLVED_WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hello Nayana Sri Pickles! I would like to enquire about your products.'
)}`;

export function WhatsAppIcon({ size = 18, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
      style={{ flexShrink: 0, display: 'block' }}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z" />
    </svg>
  );
}

export function getWhatsAppCatalogueUrl(settings) {
  const configured = String(settings?.whatsappCatalogueUrl || '').trim();
  if (configured && configured !== '#') {
    return configured;
  }
  return DEFAULT_WHATSAPP_CATALOGUE_URL;
}

export function buildWhatsAppOrderUrl(settings) {
  return getWhatsAppCatalogueUrl(settings);
}

export default function WhatsAppButton({
  label = 'Order Now',
  mode = 'catalogue', // 'catalogue' | 'contact' | 'order'
  variant = 'whatsapp', // 'whatsapp' | 'primary' | 'dark' | 'outline' | 'outline-light'
  size = '',
  iconSize = 18,
  className = '',
  onClick,
}) {
  const { settings } = useSettings();
  const catalogueUrl = getWhatsAppCatalogueUrl(settings);
  const configuredContact = String(settings?.whatsappContactUrl || '').trim();
  const href =
    mode === 'contact'
      ? (configuredContact && configuredContact !== '#' ? configuredContact : DEFAULT_WHATSAPP_CONTACT_URL)
      : catalogueUrl;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`btn btn-${variant} ${size ? `btn-${size}` : ''} ${className}`.trim()}
    >
      <WhatsAppIcon size={iconSize} />
      <span>{label}</span>
    </a>
  );
}
