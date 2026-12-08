import { Link } from 'react-router-dom';
import { Instagram, Linkedin, MessageCircle, Palette } from 'lucide-react';
import './Footer.css';

const PAGE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: Instagram },
  { label: 'Behance', href: 'https://www.behance.net/', icon: Palette },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: Linkedin },
  { label: 'WhatsApp', href: 'https://wa.me/', icon: MessageCircle },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__identity">
            <Link to="/" className="footer__name">
              Pranav S. Chavan
            </Link>
            <p className="footer__tagline">
              Creative Mind. Visual Stories. Powerful Designs.
            </p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            <ul className="footer__links">
              {PAGE_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__socials" aria-label="Social links">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-link"
                  aria-label={social.label}
                  title={social.label}
                >
                  <Icon size={17} aria-hidden="true" />
                  <span>{social.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {currentYear} Pranav S. Chavan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
