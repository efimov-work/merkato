import Link from 'next/link';
import { guideArticlePath, guideSections } from '@/lib/guide';
import { guideMetadata } from '@/lib/guide/metadata';
import { navigation } from '@/lib/navigation';

export const metadata = guideMetadata('/site-map', 'Карта сайта Mercato', 'Все разделы сайта и статьи гида покупателя ЖК Mercato в Сочи.');

export default function SiteMap() {
  return (
    <main id="main-content">
      <section className="page-intro">
        <div className="page-wrap">
          <nav className="page-breadcrumbs" aria-label="Хлебные крошки">
            <Link href="/">Главная</Link><span aria-hidden="true">/</span><span aria-current="page">Карта сайта</span>
          </nav>
          <h1>Карта сайта</h1>
        </div>
      </section>
      <div className="portal-band">
        <div className="page-wrap">
          <h2>Разделы</h2>
          <ul className="portal-links">
            {navigation.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}
          </ul>
          {guideSections.map((section) => (
            <section key={section.id} style={{ marginTop: 36 }}>
              <h2>{section.title}</h2>
              <ul className="portal-links">
                {section.articles.map(({ slug, title }) => <li key={slug}><Link href={guideArticlePath(slug)}>{title}</Link></li>)}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
