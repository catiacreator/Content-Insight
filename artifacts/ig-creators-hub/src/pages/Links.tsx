const LINKS = [
  {
    icon: '🛍',
    label: 'Loja Cátia Creator',
    desc: 'Recursos, templates e produtos digitais para criadores de conteúdo. Tudo o que precisas para crescer no Instagram.',
    href: 'https://catiacreator.store/loja',
    color: '#E879B0',
    glow: 'rgba(197,53,132,0.35)',
    border: 'rgba(197,53,132,0.3)',
    cta: 'Visitar a Loja →',
    tag: '🔥 Mais popular',
  },
  {
    icon: '🌿',
    label: 'Mentoria Leveza no Digital',
    desc: 'Pré-lançamento da mentoria para criares com intenção, clareza e sem esgotamento. Vagas limitadas.',
    href: 'https://prelancamento-levezanodigital.replit.app',
    color: '#4ADE80',
    glow: 'rgba(74,222,128,0.3)',
    border: 'rgba(74,222,128,0.25)',
    cta: 'Garantir o Meu Lugar →',
    tag: '✨ Pré-lançamento',
  },
  {
    icon: '🏛',
    label: 'Estúdio Creator',
    desc: 'O teu espaço para criar, aprender e crescer como criadora de conteúdo. Acesso a conteúdos exclusivos.',
    href: 'https://estudiocreatorbycatia.lovable.app',
    color: '#FEDA77',
    glow: 'rgba(254,218,119,0.3)',
    border: 'rgba(254,218,119,0.25)',
    cta: 'Entrar no Estúdio →',
    tag: null,
  },
  {
    icon: '🤖',
    label: 'Biblioteca IA para Criadores',
    desc: 'A maior biblioteca de ferramentas de inteligência artificial para criadores de conteúdo em português.',
    href: 'https://replit.com/@catiacreator/IA-para-Criadores',
    color: '#B57BFF',
    glow: 'rgba(131,58,180,0.3)',
    border: 'rgba(131,58,180,0.25)',
    cta: 'Explorar Ferramentas →',
    tag: null,
  },
  {
    icon: '📸',
    label: '@catiacreator no Instagram',
    desc: 'Segue para dicas diárias sobre criação de conteúdo, crescimento e vida de criadora.',
    href: 'https://instagram.com/catiacreator',
    color: 'rgba(255,255,255,0.6)',
    glow: 'rgba(255,255,255,0.1)',
    border: 'rgba(255,255,255,0.12)',
    cta: 'Seguir no Instagram →',
    tag: null,
  },
];

export default function Links() {
  return (
    <>
      <div style={{
        padding: '5rem 1.5rem 3rem',
        maxWidth: '680px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
        textAlign: 'center',
      }}>
        <div className="page-eyebrow" style={{ display: 'inline-flex', marginBottom: '1.2rem' }}>Cátia Creator · Links</div>
        <h1 style={{
          fontFamily: "'Bebas Neue',sans-serif",
          fontSize: 'clamp(3.5rem,10vw,6rem)',
          lineHeight: 0.9,
          letterSpacing: '0.02em',
          marginBottom: '1rem',
        }}>
          <span className="grad-text">TODOS OS</span><br />
          <span style={{ WebkitTextStroke: '1px rgba(255,255,255,0.15)', WebkitTextFillColor: 'transparent' }}>MEUS</span><br />
          <span className="grad-text">LINKS</span>
        </h1>
        <p style={{
          fontSize: '1rem',
          color: 'rgba(255,255,255,0.4)',
          lineHeight: 1.7,
          marginBottom: '3rem',
        }}>
          Tudo o que precisas de mim num só lugar.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {LINKS.map(({ icon, label, desc, href, color, glow, border, cta, tag }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'block',
                textDecoration: 'none',
                background: '#111',
                border: `1px solid ${border}`,
                borderRadius: '20px',
                padding: '1.8rem 2rem',
                position: 'relative',
                overflow: 'hidden',
                transition: 'transform 0.25s, box-shadow 0.25s',
                boxShadow: `0 0 0 rgba(0,0,0,0)`,
                textAlign: 'left',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                (e.currentTarget as HTMLElement).style.boxShadow = `0 12px 40px ${glow}`;
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 rgba(0,0,0,0)';
              }}
            >
              {/* gradient top bar */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
                background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
              }} />

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.2rem' }}>
                <div style={{
                  fontSize: '2.2rem', lineHeight: 1,
                  flexShrink: 0,
                  width: '52px', height: '52px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(255,255,255,0.04)',
                  borderRadius: '14px',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}>
                  {icon}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.4rem' }}>
                    <div style={{
                      fontSize: '1.05rem', fontWeight: 800,
                      color: '#fff', letterSpacing: '0.01em',
                      lineHeight: 1.2,
                    }}>
                      {label}
                    </div>
                    {tag && (
                      <div style={{
                        fontSize: '0.6rem', fontWeight: 800,
                        letterSpacing: '0.08em', textTransform: 'uppercase',
                        padding: '0.2rem 0.6rem', borderRadius: '20px',
                        background: 'rgba(255,255,255,0.07)',
                        color: color,
                        whiteSpace: 'nowrap',
                      }}>
                        {tag}
                      </div>
                    )}
                  </div>
                  <p style={{
                    fontSize: '0.85rem',
                    color: 'rgba(255,255,255,0.45)',
                    lineHeight: 1.6,
                    margin: 0,
                    marginBottom: '1.2rem',
                  }}>
                    {desc}
                  </p>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '0.6rem 1.4rem',
                    borderRadius: '30px',
                    background: `linear-gradient(135deg, ${color}22, ${color}11)`,
                    border: `1px solid ${color}55`,
                    color: color,
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    letterSpacing: '0.03em',
                  }}>
                    {cta}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
