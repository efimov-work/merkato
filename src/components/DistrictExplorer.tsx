'use client';

import { ArrowUpRight, Car, Footprints, MapPin } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { asset } from '@/lib/asset';
import { COMPLEX } from '@/lib/content';
import { sources } from '@/lib/guide/types';
import styles from './DistrictExplorer.module.css';

const ROUTES = [
  {
    id: 'dendrariy',
    place: 'Парк «Дендрарий»',
    time: '5 мин',
    mode: 'walk',
    modeLabel: 'Пешком или 2 мин на авто',
    summary: 'Верхний и нижний парки, канатная дорога и зелёный массив прямо рядом с улицей Яна Фабрициуса.',
    photo: asset('/assets/guide/dendrariy-gardens.webp'),
    alt: 'Зелёные аллеи парка «Дендрарий» в Сочи рядом с ЖК Mercato'
  },
  {
    id: 'sea',
    place: 'Пляжи и набережная',
    time: '10 мин',
    mode: 'car',
    modeLabel: 'На автомобиле',
    summary: 'Прямой спуск к Курортному проспекту и оборудованным пляжам Центрального и Хостинского районов.',
    photo: asset('/assets/object-sea.webp'),
    alt: 'Вид на Чёрное море от ЖК Mercato'
  },
  {
    id: 'station',
    place: 'Ж/д вокзал Сочи',
    time: '15 мин',
    mode: 'car',
    modeLabel: 'На автомобиле',
    summary: 'Удобный выезд без центральных заторов к вокзалу, откуда ходят «Ласточки» в Адлер и на курорты.',
    photo: asset('/assets/gallery-4.webp'),
    alt: 'Аэросъёмка ЖК Mercato и дорожной развязки Хостинского района'
  },
  {
    id: 'airport',
    place: 'Аэропорт Адлер',
    time: '30 мин',
    mode: 'car',
    modeLabel: 'По дублёру Курортного проспекта',
    summary: 'Быстрый выезд на дублёр позволяет доехать до терминала без пересечения плотного центра города.',
    photo: asset('/assets/gallery-5.webp'),
    alt: 'Вид на побережье Сочи и корпуса ЖК Mercato на закате'
  },
  {
    id: 'polyana',
    place: 'Красная Поляна',
    time: '40 мин',
    mode: 'car',
    modeLabel: 'По трассе А-149',
    summary: 'Круглогодичный доступ к горнолыжным трассам, горным маршрутам и СПА-комплексам Красной Поляны.',
    photo: asset('/assets/hero-1200.webp'),
    alt: 'Корпуса ЖК Mercato на фоне зелёных склонов Сочи'
  }
] as const;

export default function DistrictExplorer() {
  const [active, setActive] = useState(0);
  const current = ROUTES[active];

  return (
    <div className={styles.wrap}>
      <figure className={styles.photoBox}>
        <img key={current.photo} src={current.photo} alt={current.alt} width={960} height={540} loading="lazy" />
        <figcaption className={styles.badge}>
          {current.mode === 'walk' ? <Footprints size={15} strokeWidth={1.8} aria-hidden /> : <Car size={15} strokeWidth={1.8} aria-hidden />}
          <span>{current.time} — {current.modeLabel}</span>
        </figcaption>
      </figure>

      <div className={styles.body}>
        <h2 id="location-heading">У парка «Дендрарий»</h2>
        <p className={styles.addr}>
          {COMPLEX.locality}, {COMPLEX.district}, {COMPLEX.street}. Выберите точку, чтобы посмотреть маршрут и время в пути.
        </p>

        <div className={styles.routeList} role="tablist" aria-label="Маршруты от ЖК Mercato">
          {ROUTES.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active === i}
              className={styles.routeBtn}
              onClick={() => setActive(i)}
            >
              <span>{item.place}</span>
              <strong>{item.time}</strong>
            </button>
          ))}
        </div>

        <p className={styles.routeNote} aria-live="polite">
          {current.summary}
        </p>

        <div className={styles.links}>
          <Link className={styles.link} href="/location">
            Подробнее о районе <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden />
          </Link>
          <a className={styles.link} href={sources.map.url} target="_blank" rel="noopener noreferrer">
            <MapPin size={16} strokeWidth={1.8} aria-hidden />
            <span>На Яндекс Картах</span>
          </a>
        </div>
      </div>
    </div>
  );
}
