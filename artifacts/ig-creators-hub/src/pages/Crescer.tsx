export default function Crescer() {
  return (
    <>
      <div className="page-hero">
        <div className="page-eyebrow">Crescer · Alcance</div>
        <h1>
          <span className="g">CRESCE</span><br />
          <span className="o">NO</span><br />
          <span className="g">INSTAGRAM</span>
        </h1>
        <p>Conecta-te com o público que te impulsiona. Aprende como o algoritmo funciona, o que aumenta o alcance e o que o prejudica.</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3,1fr)',
        gap: '1px',
        background: 'rgba(255,255,255,0.05)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        position: 'relative',
        zIndex: 1,
      }}>
        {[
          { num: '50%', label: 'do tempo no Instagram', desc: 'é passado a ver Reels' },
          { num: '4,5B', label: 'Reels partilhados', desc: 'por dia no Facebook e Instagram' },
          { num: '720p', label: 'resolução mínima', desc: 'para boa distribuição de Reels' },
        ].map(({ num, label, desc }) => (
          <div key={num} style={{ background: 'var(--black)', padding: '2rem', textAlign: 'center' }}>
            <div className="stat-num">{num}</div>
            <div className="stat-label">{label}</div>
            <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)', marginTop: '0.4rem' }}>{desc}</div>
          </div>
        ))}
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Como funciona</div></div>
        <h2 className="section-heading reveal">O <span className="g">ALGORITMO</span> EXPLICADO</h2>
        <p className="section-sub reveal">O Instagram tem sistemas diferentes para cada área — Feed, Stories, Explorar, Reels e Pesquisa. Cada um tem os seus próprios sinais.</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="reveal">
          <div className="card" style={{ borderColor: 'rgba(254,218,119,0.2)' }}>
            <div style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>⚙️</div>
            <div className="badge yellow">Processo</div>
            <div className="card-title">Como o Instagram Decide o Alcance</div>
            <div className="card-desc" style={{ marginBottom: '1.2rem' }}>Cada Reel novo é mostrado primeiro para seguidores + um pequeno grupo de não seguidores. Se o engajamento for bom, é distribuído para grupos progressivamente maiores.</div>
            <ul className="check-list">
              <li>Início: seguidores + pequena amostra de não seguidores</li>
              <li>Avaliação: tempo de visualização, curtidas, comentários, partilhas</li>
              <li>Se bom desempenho: públicos maiores em cascata</li>
              <li>Processo equitativo — não depende do nº de seguidores</li>
            </ul>
          </div>
          <div className="card">
            <div style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>🎯</div>
            <div className="badge pink">Sinais</div>
            <div className="card-title">O que o Algoritmo Analisa</div>
            <div className="card-desc" style={{ marginBottom: '1.2rem' }}>O Instagram usa técnicas de correspondência de públicos — mostra o teu conteúdo a pessoas com interesses semelhantes aos dos teus seguidores existentes.</div>
            <ul className="check-list">
              <li>Tempo de visualização e taxa de retenção</li>
              <li>Curtidas, comentários e partilhas</li>
              <li>Qualidade do vídeo e áudio</li>
              <li>Histórico de engajamento da conta</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Boas práticas</div></div>
        <h2 className="section-heading reveal">O QUE <span className="g">IMPULSIONA</span> O ALCANCE</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem', marginBottom: '2.5rem' }} className="reveal">
          {[
            { icon: '✅', title: 'Interações Autênticas', desc: 'Prioriza engagement real sobre métricas de vaidade. Comentários com substância valem mais do que mil likes passivos.' },
            { icon: '📹', title: 'Alta Qualidade', desc: 'Resolução mínima 720p, 30fps. Vídeo de boa qualidade tem mais probabilidade de ser recomendado a novos públicos.' },
            { icon: '🎵', title: 'Áudios em Alta', desc: 'Usa músicas e sons em tendência — a seta na biblioteca indica o que está a crescer. Aumenta a distribuição orgânica.' },
            { icon: '💬', title: 'Responde Rápido', desc: 'Curte e responde comentários nos primeiros 2 dias após publicação — é quando o algoritmo ainda está a distribuir ativamente.' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="card">
              <span className="card-icon">{icon}</span>
              <div className="card-title">{title}</div>
              <div className="card-desc">{desc}</div>
            </div>
          ))}
        </div>

        <h2 className="section-heading reveal" style={{ marginBottom: '0.5rem' }}>O QUE <span className="g">PREJUDICA</span> O ALCANCE</h2>
        <p className="section-sub reveal">Evita estes erros que o Instagram penaliza explicitamente.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem' }} className="reveal">
          {[
            { icon: '⛔', title: 'Viola Diretrizes', desc: 'Conteúdo que viola as Diretrizes de Recomendação é removido da distribuição — mesmo que não seja removido do perfil.' },
            { icon: '🚫', title: 'Marca d\'Água', desc: 'Reels com marca d\'água de outras plataformas (TikTok, etc.) têm distribuição reduzida. Usa sempre conteúdo original.' },
            { icon: '📋', title: 'Cópias de Reels', desc: 'Postar cópias de Reels de outros criadores penaliza a conta. O Instagram recomenda apenas conteúdo original.' },
            { icon: '⏱️', title: 'Mais de 3 Minutos', desc: 'Reels com mais de 3 minutos não são recomendados a novos públicos — ficam limitados à distribuição para seguidores.' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="card" style={{ borderColor: 'rgba(255,100,100,0.15)' }}>
              <span className="card-icon">{icon}</span>
              <div className="card-title">{title}</div>
              <div className="card-desc">{desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Sistemas distintos</div></div>
        <h2 className="section-heading reveal">5 <span className="g">ALGORITMOS</span> DIFERENTES</h2>
        <p className="section-sub reveal">O Instagram usa sistemas separados para cada área da plataforma — cada um com os seus sinais e prioridades.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '1rem' }} className="reveal">
          {[
            { icon: '🏠', title: 'Feed', desc: 'Posts de quem segues + recomendações' },
            { icon: '⭕', title: 'Stories', desc: 'Prioriza proximidade e interação recente' },
            { icon: '🔍', title: 'Explorar', desc: 'Descoberta de novo conteúdo por interesses' },
            { icon: '🎬', title: 'Reels', desc: 'Maior potencial de alcance orgânico', highlight: true },
            { icon: '🔎', title: 'Pesquisa', desc: 'Relevância por palavras-chave e hashtags' },
          ].map(({ icon, title, desc, highlight }) => (
            <div key={title} className="card" style={{ textAlign: 'center', padding: '1.5rem 1rem', ...(highlight ? { borderColor: 'rgba(197,53,132,0.25)' } : {}) }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>{icon}</div>
              <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>{title}</div>
              <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.4rem', lineHeight: 1.4 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
