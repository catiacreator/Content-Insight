export default function Tempo() {
  return (
    <>
      <div className="page-hero">
        <div className="page-eyebrow">Criar · Produtividade</div>
        <h1>
          <span className="o">POUPA</span><br />
          <span className="g">TEMPO</span><br />
          <span className="o">A CRIAR</span>
        </h1>
        <p>Ferramentas rápidas e eficientes para todas as tuas ideias. Cria mais, em menos tempo, sem sacrificar qualidade.</p>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Nova ferramenta</div></div>
        <h2 className="section-heading reveal">APP <span className="g">EDITS</span></h2>
        <p className="section-sub reveal">A nova aplicação de edição do Instagram com IA integrada — exportação 4K sem marca d'água e ferramentas profissionais.</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="reveal">
          <div className="info-box" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <div style={{ fontSize: '3rem', marginBottom: '0.8rem' }}>📱</div>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '2rem', background: 'var(--grad)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: '0.5rem' }}>EDITS BY INSTAGRAM</div>
              <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.65 }}>A app de edição de vídeo profissional do Instagram. Exporta em 4K sem marca d'água, com ferramentas de IA para acelerar a produção de conteúdo.</div>
            </div>
            <a href="https://about.instagram.com/blog/announcements/introducing-edits" target="_blank" rel="noreferrer" className="btn-grad" style={{ alignSelf: 'flex-start' }}>Ver mais sobre a app →</a>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
            {[
              { icon: '🟩', title: 'Tela Verde', desc: 'Câmera com tela verde integrada para substituição de fundo sem equipamento extra.' },
              { icon: '📜', title: 'Teleprompter', desc: 'Lê o teu guião enquanto gravas diretamente na câmera, sem perderes o contacto visual.' },
              { icon: '🎥', title: '4K sem Marca', desc: 'Exporta em máxima qualidade sem marca d\'água — ideal para reutilizar conteúdo noutras plataformas.' },
              { icon: '🤖', title: 'IA Integrada', desc: 'Remoção de fundo, rastreamento de objetos, fontes e animações com inteligência artificial.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="card">
                <span className="card-icon">{icon}</span>
                <div className="card-title">{title}</div>
                <div className="card-desc">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Gestão de conteúdo</div></div>
        <h2 className="section-heading reveal">TRABALHA DE FORMA <span className="g">MAIS INTELIGENTE</span></h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.2rem' }} className="reveal">
          {[
            {
              icon: '📊', badge: 'yellow', badgeLabel: 'Estratégia', title: 'Aprende com os Insights',
              desc: 'Analisa o conteúdo com melhor desempenho e replica o que funciona. Insights disponíveis para contas profissionais — visualizações, alcance, saves e muito mais.',
              items: ['Identifica padrões nos posts de maior alcance', 'Analisa taxa de conclusão dos Reels', 'Descobre os melhores horários para publicar']
            },
            {
              icon: '📅', badge: 'pink', badgeLabel: 'Organização', title: 'Agenda Posts com Antecedência',
              desc: 'Agenda posts até 75 dias antes. Com o Meta Business Suite podes planear o mês inteiro de uma vez — não precisas de estar online no momento da publicação.',
              items: ['Até 75 dias de antecedência', 'Planeamento mensal no Meta Business Suite', 'Publica no horário de maior audiência']
            },
            {
              icon: '📝', badge: 'purple', badgeLabel: 'Criação em Massa', title: 'Rascunhos',
              desc: 'Salva ideias e cria conteúdo em massa — grava ou escreve tudo num dia e agenda para a semana. A forma mais eficiente de manter consistência sem burnout.',
              items: ['Guarda ideias para desenvolver depois', 'Cria conteúdo em batch numa sessão', 'Nunca percas uma ideia boa']
            },
            {
              icon: '🔗', badge: 'white', badgeLabel: 'Eficiência', title: 'Post Cruzado',
              desc: 'Publica o mesmo conteúdo no Instagram, Facebook e Threads sem mudar de aplicação. Um único esforço, três plataformas alcançadas.'
            },
            {
              icon: '🔄', badge: 'yellow', badgeLabel: 'Reutilização', title: 'Reutiliza Elementos de Reels',
              desc: 'Usa modelos de Reels existentes com as tuas próprias fotos e vídeos. O Remix também permite personalizar Reels de outros criadores de forma criativa.'
            },
            {
              icon: '➡️', badge: 'pink', badgeLabel: 'Conversão', title: 'Stories → Reels',
              desc: 'Converte Stories em Reels com um clique. Reutiliza conteúdo efémero e dá-lhe vida longa no feed de Reels — sem fazer mais trabalho.'
            },
          ].map(({ icon, badge, badgeLabel, title, desc, items }) => (
            <div key={title} className="card">
              <span className="card-icon">{icon}</span>
              <div className={`badge ${badge}`}>{badgeLabel}</div>
              <div className="card-title">{title}</div>
              <div className="card-desc">{desc}</div>
              {items && <ul className="check-list" style={{ marginTop: '1rem' }}>
                {items.map(item => <li key={item}>{item}</li>)}
              </ul>}
            </div>
          ))}
        </div>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Tecnologia</div></div>
        <h2 className="section-heading reveal">TRADUÇÃO <span className="g">AUTOMÁTICA COM IA</span></h2>

        <div className="info-box reveal" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🌍</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.8rem' }}>Dobra o alcance global dos teus Reels</div>
            <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.65, marginBottom: '1.2rem' }}>A Meta AI traduz, dubla e sincroniza automaticamente os lábios nos teus Reels. A tua voz e tom originais são preservados — parece que estás a falar na língua de destino.</div>
            <ul className="check-list">
              <li>Tradução automática sem edição manual</li>
              <li>Dublagem que preserva a voz original</li>
              <li>Sincronização labial automática</li>
              <li>Chega a audiências que não falam a tua língua</li>
            </ul>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
            {[{ num: 'PT', label: 'Português' }, { num: 'EN', label: 'Inglês' }, { num: 'ES', label: 'Espanhol' }, { num: 'HI', label: 'Hindi' }].map(({ num, label }) => (
              <div key={num} className="stat-box">
                <div className="stat-num">{num}</div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
