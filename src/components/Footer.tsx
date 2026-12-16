import { MapPin, Phone } from 'lucide-react';
import Link from 'next/link';
import { asset } from '@/lib/asset';
import { COMPLEX, CONTACTS } from '@/lib/content';
import { navigation } from '@/lib/navigation';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Link href="/" className="site-footer__logo-link">
            <img src={asset('/logo.webp')} alt="" width={36} height={34} loading="lazy" />
            <span>ЖК Mercato</span>
          </Link>
          <p className="site-footer__meta">
            <MapPin size={16} strokeWidth={1.8} aria-hidden />
            <span>
              {COMPLEX.locality}, {COMPLEX.district}, {COMPLEX.street}
            </span>
          </p>
          <a href={CONTACTS.phoneHref} className="site-footer__phone">
            <Phone size={16} strokeWidth={1.8} aria-hidden />
            <span>{CONTACTS.phone}</span>
          </a>
        </div>
        <nav className="site-footer__nav" aria-label="Разделы сайта">
          {navigation.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
          <Link href="/site-map">Карта сайта</Link>
        </nav>
      </div>
    </footer>
  );
}
