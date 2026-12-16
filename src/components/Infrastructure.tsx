import { Check } from 'lucide-react';
import { AMENITIES, INFRA } from '@/lib/content';

export default function Infrastructure() {
  return (
    <section className="section-band" aria-labelledby="infra-heading">
      <div className="section-wrap">
        <div className="section-head">
          <h2 id="infra-heading">Инфраструктура внутри периметра</h2>
          <p>Закрытая охраняемая территория с круглосуточным видеонаблюдением, подогреваемым бассейном, спортивными и детскими площадками.</p>
        </div>

        <div className="infra-grid">
          {INFRA.map((item) => (
            <figure key={item.img} className="infra-card">
              <div className="infra-card__media">
                <img src={item.img} alt={item.alt} loading="lazy" decoding="async" />
              </div>
              <figcaption className="infra-card__caption">
                <h3>{item.title}</h3>
                <p>{item.note}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="amenities-strip">
          <h3>Также на территории комплекса</h3>
          <ul>
            {AMENITIES.map((amenity) => (
              <li key={amenity}>
                <Check size={17} strokeWidth={2} aria-hidden />
                <span>{amenity}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
