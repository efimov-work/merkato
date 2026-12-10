'use client';

import { useEffect, useRef } from 'react';

type Item = { img: string; alt: string; caption: string };

export default function ImageViewer({
  items, index, onChange, onClose
}: {
  items: Item[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchStart = useRef(0);
  const trigger = useRef<HTMLElement>(null);
  const item = items[index];
  const move = (direction: number) => onChange((index + direction + items.length) % items.length);

  useEffect(() => {
    const element = dialog.current;
    const overflow = document.body.style.overflow;
    if (!element) return;
    if (!trigger.current && document.activeElement instanceof HTMLElement) trigger.current = document.activeElement;
    if (!element.open) element.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
      requestAnimationFrame(() => {
        if (!element.open || !element.isConnected) trigger.current?.focus({ preventScroll: true });
      });
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="image-viewer"
      aria-label="Просмотр изображений"
      onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <figure>
        <button type="button" className="viewer-close" autoFocus onClick={() => dialog.current?.close()} aria-label="Закрыть просмотр">×</button>
        <img
          key={item.img}
          src={item.img}
          alt={item.alt}
          onTouchStart={(event) => { touchStart.current = event.changedTouches[0].screenX; }}
          onTouchEnd={(event) => {
            const distance = event.changedTouches[0].screenX - touchStart.current;
            if (Math.abs(distance) > 55) move(distance > 0 ? -1 : 1);
          }}
        />
        <figcaption>
          {items.length > 1 && <button type="button" onClick={() => move(-1)} aria-label="Предыдущее изображение">←</button>}
          <span aria-live="polite">{item.caption} · {index + 1} / {items.length}</span>
          {items.length > 1 && <button type="button" onClick={() => move(1)} aria-label="Следующее изображение">→</button>}
        </figcaption>
      </figure>
    </dialog>
  );
}
