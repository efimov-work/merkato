'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { CONTACTS } from '@/lib/content';
import { useLead } from '@/lib/useLead';
import PhoneInput from './PhoneInput';

export default function RequestForm({ theme = 'light' }: { theme?: 'light' | 'dark' }) {
  const { status, error, send } = useLead();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [budget, setBudget] = useState('');
  const [website, setWebsite] = useState('');
  const [interest, setInterest] = useState('');

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get('interest');
    if (value) setInterest(value.slice(0, 300));
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    send({ name, phone, budget, interest, website });
  };

  if (status === 'success') {
    return (
      <div className={`rform rform--${theme}`} role="status">
        <strong className="rform__done-title">Заявка принята</strong>
        <p className="rform__done-text">Контакт сохранён. Если вопрос срочный, позвоните по номеру {CONTACTS.phone}.</p>
      </div>
    );
  }

  return (
    <form className={`rform rform--${theme}`} onSubmit={onSubmit} aria-busy={status === 'sending'}>
      <label className="rform__field">
        <span>Имя (необязательно)</span>
        <input name="name" autoComplete="name" maxLength={200} value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label className="rform__field">
        <span>Телефон</span>
        <PhoneInput className="rform__input" label="Телефон" placeholder="+7" value={phone} onChange={setPhone} />
      </label>
      <label className="rform__field">
        <span>Бюджет или пожелания (необязательно)</span>
        <input name="budget" placeholder="Например: 2 комнаты, вид на море" maxLength={200} value={budget} onChange={(e) => setBudget(e.target.value)} />
      </label>
      <label className="hp" aria-hidden="true">
        <span>Сайт</span>
        <input name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </label>
      <button type="submit" className="rform__submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Отправляем…' : 'Отправить заявку'}
      </button>
      {status === 'error' && error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      <p className="rform__note">
        Телефон нужен для ответа на запрос. Вместо формы можно <a href={CONTACTS.phoneHref}>позвонить напрямую</a>.
      </p>
    </form>
  );
}
