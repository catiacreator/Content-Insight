export default function Monetizar() {
  return (
    <>
      <div className="page-hero">
        <div className="page-eyebrow">Monetização · Ganhos</div>
        <h1>
          <span className="g">GANHA</span><br />
          <span className="o">DINHEIRO</span><br />
          <span className="g">A CRIAR</span>
        </h1>
        <p>A tua criatividade pode abrir portas para novas oportunidades. Conhece todas as formas de monetizar no Instagram — com o público, com marcas e com o próprio Instagram.</p>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Com o teu público</div></div>
        <h2 className="section-heading reveal">GANHAR COM <span className="g">A AUDIÊNCIA</span></h2>
        <p className="section-sub reveal">Monetiza diretamente através dos seguidores que já te apoiam — rendimento recorrente e previsível.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.2rem' }} className="reveal">
          <div className="card" style={{ borderColor: 'rgba(254,218,119,0.25)', background: 'linear-gradient(135deg,rgba(254,218,119,0.06),transparent)' }}>
            <span className="card-icon">🔐</span>
            <div className="badge yellow">Recorrente</div>
            <div className="card-title">Assinaturas</div>
            <div className="card-desc">Renda mensal recorrente através de conteúdo exclusivo para seguidores pagantes. A forma mais estável de monetização no Instagram.</div>
            <ul className="check-list" style={{ marginTop: '1rem' }}>
              <li>Rendimento mensal previsível</li>
              <li>Conteúdo exclusivo para subscritores</li>
              <li>Stories, posts e lives privadas</li>
              <li>Constrói comunidade de fãs mais engajados</li>
              <li>Define o preço mensalmente</li>
            </ul>
          </div>
          <div className="card">
            <span className="card-icon">🎁</span>
            <div className="badge pink">Apoio</div>
            <div className="card-title">Presentes</div>
            <div className="card-desc">Ganha dinheiro com fãs que querem demonstrar apoio ao teu conteúdo. Os espectadores compram presentes virtuais e enviam durante ou após os teus posts.</div>
            <ul className="check-list" style={{ marginTop: '1rem' }}>
              <li>Disponível em Reels e posts</li>
              <li>Fãs expressam apoio diretamente</li>
              <li>Sem subscrição necessária</li>
              <li>Reforça a relação com a comunidade</li>
            </ul>
          </div>
          <div className="card">
            <span className="card-icon">🏅</span>
            <div className="badge purple">Live</div>
            <div className="card-title">Selos em Live</div>
            <div className="card-desc">Durante transmissões ao vivo, os espectadores compram selos para mostrar apoio. Visíveis para todos — incentivam a competição positiva entre fãs.</div>
            <ul className="check-list" style={{ marginTop: '1rem' }}>
              <li>Exclusivo para transmissões ao vivo</li>
              <li>3 níveis de selos diferentes</li>
              <li>Destaca os apoiantes mais ativos</li>
              <li>Incentiva mais interação nas lives</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Com marcas</div></div>
        <h2 className="section-heading reveal">GANHAR COM <span className="g">MARCAS</span></h2>
        <p className="section-sub reveal">Colabora com marcas para chegar a novos públicos e criar rendimento adicional.</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="reveal">
          <div className="card">
            <span className="card-icon">📢</span>
            <div className="badge pink">Parcerias</div>
            <div className="card-title">Anúncios em Parceria</div>
            <div className="card-desc">As marcas turbinám o teu conteúdo com anúncios pagos — tu ganhas mais visibilidade e a marca chega a novos públicos através da tua voz autêntica.</div>
            <ul className="check-list" style={{ marginTop: '1rem' }}>
              <li>A marca paga para amplificar o teu conteúdo</li>
              <li>Chega a públicos fora dos teus seguidores</li>
              <li>Mantens controlo criativo</li>
              <li>Negociação direta com a marca</li>
              <li>Métricas partilhadas com o parceiro</li>
            </ul>
          </div>
          <div className="card" style={{ borderColor: 'rgba(131,58,180,0.25)', background: 'linear-gradient(135deg,rgba(131,58,180,0.06),transparent)' }}>
            <span className="card-icon">🛒</span>
            <div className="badge purple">Descoberta</div>
            <div className="card-title">Marketplace de Criadores</div>
            <div className="card-desc">Permite que marcas te descubram e proponham colaborações. Crias o perfil, as marcas filtram por nicho, audiência e engagement — e contactam-te diretamente.</div>
            <ul className="check-list" style={{ marginTop: '1rem' }}>
              <li>Marcas chegam até ti (inbound)</li>
              <li>Perfil com dados de audiência visíveis</li>
              <li>Filtragem por nicho e tamanho de conta</li>
              <li>Negociação integrada na plataforma</li>
              <li>Sem intermediários para parcerias menores</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Com o Instagram</div></div>
        <h2 className="section-heading reveal">GANHAR COM O <span className="g">PRÓPRIO INSTAGRAM</span></h2>

        <div className="info-box reveal" style={{ marginBottom: '2rem' }}>
          <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '1rem' }}>🎁</span>
          <div style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.6rem' }}>Bônus por Desempenho</div>
          <div style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.65, marginBottom: '1.2rem' }}>O Instagram recompensa criadores pelo desempenho de Reels, carrosséis e posts de imagem única. Os bônus são calculados com base em visualizações e engajamento — é essencialmente o Instagram a pagar-te por criares bom conteúdo.</div>
          <ul className="check-list">
            <li>Disponível para contas profissionais elegíveis</li>
            <li>Calculado sobre visualizações e engajamento</li>
            <li>Inclui Reels, carrosséis e imagens únicas</li>
            <li>Varia consoante o país e a conta</li>
          </ul>
        </div>

        <div className="section-label reveal"><div className="line"></div><div className="text">Estratégia</div></div>
        <h2 className="section-heading reveal">BOAS PRÁTICAS DE <span className="g">MONETIZAÇÃO</span></h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1rem' }} className="reveal">
          {[
            { icon: '🎯', title: 'Define as Tuas Metas', desc: 'Pensa primeiro nas tuas metas e como o teu público se encaixa nelas. A monetização tem de ser coerente com o posicionamento da conta — autenticidade primeiro.' },
            { icon: '🔀', title: 'Combina Ferramentas', desc: 'Experimenta uma combinação de ferramentas — assinaturas para rendimento base, presentes para apoio espontâneo, parcerias para crescimento. Diversifica os fluxos.' },
            { icon: '🧪', title: 'Testa e Analisa', desc: 'Testa diferentes estratégias e analisa os resultados — o que funciona para uma conta pode não funcionar para outra. Os insights são o teu melhor conselheiro.' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="card">
              <span className="card-icon">{icon}</span>
              <div className="card-title">{title}</div>
              <div className="card-desc">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
