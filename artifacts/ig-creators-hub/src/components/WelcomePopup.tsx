import { useEffect, useState } from 'react';

export function WelcomePopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 400);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.75)',
        backdropFilter: 'blur(8px)',
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
        animation: 'fadeInOverlay 0.4s ease',
      }}
      onClick={() => setVisible(false)}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: '#111',
          border: '1px solid rgba(197,53,132,0.3)',
          borderRadius: '20px',
          padding: '2.5rem',
          maxWidth: '460px',
          width: '100%',
          position: 'relative',
          boxShadow: '0 0 80px rgba(197,53,132,0.2), 0 0 0 1px rgba(255,255,255,0.04)',
          animation: 'slideUpPopup 0.4s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <div style={{
          position: 'absolute',
          top: '-1px', left: '-1px', right: '-1px',
          height: '3px',
          background: 'linear-gradient(90deg,#FEDA77,#F77737,#F56040,#C13584,#833AB4)',
          borderRadius: '20px 20px 0 0',
        }} />

        <button
          onClick={() => setVisible(false)}
          style={{
            position: 'absolute',
            top: '1.2rem',
            right: '1.2rem',
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: 'rgba(255,255,255,0.5)',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            fontSize: '1rem',
            lineHeight: 1,
            cursor: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.12)';
            (e.currentTarget as HTMLButtonElement).style.color = 'white';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.07)';
            (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.5)';
          }}
        >
          ✕
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{
            width: '52px', height: '52px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg,#FEDA77,#C13584,#833AB4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.5rem',
            flexShrink: 0,
          }}>✨</div>
          <div>
            <div style={{ fontSize: '0.62rem', fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: '0.2rem' }}>Mensagem de</div>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '1.3rem', background: 'linear-gradient(90deg,#FEDA77,#C13584)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', letterSpacing: '0.04em' }}>Cátia Creator</div>
          </div>
        </div>

        <p style={{ fontSize: '1.05rem', fontWeight: 700, color: 'white', marginBottom: '0.8rem', lineHeight: 1.4 }}>
          Em breve teremos novidades! 🚀
        </p>
        <p style={{ fontSize: '0.85rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.5)', marginBottom: '2rem' }}>
          Estamos a preparar conteúdo exclusivo, recursos novos e muito mais para te ajudar a crescer no Instagram. Fica atenta — as novidades chegam em breve!
        </p>

        <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
          <button
            onClick={() => setVisible(false)}
            style={{
              flex: 1,
              padding: '0.8rem 1.5rem',
              borderRadius: '50px',
              background: 'linear-gradient(135deg,#FEDA77,#F77737,#C13584,#833AB4)',
              border: 'none',
              color: 'white',
              fontFamily: "'Outfit',sans-serif",
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              cursor: 'none',
              transition: 'opacity 0.2s, transform 0.2s',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.opacity = '0.85';
              (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.opacity = '1';
              (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
            }}
          >
            Não posso esperar! →
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeInOverlay {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUpPopup {
          from { opacity: 0; transform: translateY(24px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
