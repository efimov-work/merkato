'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { comma, group, years } from '@/lib/format';
import { requestHref } from '@/lib/interest';
import styles from './Calculator.module.css';

const NET_SHARE = 0.7;

type SliderProps = {
  label: string;
  value: number;
  text: string;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
};

function Slider({ label, value, text, min, max, step, onChange }: SliderProps) {
  return (
    <label className={styles.slider}>
      <span className={styles.sliderRow}>
        <span>{label}</span>
        <strong>{text}</strong>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={text}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

export default function Calculator() {
  const [price, setPrice] = useState(12);
  const [rate, setRate] = useState(8000);
  const [occ, setOcc] = useState(65);
  const [growth, setGrowth] = useState(0);

  const priceRub = price * 1e6;
  const net = ((rate * 365 * occ) / 100) * NET_SHARE;
  const rentYield = (net / priceRub) * 100;

  const priceText = `${String(price).replace('.', ',')} млн ₽`;
  const rateText = `${group(rate)} ₽`;
  const monthly = `${group(net / 12)} ₽`;

  return (
    <section id="calc" className={styles.wrap} aria-labelledby="calc-heading">
      <div className={styles.head}>
        <h2 id="calc-heading">Калькулятор аренды</h2>
      </div>

      <div className={styles.grid}>
        <div className={styles.controls}>
          <Slider label="Стоимость квартиры в расчёте" value={price} text={priceText} min={8} max={25} step={0.5} onChange={setPrice} />
          <Slider label="Средняя ставка за сутки" value={rate} text={rateText} min={4000} max={20000} step={500} onChange={setRate} />
          <Slider label="Среднегодовая загрузка" value={occ} text={`${occ}%`} min={40} max={90} step={1} onChange={setOcc} />
          <Slider label="Рост стоимости в год" value={growth} text={`${growth}%`} min={0} max={15} step={1} onChange={setGrowth} />
          <p className={styles.note}>
            В модели учтены 25% на доверительное управление и 5% на эксплуатационный резерв. Налоги, ипотека и ремонт рассчитываются отдельно.
          </p>
        </div>

        <div className={styles.result} aria-live="polite">
          <div className={styles.mainMetric}>
            <span>Чистый доход в месяц</span>
            <strong>{monthly}</strong>
          </div>

          <div className={styles.subMetrics}>
            <div>
              <span>Арендная доходность</span>
              <strong>{comma(rentYield)}%</strong>
            </div>
            <div>
              <span>С учётом роста цены</span>
              <strong className={styles.accentValue}>{comma(rentYield + growth)}%</strong>
            </div>
          </div>

          <div className={styles.footer}>
            <span>Простая окупаемость: {years(Math.round((priceRub / net) * 10) / 10)}</span>
            <Link
              className={styles.cta}
              href={requestHref(`Калькулятор: квартира ${priceText}, ставка ${rateText} в сутки, загрузка ${occ}%, рост ${growth}%`)}
            >
              Обсудить расчёт <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
