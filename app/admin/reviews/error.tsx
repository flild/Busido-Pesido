'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function ReviewsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[admin/reviews] page failed:', error);
  }, [error]);

  return (
    <main className="container narrow" style={{ padding: '80px 0', textAlign: 'center' }}>
      <span className="eyebrow">РАЗДЕЛ ВРЕМЕННО НЕДОСТУПЕН</span>
      <h1 style={{ marginBottom: '1rem' }}>Не удалось открыть отзывы</h1>
      <p className="large" style={{ marginBottom: '2rem' }}>
        Ошибка записана в журнал сервера. Попробуйте загрузить раздел ещё раз.
      </p>
      <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
        <button className="button button-primary" onClick={() => reset()}>
          Попробовать снова
        </button>
        <Link href="/admin" className="button button-ghost">
          В админку
        </Link>
      </div>
    </main>
  );
}