import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Calculator from '@/components/Calculator';
import Complex from '@/components/Complex';
import Gallery from '@/components/Gallery';
import Infrastructure from '@/components/Infrastructure';
import Location from '@/components/Location';
import PlanSpread from '@/components/PlanSpread';
import RequestForm from '@/components/RequestForm';
import { COMPLEX, CONTACTS } from '@/lib/content';
import { guideArticlePath, guideBySlug } from '@/lib/guide';
import { guideMetadata } from '@/lib/guide/metadata';
import { sources } from '@/lib/guide/types';
import { routes, type Section } from '@/lib/navigation';
import styles from '../site.module.css';

type Props = { params: Promise<{ section: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(routes).map((section) => ({ section }));
}

function isSection(section: string): section is Section {
  return Object.hasOwn(routes, section);
}

export async function generateMetadata({ params }: Props) {
  const { section } = await params;
  if (!isSection(section)) notFound();
  const { title, description } = routes[section];
  return guideMetadata(`/${section}`, title, description);
}

function Related({ slugs }: { slugs: string[] }) {
  return (
    <nav className={styles.relatedBand} aria-label="Материалы по теме">
      <h2>Материалы по теме</h2>
      <ul className={styles.relatedList}>
        {slugs.map((slug) => {
          const article = guideBySlug.get(slug);
          return article ? (
            <li key={slug}>
              <Link href={guideArticlePath(slug)}>{article.title}</Link>
            </li>
          ) : null;
        })}
      </ul>
    </nav>
  );
}

function Content({ section }: { section: Section }) {
  switch (section) {
    case 'complex':
      return (
        <>
          <Complex />
          <Infrastructure />
          <Gallery />
          <div className={styles.shell}>
            <Related slugs={['basseyn', 'parking', 'dvor', 'sport', 'osmotr']} />
          </div>
        </>
      );
    case 'apartments':
      return (
        <div className={styles.shell}>
          <PlanSpread />
          <section className={styles.section} aria-labelledby="penthouses-heading">
            <h2 id="penthouses-heading">Пентхаусы на 17 и 18 этажах</h2>
            <p>
              В комплексе предусмотрены три пентхауса на верхних этажах корпусов с панорамным остеклением и открытым обзором на море и парк «Дендрарий».
            </p>
            <div className={styles.actions} style={{ marginTop: 18 }}>
              <Link className={styles.button} href="/contacts?interest=%D0%9F%D0%B5%D0%BD%D1%82%D1%85%D0%B0%D1%83%D1%81%D1%8B%20%D0%BD%D0%B0%2017%E2%80%9318%20%D1%8D%D1%82%D0%B0%D0%B6%D0%B0%D1%85">
                Запросить варианты пентхаусов
              </Link>
            </div>
          </section>
          <Related slugs={['planirovki', 'odnokomnatnye', 'dvuhkomnatnye', 'trehkomnatnye', 'penthausy', 'ceny']} />
        </div>
      );
    case 'location':
      return (
        <>
          <Location />
          <div className={styles.shell}>
            <Related slugs={['adres', 'hostinskiy-raion', 'transport', 'dendrariy', 'do-morya', 'kruglyy-god']} />
          </div>
        </>
      );
    case 'purchase':
      return (
        <div className={styles.shell}>
          <div className={styles.splitFeature} style={{ marginTop: 12, marginBottom: 32 }}>
            <div className={styles.specsCard}>
              <h2>Как проходит покупка</h2>
              <p>
                Все квартиры от застройщика реализованы — сделки проходят напрямую с собственниками с регистрацией перехода права в Росреестре. Доступна покупка за собственные средства и в ипотеку.
              </p>
              <div className={styles.actions} style={{ marginTop: 22 }}>
                <Link className={styles.button} href="/contacts?interest=%D0%9F%D0%BE%D0%B4%D0%B1%D0%BE%D1%80%20%D0%BA%D0%B2%D0%B0%D1%80%D1%82%D0%B8%D1%80%D1%8B%20%D0%B2%20Mercato">
                  Обсудить покупку
                </Link>
                <Link className={styles.secondary} href={guideArticlePath('dokumenty')}>
                  Документы для сделки
                </Link>
              </div>
            </div>

            <div className={styles.specsCard}>
              <h2>Порядок действий</h2>
              <dl className={styles.distanceList} style={{ marginTop: 12 }}>
                <div>
                  <dt>1. Подбор вариантов по площади, этажу и виду</dt>
                  <dd>1–2 дня</dd>
                </div>
                <div>
                  <dt>2. Очный или онлайн-просмотр и проверка ЕГРН</dt>
                  <dd>до сделки</dd>
                </div>
                <div>
                  <dt>3. Расчёт через аккредитив / СБР или ипотеку</dt>
                  <dd>безопасно</dd>
                </div>
                <div>
                  <dt>4. Регистрация в Росреестре и получение ключей</dt>
                  <dd>сразу</dd>
                </div>
              </dl>
            </div>
          </div>

          <Calculator />
          <Related slugs={['kupit-kvartiru', 'ceny', 'ipoteka', 'arenda', 'raschet-dohodnosti', 'rashody']} />
        </div>
      );
    case 'contacts':
      return (
        <div className={styles.shell}>
          <div className={styles.contactsGrid}>
            <div className={styles.contactCard}>
              <h2>Связаться с консультантом</h2>
              <p style={{ margin: 0 }}>
                Подберём квартиры по площади, этажу и виду, пришлём актуальные предложения и организуем очный или онлайн-просмотр.
              </p>
              <div className={styles.contactItem}>
                <Phone size={19} strokeWidth={1.8} aria-hidden />
                <div>
                  <a href={CONTACTS.phoneHref} style={{ fontWeight: 500, fontSize: '1.1rem' }}>
                    {CONTACTS.phone}
                  </a>
                </div>
              </div>
              <div className={styles.contactItem}>
                <MapPin size={19} strokeWidth={1.8} aria-hidden />
                <div>
                  {COMPLEX.locality}, {COMPLEX.district}, {COMPLEX.street}
                </div>
              </div>
              <div className={styles.contactItem}>
                <Clock size={19} strokeWidth={1.8} aria-hidden />
                <div>Ежедневно с 09:00 до 21:00 по московскому времени</div>
              </div>
              <a
                className={styles.textLink}
                href={sources.map.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Открыть адрес на карте <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden />
              </a>
            </div>

            <div className={styles.contactFormCard} id="request">
              <h2>Запрос цены и подборки</h2>
              <RequestForm />
            </div>
          </div>
        </div>
      );
  }
}

export default async function SectionPage({ params }: Props) {
  const { section } = await params;
  if (!isSection(section)) notFound();
  const { label, title, description } = routes[section];

  return (
    <main id="main-content">
      <div className={styles.shell} style={{ paddingBottom: 16 }}>
        <nav className={styles.breadcrumbs} aria-label="Хлебные крошки">
          <Link href="/">Главная</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{label}</span>
        </nav>
        <div className={styles.intro}>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </div>
      <Content section={section} />
    </main>
  );
}
