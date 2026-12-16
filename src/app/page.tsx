import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';
import DistrictExplorer from '@/components/DistrictExplorer';
import Hero from '@/components/Hero';
import LifeGallery from '@/components/LifeGallery';
import PlanSpread from '@/components/PlanSpread';
import QuickYieldWidget from '@/components/QuickYieldWidget';
import RequestForm from '@/components/RequestForm';
import { COMPLEX, CONTACTS } from '@/lib/content';
import { buildJsonLd } from '@/lib/seo';
import styles from './site.module.css';

export default function Page() {
  return (
    <>
      <main id="main-content">
        {/* 1. Single-frame sunlit Riviera Hero */}
        <Hero />

        <div className={styles.shell}>
          {/* 2. Interactive Frameless Editorial Showcase */}
          <section className={styles.editorial} aria-labelledby="life-heading">
            <div className={styles.sectionHead}>
              <div>
                <h2 id="life-heading">Закрытая территория у моря</h2>
                <p>Три 18-этажных корпуса с панорамным остеклением, подогреваемым infinity-бассейном, лаунж-зоной и подземным паркингом на 120 мест. Нажмите на любой снимок для просмотра.</p>
              </div>
              <Link className={styles.textLink} href="/complex">
                О комплексе и галерея <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden />
              </Link>
            </div>
            <LifeGallery />
          </section>

          {/* 3. Clean Frameless Floorplans */}
          <section id="plans" className={styles.editorial} aria-labelledby="plans-heading">
            <div className={styles.sectionHead}>
              <div>
                <h2 id="plans-heading">Три базовых формата квартир</h2>
                <p>Выберите формат и нажмите на чертёж, чтобы рассмотреть детали в полном размере.</p>
              </div>
            </div>
            <PlanSpread compact />
          </section>

          {/* 4. Interactive Route Explorer + Live Rental Model */}
          <section className={styles.editorial} aria-labelledby="location-heading">
            <div className={styles.splitFeature}>
              <DistrictExplorer />
              <QuickYieldWidget />
            </div>
          </section>

          {/* 5. Serene Light Consultation Section */}
          <section className={styles.consultSection} aria-labelledby="consult-heading">
            <div className={styles.consultInfo}>
              <h2 id="consult-heading">Подобрать квартиру в ЖК Mercato</h2>
              <p>
                Пришлём актуальные предложения по площади, этажу и виду, организуем очный или онлайн-просмотр комплекса.
              </p>
              <div className={styles.contactRows}>
                <a className={styles.contactRow} href={CONTACTS.phoneHref}>
                  <Phone size={18} strokeWidth={1.8} aria-hidden />
                  <strong>{CONTACTS.phone}</strong>
                </a>
                <div className={styles.contactRow}>
                  <MapPin size={18} strokeWidth={1.8} aria-hidden />
                  <span>{COMPLEX.locality}, {COMPLEX.district}, {COMPLEX.street}</span>
                </div>
                <div className={styles.contactRow}>
                  <Clock size={18} strokeWidth={1.8} aria-hidden />
                  <span>Ежедневно с 09:00 до 21:00 МСК</span>
                </div>
              </div>
            </div>

            <div className={styles.consultForm}>
              <RequestForm theme="light" />
            </div>
          </section>
        </div>
      </main>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, '\\u003c') }} />
    </>
  );
}
