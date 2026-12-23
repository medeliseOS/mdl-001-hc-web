import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';

/* ═══════════════════════════════════════════════════════════════════════════
 * 404 Not Found — Branded error page with SEO-safe response
 * ═══════════════════════════════════════════════════════════════════════════
 * Returns proper 404 status code for crawlers.
 * Provides helpful navigation back to homepage and key pages.
 * ═══════════════════════════════════════════════════════════════════════════ */

export default function NotFound() {
    const t = useTranslations('notFound');

    return (
        <main
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '60vh',
                padding: '2rem',
                textAlign: 'center',
            }}
        >
            <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700, marginBottom: '1rem' }}>
                404
            </h1>
            <p style={{ fontSize: '1.25rem', opacity: 0.7, marginBottom: '2rem', maxWidth: '480px' }}>
                {t('message', { defaultMessage: 'Pagina pe care o cauți nu a fost găsită.' })}
            </p>
            <Link
                href="/"
                style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '0.5rem',
                    backgroundColor: '#10B981',
                    color: '#fff',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'opacity 0.2s',
                }}
            >
                {t('backHome', { defaultMessage: '← Înapoi acasă' })}
            </Link>
        </main>
    );
}
