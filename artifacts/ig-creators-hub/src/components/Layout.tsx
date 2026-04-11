import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { WelcomePopup } from './WelcomePopup';
import { FloatingLinks } from './FloatingLinks';

const TICKER_ITEMS = [
  'Reels = 50% do tempo no Instagram',
  '4,5 mil milhões de Reels partilhados por dia',
  'Hook nos primeiros 3 segundos',
  'Saves > Likes no algoritmo 2026',
  'Contas profissionais têm acesso a insights',
  'Meta AI traduz e dubla Reels automaticamente',
  'App Edits — exportação 4K sem marca d\'água',
  'Reels de teste: publica sem risco',
  'Até 20 faixas de áudio num só Reel',
];

const NAV_LINKS = [
  { to: '/', label: 'Início' },
  { to: '/inspiracao', label: 'Inspiração' },
  { to: '/conteudo', label: 'Conteúdo' },
  { to: '/tempo', label: 'Poupar Tempo' },
  { to: '/crescer', label: 'Crescer' },
  { to: '/monetizar', label: 'Monetizar' },
  { to: '/reels', label: 'Reels' },
  { to: '/seguranca', label: 'Segurança' },
];

const NAV_LINKS_FOOTER = [...NAV_LINKS, { to: '/links', label: 'Links' }, { to: '/fontes', label: 'Fontes' }];

const ALL_NAV_LINKS = [
  ...NAV_LINKS,
  { to: '/links', label: '✨ Links' },
  { to: '/fontes', label: 'Fontes' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mx = useRef(0);
  const my = useRef(0);
  const rx = useRef(0);
  const ry = useRef(0);
  const rafRef = useRef<number>(0);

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

  const tickerContent = [...TICKER_ITEMS, ...TICKER_ITEMS];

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
            <Link key={to} to={to} className={location === to ? 'active' : ''}>
              {label}
            </Link>
          ))}
          <Link
            to="/links"
            style={{
              background: location === '/links'
                ? 'linear-gradient(135deg,#FEDA77,#C13584,#833AB4)'
                : 'linear-gradient(135deg,rgba(254,218,119,0.15),rgba(131,58,180,0.15))',
              border: '1px solid rgba(197,53,132,0.3)',
              color: location === '/links' ? 'white' : '#FEDA77',
              textDecoration: 'none',
              fontSize: '0.68rem', fontWeight: 700,
              letterSpacing: '0.05em',
              padding: '0.4rem 0.9rem',
              borderRadius: '20px',
              transition: 'all 0.2s',
              textTransform: 'uppercase' as const,
              whiteSpace: 'nowrap' as const,
              cursor: 'none',
            }}
          >
            ✨ Links
          </Link>
        </nav>
        <div className="nav-badge">
          <div className="nav-dot"></div>
          2026
        </div>
        <button
          className="hamburger"
          onClick={() => setMobileOpen(o => !o)}
          aria-label="Menu"
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </header>

      {mobileOpen && (
        <div className="mobile-nav-overlay" onClick={() => setMobileOpen(false)}>
          <nav className="mobile-nav" onClick={e => e.stopPropagation()}>
            <div className="mobile-nav-logo">Insta com Cátia Creator</div>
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
        <div className="footer-note">iapracriadores.pt · 2026</div>
      </footer>
    </>
  );
}
