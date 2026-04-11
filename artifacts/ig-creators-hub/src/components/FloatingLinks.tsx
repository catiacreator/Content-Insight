import { useState } from 'react';

const LINKS = [
  {
    icon: '🏛',
    label: 'Estúdio Creator',
    href: 'https://estudiocreatorbycatia.lovable.app',
  },
  {
    icon: '🛍',
    label: 'Loja Cátia Creator',
    href: 'https://catiacreator.store/loja',
  },
  {
    icon: '🌿',
    label: 'Mentoria Leveza no Digital',
    href: 'https://prelancamento-levezanodigital.replit.app',
  },
  {
    icon: '📸',
    label: '@catiacreator',
    href: 'https://instagram.com/catiacreator',
  },
  {
    icon: '🤖',
    label: 'Biblioteca IA para Criadores',
    href: 'https://replit.com/@catiacreator/IA-para-Criadores',
  },
];

export function FloatingLinks() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{
      position: 'fixed',
      right: '1.2rem',
      bottom: '1.8rem',
      zIndex: 9990,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: '0.5rem',
    }}>
      {open && (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.45rem',
          animation: 'floatLinksIn 0.25s cubic-bezier(0.16,1,0.3,1)',
        }}>
          {LINKS.map(({ icon, label, href }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.7rem',
                background: 'rgba(17,17,17,0.95)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '50px',
                padding: '0.55rem 1rem 0.55rem 0.75rem',
                textDecoration: 'none',
                color: 'rgba(255,255,255,0.75)',
                fontSize: '0.75rem',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                backdropFilter: 'blur(12px)',
                transition: 'all 0.2s',
                boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
                cursor: 'none',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = 'rgba(30,30,30,0.98)';
                el.style.borderColor = 'rgba(197,53,132,0.35)';
                el.style.color = 'white';
                el.style.transform = 'translateX(-4px)';
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = 'rgba(17,17,17,0.95)';
                el.style.borderColor = 'rgba(255,255,255,0.08)';
                el.style.color = 'rgba(255,255,255,0.75)';
                el.style.transform = 'translateX(0)';
              }}
            >
              <span style={{ fontSize: '1rem' }}>{icon}</span>
              {label}
            </a>
          ))}
        </div>
      )}

      <button
        onClick={() => setOpen(o => !o)}
        title="Links da Cátia Creator"
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          background: open
            ? 'rgba(20,20,20,0.98)'
            : 'linear-gradient(135deg,#FEDA77,#F77737,#C13584,#833AB4)',
          border: open ? '1px solid rgba(197,53,132,0.35)' : 'none',
          color: 'white',
          fontSize: open ? '1.1rem' : '1.3rem',
          cursor: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: open
            ? '0 4px 20px rgba(0,0,0,0.4)'
            : '0 4px 24px rgba(197,53,132,0.4)',
          transition: 'all 0.25s cubic-bezier(0.16,1,0.3,1)',
          transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
          flexShrink: 0,
        }}
        onMouseEnter={e => {
          if (!open) (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.1)';
        }}
        onMouseLeave={e => {
          if (!open) (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)';
        }}
      >
        {open ? '✕' : '✨'}
      </button>

      <style>{`
        @keyframes floatLinksIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
