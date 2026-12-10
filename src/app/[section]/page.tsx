import Link from 'next/link';
import { notFound } from 'next/navigation';
import Calculator from '@/components/Calculator';
import Complex from '@/components/Complex';
import Gallery from '@/components/Gallery';
import Infrastructure from '@/components/Infrastructure';
import Location from '@/components/Location';
import Plans from '@/components/Plans';
import Request from '@/components/Request';
import { CONTACTS } from '@/lib/content';
import { guideArticlePath, guideBySlug } from '@/lib/guide';
import { guideMetadata } from '@/lib/guide/metadata';
import { sources } from '@/lib/guide/types';
import { routes, type Section } from '@/lib/navigation';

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
    <nav className="portal-band" aria-label="Материалы по теме">
      <ul className="page-wrap portal-links">
        {slugs.map((slug) => {
          const article = guideBySlug.get(slug);
          return article && <li key={slug}><Link href={guideArticlePath(slug)}>{article.title}</Link></li>;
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
          <Related slugs={['basseyn', 'parking', 'osmotr']} />
        </>
      );
    case 'apartments':
      return (
        <>
          <Plans />
          <Related slugs={['planirovki', 'ceny', 'osmotr']} />
        </>
      );
    case 'location':
      return (
        <>
          <Location />
          <Related slugs={['adres', 'transport', 'dendrariy', 'do-morya']} />
        </>
      );
    case 'purchase':
      return (
        <>
          <div className="portal-band">
            <div className="page-wrap">
              <p className="portal-note">
                В карточке застройщика все первичные лоты отмечены как проданные. Чтобы купить квартиру у собственника, сначала уточните адрес и параметры предложения, затем сравните расходы на сделку, ремонт и содержание.
              </p>
              <ul className="portal-links">
                <li><a href={sources.developer.url}>Карточка и документы ЖК у застройщика</a></li>
                <li><Link href={guideArticlePath('dokumenty')}>Что проверить у продавца</Link></li>
                <li><Link href="/contacts#request">Обсудить покупку</Link></li>
              </ul>
            </div>
          </div>
          <Calculator />
          <Related slugs={['ceny', 'arenda', 'raschet-dohodnosti', 'rashody']} />
        </>
      );
    case 'contacts':
      return (
        <>
          <div className="portal-band">
            <ul className="page-wrap portal-links">
              <li><a href={CONTACTS.phoneHref}>Позвонить консультанту: {CONTACTS.phone}</a></li>
              <li><a href={sources.map.url}>Адрес ЖК на карте</a></li>
              <li><a href={sources.developer.url}>Контакты застройщика</a></li>
            </ul>
          </div>
          <Request />
        </>
      );
  }
}

export default async function SectionPage({ params }: Props) {
  const { section } = await params;
  if (!isSection(section)) notFound();
  const { label, title, description } = routes[section];

  return (
    <main id="main-content">
      <section className="page-intro">
        <div className="page-wrap">
          <nav className="page-breadcrumbs" aria-label="Хлебные крошки">
            <Link href="/">Главная</Link><span aria-hidden="true">/</span><span aria-current="page">{label}</span>
          </nav>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </section>
      <Content section={section} />
    </main>
  );
}
