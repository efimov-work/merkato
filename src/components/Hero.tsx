import Link from 'next/link';
import { asset } from '@/lib/asset';
import { COMPLEX } from '@/lib/content';
import { HERO_ALT, HERO_SIDE_ALT } from '@/lib/seo';
import { delay } from '@/lib/styles';

export default function Hero() {
  return (
    <section id="top" className="hero-screen">
      <div className="in-hero">
        <img
          data-px="0.16"
          src={asset('/assets/infra-lounge.webp')}
          alt={HERO_ALT}
          width={1000}
          height={1000}
          fetchPriority="high"
          decoding="async"
          style={{ position: 'absolute', inset: '-6% 0 0', width: '100%', height: '112%', objectFit: 'cover', objectPosition: '50% 62%' }}
        />
        <div className="hero-side">
          <img
            src={asset('/assets/hero-1200.webp')}
            srcSet={`${asset('/assets/hero-1200.webp')} 1200w, ${asset('/assets/hero.webp')} 2400w`}
            sizes="45vw"
            alt={HERO_SIDE_ALT}
            width={2400}
            height={1120}
            decoding="async"
          />
        </div>
      </div>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(14,26,36,.54),transparent 36%,rgba(14,26,36,.94)),linear-gradient(90deg,rgba(14,26,36,.37),transparent 75%)' }} />
      <div className="hero-screen__content">
        <p className="in-fade" style={delay(120)}>{COMPLEX.locality} · {COMPLEX.district} · Дом сдан</p>
        <h1 className="in-up" style={delay(240)}>ЖК Mercato в Сочи</h1>
        <p className="in-fade" style={delay(400)}>Квартиры у парка «Дендрарий». {COMPLEX.street}.</p>
        <div className="hero-screen__links in-up" style={delay(520)}>
          <Link className="btn btn--light" href="/apartments">Смотреть планировки</Link>
          <Link className="btn btn--outline" href="/contacts#request">Запросить подбор</Link>
        </div>
      </div>
    </section>
  );
}
