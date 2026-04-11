import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { WelcomePopup } from './WelcomePopup';
import { FloatingLinks } from './FloatingLinks';
import { useLang } from '../contexts/LanguageContext';
import { LANGUAGES, Lang } from '../i18n/translations';

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { lang, setLang, t } = useLang();
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mx = useRef(0);
  const my = useRef(0);
  const rx = useRef(0);
  const ry = useRef(0);
  const rafRef = useRef<number>(0);

  const NAV_LINKS = [
    { to: '/', label: t.nav.home },
    { to: '/inspiracao', label: t.nav.inspiracao },
    { to: '/conteudo', label: t.nav.conteudo },
    { to: '/tempo', label: t.nav.tempo },
    { to: '/crescer', label: t.nav.crescer },
    { to: '/monetizar', label: t.nav.monetizar },
    { to: '/reels', label: t.nav.reels },
    { to: '/seguranca', label: t.nav.seguranca },
  ];

  const NAV_LINKS_FOOTER = [
    ...NAV_LINKS,
    { to: '/links', label: t.nav.links.replace('✨ ', '') },
    { to: '/fontes', label: t.nav.fontes },
  ];

  const ALL_NAV_LINKS = [
    ...NAV_LINKS,
    { to: '/links', label: t.nav.links },
    { to: '/fontes', label: t.nav.fontes },
  ];

  const tickerContent = [...t.ticker, ...t.ticker];
  const currentLang = LANGUAGES.find(l => l.code === lang)!;

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;
    const onMove = (e: MouseEvent) => {
      mx.current = e.clientX;
      my.current = e.clientY;
      cursor.style.left = mx.current - 6 + 'px';
      cursor.style.top = my.current - 6 + 'px';
    };
    const animRing = () => {
      rx.current += (mx.current - rx.current - 18) * 0.12;
      ry.current += (my.current - ry.current - 18) * 0.12;
      if (ring) {
        ring.style.left = rx.current + 'px';
        ring.style.top = ry.current + 'px';
      }
      rafRef.current = requestAnimationFrame(animRing);
    };
    document.addEventListener('mousemove', onMove);
    rafRef.current = requestAnimationFrame(animRing);
    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    const els = document.querySelectorAll('a,button,.card');
    const onEnter = () => cursor.style.transform = 'scale(2.5)';
    const onLeave = () => cursor.style.transform = 'scale(1)';
    els.forEach(el => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });
    return () => {
      els.forEach(el => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  });

  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 65);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  });

  return (
    <>
      <WelcomePopup />
      <FloatingLinks />
      <div className="cursor" ref={cursorRef} id="cursor"></div>
      <div className="cursor-ring" ref={ringRef} id="cursorRing"></div>
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>

      <header>
        <Link to="/" className="logo" onClick={() => setMobileOpen(false)}>Insta com Cátia Creator</Link>
        <nav>
          {NAV_LINKS.map(({ to, label }) => (
            <Link key={to} to={to} className={location === to ? 'active' : ''}>{label}</Link>
          ))}
          <Link to="/links" className="nav-links-btn">{t.nav.links}</Link>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
          {/* Language picker */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setLangOpen(o => !o)}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.35rem',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '20px',
                color: 'rgba(255,255,255,0.7)',
                fontSize: '0.68rem', fontWeight: 700,
                padding: '0.35rem 0.75rem',
                cursor: 'pointer',
                letterSpacing: '0.04em',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(254,218,119,0.35)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
            >
              <span>{currentLang.flag}</span>
              <span>{currentLang.label}</span>
              <span style={{ opacity: 0.5, fontSize: '0.6rem' }}>▾</span>
            </button>
            {langOpen && (
              <div style={{
                position: 'absolute', top: 'calc(100% + 6px)', right: 0,
                background: '#111', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px', overflow: 'hidden',
                boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                zIndex: 9999, minWidth: '120px',
              }}>
                {LANGUAGES.map(l => (
                  <button
                    key={l.code}
                    onClick={() => { setLang(l.code as Lang); setLangOpen(false); }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '0.6rem',
                      width: '100%', padding: '0.65rem 1rem',
                      background: lang === l.code ? 'rgba(254,218,119,0.08)' : 'transparent',
                      border: 'none', color: lang === l.code ? '#FEDA77' : 'rgba(255,255,255,0.55)',
                      fontSize: '0.78rem', fontWeight: 600,
                      cursor: 'pointer', textAlign: 'left',
                      transition: 'background 0.15s',
                    }}
                    onMouseEnter={e => { if (lang !== l.code) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)'; }}
                    onMouseLeave={e => { if (lang !== l.code) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                  >
                    <span style={{ fontSize: '1rem' }}>{l.flag}</span>
                    <span>{l.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="nav-badge">
            <div className="nav-dot"></div>
            2026
          </div>
        </div>

        <button className="hamburger" onClick={() => setMobileOpen(o => !o)} aria-label="Menu">
          {mobileOpen ? '✕' : '☰'}
        </button>
      </header>

      {mobileOpen && (
        <div className="mobile-nav-overlay" onClick={() => setMobileOpen(false)}>
          <nav className="mobile-nav" onClick={e => e.stopPropagation()}>
            <div className="mobile-nav-logo">Insta com Cátia Creator</div>
            {/* Language switcher inside mobile menu */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              {LANGUAGES.map(l => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code as Lang)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.3rem',
                    padding: '0.35rem 0.7rem', borderRadius: '20px',
                    background: lang === l.code ? 'rgba(254,218,119,0.12)' : 'rgba(255,255,255,0.04)',
                    border: lang === l.code ? '1px solid rgba(254,218,119,0.3)' : '1px solid rgba(255,255,255,0.07)',
                    color: lang === l.code ? '#FEDA77' : 'rgba(255,255,255,0.4)',
                    fontSize: '0.7rem', fontWeight: 700, cursor: 'pointer',
                  }}
                >
                  {l.flag} {l.label}
                </button>
              ))}
            </div>
            {ALL_NAV_LINKS.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={location === to ? 'mobile-nav-link active' : 'mobile-nav-link'}
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* Close lang dropdown when clicking outside */}
      {langOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9998 }} onClick={() => setLangOpen(false)} />
      )}

      <div className="ticker-wrap">
        <div className="ticker">
          {tickerContent.map((item, i) => (
            <span key={i} className="ticker-item">
              <span className="ticker-dot"></span>
              {item}
            </span>
          ))}
        </div>
      </div>

      <main style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </main>

      <footer>
        <div className="footer-logo">Insta com Cátia Creator</div>
        <div className="footer-links">
          {NAV_LINKS_FOOTER.map(({ to, label }) => (
            <Link key={to} to={to}>{label}</Link>
          ))}
        </div>
        <div className="footer-note">{t.footer.note}</div>
      </footer>
    </>
  );
}
