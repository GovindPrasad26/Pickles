import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { WhatsAppIcon, getWhatsAppCatalogueUrl } from './WhatsAppButton';
import { useSettings } from '../context/SettingsContext';

export default function Footer() {
  const { settings, getSocialUrl } = useSettings();
  const currentYear = new Date().getFullYear();

  const instagramUrl = getSocialUrl('instagram');
  const facebookUrl = getSocialUrl('facebook');
  const catalogueUrl = getWhatsAppCatalogueUrl(settings);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <BrandLogo variant="dark" to="/" />
            <p className="footer-about">
              Authentic homemade Veg Pickles, Non-Veg Pickles, Sun-Dried Seafood, and freshly
              ground Spice Powders prepared with time-honoured family recipes.
            </p>
            <div className="footer-social">
              <a
                href={catalogueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="WhatsApp Business Catalogue"
              >
                <WhatsAppIcon size={17} />
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="Instagram"
              >
                <Instagram size={17} />
              </a>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="Facebook"
              >
                <Facebook size={17} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li>
                <a
                  href={catalogueUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Catalogue
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Categories</h3>
            <ul className="footer-links">
              <li><Link to="/veg-pickles">Veg Pickles</Link></li>
              <li><Link to="/non-veg-pickles">Non-Veg Pickles</Link></li>
              <li><Link to="/dry-fish">Dry Fish</Link></li>
              <li><Link to="/powders">Powders</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Contact Info</h3>
            <ul className="footer-contact-list">
              <li className="footer-contact-item">
                <Phone size={16} />
                <span>
                  {settings?.contactPhone || '8790889354'}
                  {settings?.contactPhone2 ? ` / ${settings.contactPhone2}` : ''}
                </span>
              </li>
              <li className="footer-contact-item">
                <Mail size={16} />
                <span>{settings?.contactEmail || 'nayanasripickles@gmail.com'}</span>
              </li>
              <li className="footer-contact-item">
                <MapPin size={16} />
                <span>{settings?.businessAddress || 'FREZER PETA, DHANAMMA GUDI, KAKINADA'}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Nayana Sri Pickles. All rights reserved.</p>
          <p>
            Browse products here &middot; Check catalogue on{' '}
            <a
              href={catalogueUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#7A0B12', textDecoration: 'underline', fontWeight: 600 }}
            >
              WhatsApp Business
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
