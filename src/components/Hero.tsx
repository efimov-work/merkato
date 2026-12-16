import { ArrowUpRight, MapPin } from 'lucide-react';
import Link from 'next/link';
import { asset } from '@/lib/asset';
import { COMPLEX, HERO_FACTS } from '@/lib/content';
import { requestHref } from '@/lib/interest';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.media} aria-hidden="true">
        <img
          className={styles.photo}
          src={asset('/assets/gallery-1.webp')}
          alt="Корпуса ЖК Mercato в окружении зелени и бассейн на территории"
          width={1500}
          height={1000}
          fetchPriority="high"
          decoding="async"
        />
        <div className={styles.scrim} />
      </div>

      <div className={styles.inner}>
        <div className={styles.copy}>
          <div className={styles.meta}>
            <Link href="/location" className={styles.addrLink}>
              <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>{COMPLEX.locality}, {COMPLEX.district}, {COMPLEX.street}</span>
            </Link>
          </div>

          <h1 id="hero-heading" className={styles.title}>
            ЖК Mercato у парка «Дендрарий»
          </h1>

          <p className={styles.lead}>
            Готовый дом премиум-класса в Сочи: статус жилых квартир, три 18-этажных корпуса, подогреваемый infinity-бассейн и подземный паркинг.
          </p>

          <div className={styles.actions}>
            <a className={styles.primary} href="#plans">
              Смотреть планировки
            </a>
            <Link className={styles.secondary} href={requestHref('Подборка актуальных квартир в ЖК Mercato')}>
              Узнать цены <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <dl className={styles.facts}>
          {HERO_FACTS.map((item) => (
            <div key={item.text} className={styles.fact}>
              <dd>{item.value}</dd>
              <dt>{item.text}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
