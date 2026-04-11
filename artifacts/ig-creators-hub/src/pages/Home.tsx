import { Link } from 'wouter';

export default function Home() {
  return (
    <>
      <div style={{
        padding: '6rem 3rem 5rem',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        maxWidth: '100%',
        position: 'relative',
        zIndex: 1,
      }}>
        <div className="page-eyebrow">Instagram para Criadores · 2026</div>
        <h1 style={{
          fontFamily: "'Bebas Neue',sans-serif",
          fontSize: 'clamp(5rem,12vw,9rem)',
          lineHeight: 0.9,
          letterSpacing: '0.02em',
          marginBottom: '1.5rem',
        }}>
          <span className="grad-text">INSPIRA</span><br />
          <span style={{ WebkitTextStroke: '1px rgba(255,255,255,0.15)', WebkitTextFillColor: 'transparent' }}>CRIA</span><br />
          <span className="grad-text">CRESCE</span>
        </h1>
        <p style={{ fontSize: '1.05rem', lineHeight: 1.75, color: 'rgba(255,255,255,0.45)', maxWidth: '520px', marginBottom: '3rem' }}>
          Tudo o que precisas para transformar seguidores em fãs — ferramentas, estratégias e as melhores práticas do Instagram, num só lugar.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/crescer" className="btn-grad">Começar a crescer →</Link>
          <Link to="/reels" className="btn-outline">Guia de Reels</Link>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4,1fr)',
        gap: '1px',
        background: 'rgba(255,255,255,0.05)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        position: 'relative',
        zIndex: 1,
      }}>
        {[
          { num: '50%', label: 'do tempo no Instagram', desc: 'é passado a ver Reels' },
          { num: '4,5B', label: 'Reels por dia', desc: 'partilhados no Facebook e Instagram' },
          { num: '3s', label: 'janela de atenção', desc: 'para capturar o espectador num Reel' },
          { num: '20', label: 'faixas de áudio', desc: 'num único Reel com as novas ferramentas' },
        ].map(({ num, label, desc }) => (
          <div key={num} style={{ background: 'var(--black)', padding: '2rem', transition: 'background 0.3s' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(254,218,119,0.04)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'var(--black)')}>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '3.5rem', background: 'var(--grad)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1 }}>{num}</div>
            <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: '0.4rem' }}>{label}</div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{desc}</div>
          </div>
        ))}
      </div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Explora o hub</div></div>
        <h2 className="section-heading reveal">TUDO O QUE <span className="g">PRECISAS</span></h2>
        <p className="section-sub reveal">Navega pelas secções e encontra as estratégias, ferramentas e dicas certas para o teu momento.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.2rem' }} className="index-grid">
          {[
            { to: '/inspiracao', icon: '💡', badge: 'yellow', badgeLabel: 'Criar', title: 'Encontra a tua Inspiração', desc: 'Áudios em alta, colaborações, Remix, modelos e a Meta AI para nunca ficares sem ideias.', color: 'var(--yellow)' },
            { to: '/conteudo', icon: '🎨', badge: 'pink', badgeLabel: 'Criar', title: 'Cria Conteúdo Envolvente', desc: 'Reels de teste, várias faixas de áudio, ferramentas de texto e as melhores práticas para Reels.', color: '#E879B0' },
            { to: '/tempo', icon: '⚡', badge: 'purple', badgeLabel: 'Criar', title: 'Poupa Tempo a Criar', desc: 'App Edits, programação, rascunhos, post cruzado e tradução automática com IA.', color: '#B57BFF' },
            { to: '/crescer', icon: '📈', badge: 'yellow', badgeLabel: 'Crescer', title: 'Cresce no Instagram', desc: 'Como o algoritmo funciona, o que impulsiona e o que prejudica o teu alcance.', color: 'var(--yellow)' },
            { to: '/monetizar', icon: '💰', badge: 'green', badgeLabel: 'Monetizar', title: 'Ganha Dinheiro a Criar', desc: 'Assinaturas, presentes, parcerias com marcas, marketplace de criadores e bônus.', color: '#4ADE80' },
            { to: '/reels', icon: '🎬', badge: 'pink', badgeLabel: 'Formato', title: 'Guia Completo de Reels', desc: 'Tudo sobre o formato que domina o Instagram — dicas, funcionalidades e estratégias.', color: '#E879B0' },
          ].map(({ to, icon, badge, badgeLabel, title, desc, color }) => (
            <Link key={to} to={to} className="card reveal" style={{ textDecoration: 'none', display: 'block' }}>
              <span className="card-icon">{icon}</span>
              <div className={`badge ${badge}`}>{badgeLabel}</div>
              <div className="card-title">{title}</div>
              <div className="card-desc">{desc}</div>
              <div style={{ marginTop: '1.2rem', fontSize: '0.75rem', fontWeight: 700, color }}>Ver secção →</div>
            </Link>
          ))}

          <Link to="/seguranca" className="card reveal" style={{ textDecoration: 'none', display: 'block', gridColumn: 'span 1' }}>
            <span className="card-icon">🔒</span>
            <div className="badge white">Proteção</div>
            <div className="card-title">Segurança e Proteção</div>
            <div className="card-desc">Protege a tua conta, gere interações indesejadas e denuncia impostores.</div>
            <div style={{ marginTop: '1.2rem', fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)' }}>Ver secção →</div>
          </Link>

          <div className="info-box reveal" style={{ gridColumn: 'span 2', display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '220px' }}>
              <div className="badge yellow">Dica</div>
              <div style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.6rem' }}>Transforma a tua conta em conta profissional</div>
              <div style={{ fontSize: '0.82rem', lineHeight: 1.65, color: 'rgba(255,255,255,0.45)' }}>Acede a insights avançados, agendamento de posts, ferramentas de monetização e muito mais — é gratuito e faz toda a diferença.</div>
            </div>
            <Link to="/crescer" className="btn-grad" style={{ flexShrink: 0 }}>Saber mais →</Link>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:768px){
          .index-grid { grid-template-columns:1fr!important; }
        }
      `}</style>
    </>
  );
}
