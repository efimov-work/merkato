'use client';

import { ArrowUpRight, Calculator } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { group } from '@/lib/format';
import styles from './QuickYieldWidget.module.css';

const SCENARIOS = [
  { id: '1k', label: '1 комн., 37,5 м²', rate: 7500, occ: 68, note: 'Пара или туристы — высокий спрос летом и в межсезонье' },
  { id: '2k', label: '2 комн., 50 м²', rate: 10500, occ: 64, note: 'Семья с ребёнком — баланс посуточной и среднесрочной аренды' },
  { id: '3k', label: '3 комн., 65 м²', rate: 14000, occ: 58, note: 'Длительное проживание семьи или сезонная аренда премиум-класса' }
] as const;

const NET_SHARE = 0.7;

export default function QuickYieldWidget() {
  const [selected, setSelected] = useState(0);
  const [occBoost, setOccBoost] = useState(0);

  const scenario = SCENARIOS[selected];
  const occ = scenario.occ + occBoost;
  const monthlyNet = Math.round(((scenario.rate * 365 * occ) / 100) * NET_SHARE / 12);
  const yearlyNet = monthlyNet * 12;

  return (
    <div className={styles.panel}>
      <h2>Готовый дом для жизни или аренды</h2>
      <p className={styles.lead}>
        Жилые квартиры с регистрацией перехода права в Росреестре и доступной ипотекой. Оцените ориентир арендной модели после вычета 25% управления и 5% эксплуатации:
      </p>

      <div className={styles.tabs} role="group" aria-label="Сценарий аренды по формату">
        {SCENARIOS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className={styles.tab}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className={styles.metrics} aria-live="polite">
        <div className={styles.metricMain}>
          <span>Модельный доход в месяц</span>
          <strong key={`${selected}-${occ}`}>{group(monthlyNet)} ₽</strong>
        </div>
        <div className={styles.metricRow}>
          <div>
            <span>В год (чистыми)</span>
            <strong>{group(yearlyNet)} ₽</strong>
          </div>
          <div>
            <span>Ставка / загрузка</span>
            <strong>{group(scenario.rate)} ₽ / {occ}%</strong>
          </div>
        </div>
      </div>

      <label className={styles.slider}>
        <span>
          <span>Сезонная загрузка</span>
          <strong>{occ}% в год</strong>
        </span>
        <input
          type="range"
          min={-15}
          max={15}
          step={1}
          value={occBoost}
          onChange={(e) => setOccBoost(Number(e.target.value))}
          aria-valuetext={`${occ}% в год`}
        />
      </label>

      <p className={styles.note}>{scenario.note}. Расчёт носит сценарный характер.</p>

      <div className={styles.actions}>
        <Link className={styles.primaryBtn} href="/purchase">
          <Calculator size={17} strokeWidth={1.8} aria-hidden />
          <span>Полный калькулятор</span>
        </Link>
        <Link className={styles.textLink} href="/guide">
          Гид покупателя (30 статей) <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden />
        </Link>
      </div>
    </div>
  );
}
