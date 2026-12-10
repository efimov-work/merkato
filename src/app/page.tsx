import Link from 'next/link';
import Hero from '@/components/Hero';
import { buildJsonLd } from '@/lib/seo';

const shortcuts = [
  { id: 'object', href: '/complex', title: 'О комплексе', note: 'Корпуса, двор, бассейн и фотографии.' },
  { id: 'plans', href: '/apartments', title: 'Планировки', note: 'Сравните три формата квартир.' },
  { id: 'location', href: '/location', title: 'Район', note: 'Карта и маршруты от комплекса.' },
  { id: 'calc', href: '/purchase', title: 'Покупка и аренда', note: 'Вторичный рынок и калькулятор аренды.' },
  { id: 'sochi', href: '/guide', title: 'Гид покупателя', note: 'Цены, осмотр, документы и содержание квартиры.' },
  { id: 'request', href: '/contacts#request', title: 'Контакты', note: 'Обсудить подбор или просмотр квартиры.' }
];

export default function Page() {
  return (
    <>
      <main id="main-content">
        <Hero />
        <section className="home-links" aria-labelledby="explore">
          <div className="page-wrap">
            <h2 id="explore">Что посмотреть</h2>
            <ul className="shortcuts">
              {shortcuts.map(({ id, href, title, note }) => (
                <li key={href} id={id} data-r="up">
                  <Link href={href}><strong>{title} →</strong><span>{note}</span></Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, '\\u003c') }} />
    </>
  );
}
