'use client';

import { ArrowUpRight, Check } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { PLANS } from '@/lib/content';
import { requestHref } from '@/lib/interest';
import ImageGallery from './ImageGallery';
import styles from './PlanSpread.module.css';

const ROOM_HIGHLIGHTS: Record<string, string[]> = {
  '1-room': ['Изолированная спальня', 'Кухня-гостиная', 'Ключи в день сделки'],
  '2-room': ['Просторная гостиная', 'Отдельная спальня и гардеробная', 'Подходит для ипотеки'],
  '3-room': ['Две изолированные спальни', 'Большая общая гостиная', 'Постоянная регистрация']
};

export default function PlanSpread({ compact = false }: { compact?: boolean }) {
  const [index, setIndex] = useState(0);
  const current = PLANS[index];
  const highlights = ROOM_HIGHLIGHTS[current.id] ?? [];

  const images = PLANS.map((plan) => ({
    src: plan.img,
    alt: plan.alt,
    label: `${plan.tab}, ${plan.area}`,
    detail: plan.detail,
    requestUrl: requestHref(`Планировка: ${plan.tab}, ${plan.area}`)
  }));

  return (
    <div className={styles.board}>
      <div className={styles.info}>
        <div className={styles.tabs} role="group" aria-label="Выбрать формат квартиры">
          {PLANS.map((plan, i) => (
            <button
              key={plan.id}
              type="button"
              className={styles.tab}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              <span>{plan.tab}</span>
              <small>{plan.area}</small>
            </button>
          ))}
        </div>

        <div className={styles.areaBlock} aria-live="polite">
          <strong key={current.area} className={styles.areaValue}>
            {current.area}
          </strong>
          <span className={styles.areaSub}>{current.tab}, потолки 3 м, статус «квартира»</span>
        </div>

        <ul className={styles.chips}>
          {highlights.map((item) => (
            <li key={item}>
              <Check size={14} strokeWidth={2} aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p className={styles.description}>{current.detail}</p>

        <dl className={styles.meta}>
          <div>
            <dt>Остекление</dt>
            <dd>Панорамное</dd>
          </div>
          <div>
            <dt>Сценарий</dt>
            <dd>{current.rent}</dd>
          </div>
          <div>
            <dt>Пентхаусы</dt>
            <dd>3 на 17–18 этажах</dd>
          </div>
        </dl>

        <div className={styles.actions}>
          <Link className={styles.primaryBtn} href={images[index].requestUrl}>
            Получить прайс и фото <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden />
          </Link>
          {compact && (
            <Link className={styles.secondaryLink} href="/apartments">
              Все планировки и пентхаусы
            </Link>
          )}
        </div>
      </div>

      <div className={styles.blueprintCol}>
        <ImageGallery
          title={`${current.tab}, ${current.area}`}
          images={images}
          selectedIndex={index}
          onSelect={setIndex}
          className={styles.sheetList}
          thumbnailClassName={styles.sheet}
          thumbnailWidth={840}
          thumbnailHeight={596}
        />
      </div>
    </div>
  );
}
