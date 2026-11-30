'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';

export default function AdminBusinessPage() {
  const t = useTranslations('admin');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-white">{t('business_title')}</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>
          {t('business_subtitle')}
        </p>
      </div>

      <div
        className="rounded-2xl border border-white/10 p-12 text-center"
        style={{ backgroundColor: 'var(--color-secondary)' }}
      >
        <p className="text-white font-semibold mb-2">{t('business_wip_title')}</p>
        <p className="text-sm mb-6" style={{ color: 'var(--color-text-secondary)' }}>
          {t('business_wip_desc')}
        </p>
        <Link
          href="/admin/news/new"
          className="px-5 py-2.5 rounded-xl font-bold text-sm inline-block"
          style={{ backgroundColor: 'var(--color-accent)', color: 'white' }}
        >
          {t('business_create_article')}
        </Link>
      </div>
    </div>
  );
}
