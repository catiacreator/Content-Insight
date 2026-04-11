export default function Fontes() {
  const sections = [
    {
      topic: 'Algoritmo & Reels',
      page: 'Reels · Crescer',
      color: '#C13584',
      sources: [
        {
          title: 'Instagram Creators — como o algoritmo funciona',
          url: 'https://creators.instagram.com/grow/reels',
          domain: 'creators.instagram.com',
        },
        {
          title: 'Meta Newsroom — 4,5 mil milhões de Reels por dia',
          url: 'https://about.fb.com/news/2022/10/instagram-reels-growth/',
          domain: 'about.fb.com',
        },
        {
          title: 'Instagram Help — Reels de Teste',
          url: 'https://help.instagram.com/1844565519453554',
          domain: 'help.instagram.com',
        },
        {
          title: 'Meta — App Edits (exportação 4K)',
          url: 'https://about.fb.com/news/2024/04/meta-introduces-edits-app/',
          domain: 'about.fb.com',
        },
      ],
    },
    {
      topic: 'Inspiração & Estratégia de Conteúdo',
      page: 'Inspiração · Conteúdo',
      color: '#F77737',
      sources: [
        {
          title: 'Later Blog — estratégias de conteúdo para Instagram',
          url: 'https://later.com/blog/instagram-content-strategy/',
          domain: 'later.com',
        },
        {
          title: 'Hootsuite — melhores práticas Instagram 2024/25',
          url: 'https://blog.hootsuite.com/instagram-marketing/',
          domain: 'blog.hootsuite.com',
        },
        {
          title: 'Creator Academy — storytelling visual',
          url: 'https://creators.instagram.com/grow/content',
          domain: 'creators.instagram.com',
        },
        {
          title: 'Buffer — guia de criação de conteúdo',
          url: 'https://buffer.com/library/instagram-marketing/',
          domain: 'buffer.com',
        },
      ],
    },
    {
      topic: 'Poupar Tempo & Ferramentas',
      page: 'Poupar Tempo',
      color: '#FEDA77',
      sources: [
        {
          title: 'Meta AI — tradução e dobragem automática de Reels',
          url: 'https://about.fb.com/news/2024/04/introducing-meta-ai/',
          domain: 'about.fb.com',
        },
        {
          title: 'Instagram Help — agendamento de publicações',
          url: 'https://help.instagram.com/1640027563117550',
          domain: 'help.instagram.com',
        },
        {
          title: 'Meta Business Suite — gestão de conteúdo',
          url: 'https://business.meta.com/tools/meta-business-suite/',
          domain: 'business.meta.com',
        },
        {
          title: 'Canva for Content Creators',
          url: 'https://www.canva.com/learn/instagram-creator/',
          domain: 'canva.com',
        },
      ],
    },
    {
      topic: 'Crescimento de Conta',
      page: 'Crescer',
      color: '#833AB4',
      sources: [
        {
          title: 'Instagram Help — contas profissionais e insights',
          url: 'https://help.instagram.com/502981923235522',
          domain: 'help.instagram.com',
        },
        {
          title: 'Social Blade — análise de crescimento',
          url: 'https://socialblade.com/instagram/',
          domain: 'socialblade.com',
        },
        {
          title: 'HypeAuditor — métricas de criadores',
          url: 'https://hypeauditor.com/blog/instagram-growth/',
          domain: 'hypeauditor.com',
        },
        {
          title: 'Sprout Social — estudo engagement Instagram 2025',
          url: 'https://sproutsocial.com/insights/instagram-stats/',
          domain: 'sproutsocial.com',
        },
      ],
    },
    {
      topic: 'Monetização',
      page: 'Monetizar',
      color: '#FF5E78',
      sources: [
        {
          title: 'Instagram for Creators — formas de ganhar dinheiro',
          url: 'https://creators.instagram.com/earn',
          domain: 'creators.instagram.com',
        },
        {
          title: 'Meta — Subscriptions para criadores',
          url: 'https://help.instagram.com/1051823321760399',
          domain: 'help.instagram.com',
        },
        {
          title: 'Meta Business — parcerias pagas',
          url: 'https://business.meta.com/blog/paid-partnerships/',
          domain: 'business.meta.com',
        },
        {
          title: 'Creator Marketplace — colaborações de marca',
          url: 'https://creators.instagram.com/grow/creator-marketplace',
          domain: 'creators.instagram.com',
        },
      ],
    },
    {
      topic: 'Segurança & Privacidade',
      page: 'Segurança',
      color: '#4FC3F7',
      sources: [
        {
          title: 'Instagram Help — proteger a tua conta',
          url: 'https://help.instagram.com/196883487377501',
          domain: 'help.instagram.com',
        },
        {
          title: 'Meta — autenticação de dois fatores',
          url: 'https://help.instagram.com/566810106808145',
          domain: 'help.instagram.com',
        },
        {
          title: 'Instagram Help — denunciar conteúdo e contas',
          url: 'https://help.instagram.com/165828726894770',
          domain: 'help.instagram.com',
        },
        {
          title: 'Meta Privacy Center',
          url: 'https://www.facebook.com/privacy/center/',
          domain: 'facebook.com',
        },
      ],
    },
  ];

  return (
    <>
      <div style={{
        padding: '6rem 2rem 4rem',
        maxWidth: '900px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
      }}>
        <div className="page-eyebrow">Transparência · Referências</div>
        <h1 style={{
          fontFamily: "'Bebas Neue',sans-serif",
          fontSize: 'clamp(3.5rem,9vw,6rem)',
          lineHeight: 0.9,
          letterSpacing: '0.02em',
          marginBottom: '1rem',
        }}>
          <span className="grad-text">FONTES</span>
        </h1>
        <p style={{
          fontSize: '1rem',
          lineHeight: 1.75,
          color: 'rgba(255,255,255,0.45)',
          maxWidth: '600px',
          marginBottom: '3.5rem',
        }}>
          Toda a informação deste site foi compilada a partir das fontes oficiais do Instagram, Meta e referências reconhecidas na área de marketing digital.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {sections.map((s) => (
            <div key={s.topic} style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '16px',
              overflow: 'hidden',
            }}>
              <div style={{
                padding: '1.2rem 1.5rem',
                borderBottom: '1px solid rgba(255,255,255,0.07)',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
              }}>
                <div style={{
                  width: '10px', height: '10px', borderRadius: '50%',
                  background: s.color, flexShrink: 0,
                }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#fff', letterSpacing: '0.02em' }}>
                    {s.topic}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.05em', marginTop: '0.1rem', textTransform: 'uppercase' }}>
                    Página: {s.page}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {s.sources.map((src, i) => (
                  <a
                    key={i}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      padding: '1rem 1.5rem',
                      borderBottom: i < s.sources.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                      transition: 'background 0.15s',
                      textDecoration: 'none',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <span style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.4 }}>
                      {src.title}
                    </span>
                    <span style={{
                      fontSize: '0.68rem',
                      color: s.color,
                      fontWeight: 600,
                      letterSpacing: '0.04em',
                      whiteSpace: 'nowrap',
                      flexShrink: 0,
                      opacity: 0.85,
                    }}>
                      ↗ {src.domain}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p style={{
          marginTop: '3rem',
          fontSize: '0.8rem',
          color: 'rgba(255,255,255,0.25)',
          lineHeight: 1.7,
          borderTop: '1px solid rgba(255,255,255,0.07)',
          paddingTop: '2rem',
        }}>
          Este site é um projeto educativo de Cátia Creator. As informações são compiladas de fontes públicas para uso informativo. Atualizado em 2026.
        </p>
      </div>
    </>
  );
}
