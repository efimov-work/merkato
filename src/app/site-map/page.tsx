import Link from 'next/link';
import { guideArticlePath, guideSections } from '@/lib/guide';
import { guideMetadata } from '@/lib/guide/metadata';
import { navigation } from '@/lib/navigation';
import styles from '../site.module.css';

export const metadata = guideMetadata('/site-map', 'Карта сайта Mercato', 'Все разделы сайта и статьи гида покупателя ЖК Mercato в Сочи.');

export default function SiteMap() {
  return (
    <main id="main-content" className={styles.shell}>
      <nav className={styles.breadcrumbs} aria-label="Хлебные крошки">
        <Link href="/">Главная</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Карта сайта</span>
      </nav>
      <div className={styles.intro}>
        <h1>Карта сайта</h1>
        <p>Все основные разделы и 30 статей гида покупателя ЖК Mercato.</p>
      </div>

      <section className={styles.section}>
        <h2>Основные разделы</h2>
        <ul className={styles.relatedList} style={{ marginTop: 14 }}>
          {navigation.map(({ href, label }) => (
            <li key={href}>
              <Link href={href}>{label}</Link>
            </li>
          ))}
        </ul>
      </section>

      {guideSections.map((section) => (
        <section key={section.id} className={styles.section}>
          <h2>{section.title}</h2>
          <ul className={styles.relatedList} style={{ marginTop: 14 }}>
            {section.articles.map(({ slug, title }) => (
              <li key={slug}>
                <Link href={guideArticlePath(slug)}>{title}</Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
