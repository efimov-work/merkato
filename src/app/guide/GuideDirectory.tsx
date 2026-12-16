'use client';

import { Search } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { asset } from '@/lib/asset';
import styles from './guide.module.css';

type ArticleItem = {
  path: string;
  title: string;
  description: string;
  headings: string[];
  image?: { path: string; mode?: 'plan' };
};

type Topic = {
  id: string;
  title: string;
  articles: ArticleItem[];
};

function normalize(value: string) {
  return value.toLowerCase().replaceAll('ё', 'е').replace(/[^а-яa-z0-9]+/g, ' ').trim();
}

export default function GuideDirectory({ topics }: { topics: Topic[] }) {
  const [query, setQuery] = useState('');
  const terms = normalize(query).split(' ').filter(Boolean);

  const results = topics
    .map((group) => ({
      ...group,
      articles: group.articles.filter(({ title, description, headings }) => {
        if (!terms.length) return true;
        const text = normalize([title, description, ...headings].join(' '));
        return terms.every((term) => text.includes(term));
      })
    }))
    .filter((group) => group.articles.length > 0);

  const totalFound = results.reduce((sum, group) => sum + group.articles.length, 0);

  return (
    <>
      <search className={styles.search}>
        <label className={styles.searchField}>
          <Search size={19} strokeWidth={1.8} aria-hidden />
          <input
            type="search"
            aria-label="Поиск по гиду покупателя"
            placeholder="Поиск по статьям: цены, ипотека, бассейн, аренда…"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
          />
        </label>
        <span className={styles.searchStatus} role="status">
          {query.trim() ? `Найдено статей: ${totalFound}` : ''}
        </span>
      </search>

      {results.length > 0 ? (
        <nav aria-label="Темы гида" className={styles.contents}>
          {results.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.title}
            </a>
          ))}
        </nav>
      ) : (
        <div className={styles.emptyState}>
          <p>По запросу «{query}» статей не найдено.</p>
          <button type="button" className={styles.reset} onClick={() => setQuery('')}>
            Показать все статьи
          </button>
        </div>
      )}

      {results.map((section) => (
        <section id={section.id} key={section.id} className={styles.group} aria-labelledby={`heading-${section.id}`}>
          <h2 id={`heading-${section.id}`}>{section.title}</h2>
          <ul className={styles.grid}>
            {section.articles.map((article) => (
              <li key={article.path}>
                <Link href={article.path} className={article.image ? styles.card : `${styles.card} ${styles.textCard}`}>
                  {article.image && (
                    <img
                      className={article.image.mode === 'plan' ? styles.plan : undefined}
                      src={asset(article.image.path)}
                      alt=""
                      width={420}
                      height={230}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <div>
                    <h3>{article.title}</h3>
                    <p>{article.description}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
