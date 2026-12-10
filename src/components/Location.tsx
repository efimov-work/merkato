import { asset } from '@/lib/asset';
import { COMPLEX } from '@/lib/content';
import { H2, KICKER, PAD, WRAP } from '@/lib/styles';
import { sources } from '@/lib/guide/types';
import Photo from './Photo';

export default function Location() {
  return (
    <section id="location" style={{ padding: PAD }}>
      <div style={{ ...WRAP, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,480px),1fr))', gap: 'clamp(40px,6vw,96px)', alignItems: 'center' }}>
        <Photo
          src={asset('/assets/hero-1200.webp')}
          alt="ЖК Mercato в Сочи, напротив парка «Дендрарий»"
          parallax={0.12}
          style={{ aspectRatio: '4/5' }}
          imgStyle={{ left: '-30%', width: '160%' }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(28px,4vw,44px)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <span data-r="fade" style={KICKER}>
              Хостинский район
            </span>
            <h2 data-r="up" style={H2}>
              Улица Яна Фабрициуса
            </h2>
            <p data-r="up" data-d="80" style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: '#5A5D63' }}>
              <span>{COMPLEX.street}</span>. При осмотре пройдите путь от своего корпуса до остановки и нужного входа в Дендрарий. Время до моря зависит от выбранного пляжа и маршрута.
            </p>
          </div>
          <a className="btn btn--dark" style={{ alignSelf: 'flex-start' }} href={sources.map.url}>Открыть карту</a>
        </div>
      </div>
    </section>
  );
}
