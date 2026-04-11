const LINKS = [
  {
    icon: '🏛',
    label: 'Estúdio Creator',
    desc: 'O teu espaço para criar, aprender e crescer como criadora de conteúdo.',
    href: 'https://estudiocreatorbycatia.lovable.app',
    badge: 'yellow',
    cta: 'Entrar no Estúdio',
  },
  {
    icon: '🛍',
    label: 'Loja Cátia Creator',
    desc: 'Recursos, templates e produtos digitais para criadores de conteúdo.',
    href: 'https://catiacreator.store/loja',
    badge: 'pink',
    cta: 'Visitar a Loja',
  },
  {
    icon: '🌿',
    label: 'Mentoria Leveza no Digital',
    desc: 'Pré-lançamento da mentoria para criares com intenção, sem esgotamento.',
    href: 'https://prelancamento-levezanodigital.replit.app',
    badge: 'green',
    cta: 'Saber Mais',
  },
  {
    icon: '🤖',
    label: 'Biblioteca IA para Criadores',
    desc: 'A maior biblioteca de ferramentas de inteligência artificial para criadores de conteúdo.',
    href: 'https://replit.com/@catiacreator/IA-para-Criadores',
    badge: 'purple',
    cta: 'Explorar Ferramentas',
  },
  {
    icon: '📸',
    label: '@catiacreator',
    desc: 'Segue no Instagram para dicas diárias sobre criação de conteúdo e crescimento.',
    href: 'https://instagram.com/catiacreator',
    badge: 'white',
    cta: 'Seguir no Instagram',
  },
];

const badgeColors: Record<string, string> = {
  yellow: 'rgba(254,218,119,0.12)',
  pink:   'rgba(197,53,132,0.12)',
  purple: 'rgba(131,58,180,0.15)',
  white:  'rgba(255,255,255,0.07)',
  green:  'rgba(74,222,128,0.12)',
};
const badgeText: Record<string, string> = {
  yellow: '#FEDA77',
  pink:   '#E879B0',
  purple: '#B57BFF',
  white:  'rgba(255,255,255,0.5)',
  green:  '#4ADE80',
};

export default function Links() {
  return (
    <>
      <div className="page-hero">
        <div className="page-eyebrow">Cátia Creator · Links</div>
        <h1>
          <span className="g">TODOS</span><br />
          <span className="o">OS MEUS</span><br />
          <span className="g">LINKS</span>
        </h1>
        <p>Tudo o que precisas de mim num só lugar — produtos, mentoria, ferramentas e redes sociais.</p>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '1.2rem' }}>
          {LINKS.map(({ icon, label, desc, href, badge, cta }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="card reveal"
              style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column' }}
            >
              <span style={{ fontSize: '2.5rem', marginBottom: '1rem', display: 'block' }}>{icon}</span>
              <div
                style={{
                  display: 'inline-block',
                  fontSize: '0.58rem', fontWeight: 800,
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  padding: '0.25rem 0.7rem', borderRadius: '20px',
                  marginBottom: '0.8rem',
                  background: badgeColors[badge],
                  color: badgeText[badge],
                }}
              >
                {label}
              </div>
              <div className="card-title" style={{ fontSize: '1.05rem', marginBottom: '0.5rem' }}>{label}</div>
              <div className="card-desc" style={{ flex: 1, marginBottom: '1.5rem' }}>{desc}</div>
              <div style={{
                fontSize: '0.75rem', fontWeight: 700,
                color: badgeText[badge],
                display: 'flex', alignItems: 'center', gap: '0.4rem',
              }}>
                {cta} →
              </div>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
