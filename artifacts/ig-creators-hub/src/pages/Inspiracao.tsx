export default function Inspiracao() {
  return (
    <>
      <div className="page-hero">
        <div className="page-eyebrow">Criar · Inspiração</div>
        <h1>
          <span className="g">ENCONTRA</span><br />
          <span className="o">A TUA</span><br />
          <span className="g">INSPIRAÇÃO</span>
        </h1>
        <p>Não tens de começar do zero. As melhores ideias surgem ao notar o que já existe — um som, uma tendência, uma resposta a algo que viste. Vê aonde as tuas ideias te levam.</p>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Colaborar e co-criar</div></div>
        <h2 className="section-heading reveal">FERRAMENTAS DE <span className="g">COLABORAÇÃO</span></h2>
        <p className="section-sub reveal">O Instagram tem várias formas de criares conteúdo em conjunto com outros criadores e com a tua própria audiência.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '1.2rem' }} className="reveal">
          <div className="card" style={{ gridColumn: 'span 2', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'center' }}>
            <div>
              <span className="badge pink">Destaque</span>
              <div className="card-title" style={{ fontSize: '1.3rem', marginBottom: '0.8rem' }}>Collabs — Cria com até 5 pessoas</div>
              <div className="card-desc" style={{ marginBottom: '1.5rem' }}>Cria Reels ou posts com até 5 outras contas. O conteúdo aparece no perfil de todos os co-autores e nas respetivas audiências — dobras ou quintuplicamos o alcance sem custo adicional.</div>
              <ul className="check-list">
                <li>Aparece nos feeds de todas as contas envolvidas</li>
                <li>Cada co-autor recebe notificação para aceitar</li>
                <li>Métricas partilhadas entre todos os criadores</li>
                <li>Ideal para contas de nichos complementares</li>
              </ul>
            </div>
            <div style={{ background: 'linear-gradient(135deg,rgba(197,53,132,0.12),rgba(131,58,180,0.12))', border: '1px solid rgba(197,53,132,0.2)', borderRadius: '12px', padding: '2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🤝</div>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '3rem', background: 'var(--grad)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>5 CO-AUTORES</div>
              <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.5rem' }}>por post ou Reel</div>
            </div>
          </div>

          {[
            { icon: '🔀', badge: 'yellow', badgeLabel: 'Remix', title: 'Remix de Reels', desc: 'Cria o teu próprio Reel a par de um Reel existente. Podes reagir, responder ou adicionar a tua perspetiva — sem precisar de contactar o criador original.', items: ['Reação e resposta ao conteúdo original', 'Aumenta a descoberta por audiências novas', 'Ótimo para participar em tendências'] },
            { icon: '🎯', badge: 'purple', badgeLabel: 'Interativo', title: 'Figurinha "A Tua Vez"', desc: 'Inicia ou participa em sequências de conteúdo com base num comando específico. Cria desafios para a audiência responder com o seu próprio Reel.', items: ['Cria correntes de conteúdo orgânicas', 'Aumenta o UGC (conteúdo gerado por utilizadores)', 'Fortalece a comunidade em torno da conta'] },
            { icon: '📐', badge: 'white', badgeLabel: 'Produtividade', title: 'Modelos de Reels', desc: 'Usa modelos de outros Reels para criar conteúdo com o mesmo timing e estrutura — aplica as tuas próprias fotos e vídeos com um clique e poupa horas de edição.', items: ['Economiza tempo significativo na edição', 'Mantém a qualidade visual consistente', 'Acessa modelos em alta diretamente na câmera'] },
            { icon: '💬', badge: 'pink', badgeLabel: 'Resposta', title: 'Resposta a Comentários com Reel', desc: 'Responde diretamente a um comentário criando um Reel. O comentário aparece como figurinha no vídeo — uma forma autêntica de criar conteúdo com a audiência.', items: ['Mostra que ouves a audiência', 'Gera mais comentários nos posts seguintes', 'Cria conteúdo a partir das dúvidas reais'] },
          ].map(({ icon, badge, badgeLabel, title, desc, items }) => (
            <div key={title} className="card">
              <span className="card-icon">{icon}</span>
              <div className={`badge ${badge}`}>{badgeLabel}</div>
              <div className="card-title">{title}</div>
              <div className="card-desc">{desc}</div>
              <ul className="check-list" style={{ marginTop: '1rem' }}>
                {items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Descobrir ideias</div></div>
        <h2 className="section-heading reveal">ONDE ENCONTRAR <span className="g">INSPIRAÇÃO</span></h2>
        <p className="section-sub reveal">O Instagram tem espaços dedicados para descobrires tendências, sons e conteúdo alinhado com os teus interesses.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem' }} className="reveal">
          {[
            { icon: '✨', title: 'Aba Inspiração', desc: 'Espaço dedicado com Reels personalizados e recomendações de áudio com base nos teus interesses e no histórico da conta.' },
            { icon: '🔍', title: 'Explorar', desc: 'Destino para descobrir conteúdo alinhado com os teus interesses. Ideal para perceber o que está a funcionar no teu nicho.' },
            { icon: '🔖', title: 'Coleções Guardadas', desc: 'Cria coleções de conteúdo para revisitar — referências visuais, ideias de outros criadores, tendências para explorar mais tarde.' },
            { icon: '🎬', title: 'Aba Reels', desc: 'Todos os Reels, sempre atualizados, com sugestões personalizadas. O melhor lugar para ver o que está em alta no teu nicho agora.' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="card">
              <span className="card-icon">{icon}</span>
              <div className="card-title">{title}</div>
              <div className="card-desc">{desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Tecnologia</div></div>
        <h2 className="section-heading reveal">META AI — <span className="g">O TEU ASSISTENTE</span></h2>
        <p className="section-sub reveal">Usa a inteligência artificial integrada no Instagram para acelerar a criação de ideias, planeamento e comunicação.</p>

        <div className="info-box reveal" style={{ marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: '0.8rem' }}>O que podes pedir à Meta AI</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.2rem' }}>
            {[
              { icon: '📋', text: '"Ajuda-me a fazer uma lista de cenas para um Reel sobre produtividade"' },
              { icon: '✉️', text: '"Escreve um primeiro rascunho de um email de apresentação para uma marca"' },
              { icon: '💡', text: '"Dá-me ideias para um nome para a minha próxima série de conteúdo"' },
            ].map(({ icon, text }) => (
              <div key={icon} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '10px', padding: '1.2rem' }}>
                <div style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{icon}</div>
                <div style={{ fontSize: '0.8rem', fontStyle: 'italic', color: 'rgba(255,255,255,0.5)', lineHeight: 1.5 }}>{text}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="info-box reveal">
          <div style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>🎵</div>
          <div style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>Áudios em Alta — Top 50</div>
          <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.65 }}>O Instagram mostra as 50 faixas mais usadas no momento. Usar áudio em alta pode aumentar significativamente a distribuição do teu Reel a audiências novas — verifica sempre a seta de tendência antes de escolher música.</div>
        </div>
      </div>
    </>
  );
}
