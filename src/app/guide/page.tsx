import Link from 'next/link';
import { guideArticlePath, GUIDE_PATH, guideSections } from '@/lib/guide';
import { guideMetadata } from '@/lib/guide/metadata';
import GuideDirectory from './GuideDirectory';
import styles from './guide.module.css';

const title = 'Гид покупателя ЖК Mercato';
const description = 'Подробные материалы о покупке, ценах, документах, планировках, районе у Дендрария, инфраструктуре и аренде в сданном ЖК Mercato в Сочи.';

export const metadata = guideMetadata(GUIDE_PATH, title, description);

export default function GuideIndex() {
  const topics = guideSections.map((section) => ({
    id: section.id,
    title: section.title,
    articles: section.articles.map((article) => ({
      path: guideArticlePath(article.slug),
      title: article.title,
      description: article.description,
      headings: article.sections.map((s) => s.title),
      image: article.image ? { path: article.image.path, mode: article.image.mode } : undefined
    }))
  }));

  return (
    <main id="main-content" className={styles.shell}>
      <nav aria-label="Хлебные крошки" className={styles.breadcrumbs}>
        <Link href="/">Главная</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Гид покупателя</span>
      </nav>
      <div className={styles.intro}>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <GuideDirectory topics={topics} />
    </main>
  );
}
