import { OBJECT_PHOTOS, SPECS } from '@/lib/content';

export default function Complex() {
  return (
    <section id="object" className="section-band">
      <div className="section-wrap complex-grid">
        <div className="complex-card">
          <h2>Корпуса и характеристики</h2>
          <dl className="complex-specs">
            {SPECS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="complex-photos">
          <figure className="complex-photos__main">
            <img src={OBJECT_PHOTOS.main.img} alt={OBJECT_PHOTOS.main.alt} width={960} height={712} loading="lazy" />
          </figure>
          <figure>
            <img src={OBJECT_PHOTOS.facade.img} alt={OBJECT_PHOTOS.facade.alt} width={480} height={480} loading="lazy" />
          </figure>
          <figure>
            <img src={OBJECT_PHOTOS.sea.img} alt={OBJECT_PHOTOS.sea.alt} width={480} height={480} loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
