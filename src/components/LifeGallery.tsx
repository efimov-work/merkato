'use client';

import { asset } from '@/lib/asset';
import ImageGallery from './ImageGallery';
import styles from '@/app/site.module.css';

const LIFE_PHOTOS = [
  {
    src: asset('/assets/infra-pool.webp'),
    alt: 'Инфинити-бассейн с подогревом и шезлонгами с видом на Чёрное море в ЖК Mercato',
    label: 'Подогреваемый инфинити-бассейн с видом на море'
  },
  {
    src: asset('/assets/object-sea.webp'),
    alt: 'Вид на Чёрное море от корпусов ЖК Mercato',
    label: 'Панорамный вид на Чёрное море с верхних этажей'
  },
  {
    src: asset('/assets/infra-lounge.webp'),
    alt: 'Лаунж-зона отдыха у бассейна в ЖК Mercato',
    label: 'Лаунж-зона, воркаут и охраняемый двор без сквозного проезда'
  }
] as const;

export default function LifeGallery() {
  return (
    <ImageGallery
      title="Территория и виды ЖК Mercato"
      images={LIFE_PHOTOS}
      className={styles.lifeGrid}
      thumbnailClassName={styles.lifeCard}
      thumbnailWidth={1200}
      thumbnailHeight={630}
    />
  );
}
