import { ArrowUpRight, MapPin } from 'lucide-react';
import { asset } from '@/lib/asset';
import { COMPLEX, DISTANCES } from '@/lib/content';
import { sources } from '@/lib/guide/types';

export default function Location() {
  return (
    <section id="location" className="section-band" aria-labelledby="location-heading">
      <div className="section-wrap location-grid">
        <div className="location-photo">
          <img
            src={asset('/assets/hero-1200.webp')}
            alt="ЖК Mercato в Хостинском районе Сочи рядом с парком «Дендрарий»"
            width={800}
            height={600}
            loading="lazy"
          />
        </div>
        <div className="location-body">
          <h2 id="location-heading">Улица Яна Фабрициуса, 2/23М</h2>
          <p>
            Комплекс расположен в {COMPLEX.district} {COMPLEX.locality}, в зелёной зоне рядом с парком «Дендрарий» и быстрым выездом на Курортный проспект и дублёр.
          </p>
          <dl className="distances-list">
            {DISTANCES.map((d) => (
              <div key={d.text}>
                <dt>{d.text}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
          <a className="location-map-btn" href={sources.map.url} target="_blank" rel="noopener noreferrer">
            <MapPin size={18} strokeWidth={1.8} aria-hidden />
            <span>Открыть на Яндекс Картах</span>
            <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
