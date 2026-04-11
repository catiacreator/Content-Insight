export default function Conteudo() {
  return (
    <>
      <div className="page-hero">
        <div className="page-eyebrow">Criar · Conteúdo</div>
        <h1>
          <span className="g">CONTEÚDO</span><br />
          <span className="o">ENVOLVENTE</span>
        </h1>
        <p>Expressão criativa que cria conexões reais. Conhece as ferramentas novas, as boas práticas para Reels e as estratégias para cultivar uma audiência fiel.</p>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Novidades 2026</div></div>
        <h2 className="section-heading reveal">FERRAMENTAS <span className="g">NOVAS</span></h2>
        <p className="section-sub reveal">O Instagram continua a lançar funcionalidades que tornam mais fácil criar conteúdo de qualidade e testar ideias sem risco.</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.2rem' }} className="reveal">
          <div className="card" style={{ borderColor: 'rgba(254,218,119,0.2)', background: 'linear-gradient(135deg,rgba(254,218,119,0.05),transparent)' }}>
            <span className="card-icon">🧪</span>
            <div className="badge yellow">Novo</div>
            <div className="card-title">Reels de Teste</div>
            <div className="card-desc">Partilha Reels com não seguidores primeiro, antes de publicares para os teus seguidores. Após 24h tens as métricas de engajamento disponíveis para decidir se publicas ou não.</div>
            <ul className="check-list" style={{ marginTop: '1rem' }}>
              <li>Não aparece no teu perfil público</li>
              <li>Mostrado apenas a não seguidores</li>
              <li>Dados reais antes do comprometimento</li>
              <li>Requer conta profissional</li>
            </ul>
          </div>
          <div className="card">
            <span className="card-icon">📝</span>
            <div className="badge pink">Atualizado</div>
            <div className="card-title">Ferramentas de Texto</div>
            <div className="card-desc">Mais formas de te expressares com texto — novas fontes, animações, posicionamento e personalização visual para tornar cada Reel único e reconhecível.</div>
            <ul className="check-list" style={{ marginTop: '1rem' }}>
              <li>Múltiplos estilos tipográficos</li>
              <li>Animações de entrada e saída</li>
              <li>Texto sincronizado com o áudio</li>
              <li>Fontes com IA no app Edits</li>
            </ul>
          </div>
          <div className="card" style={{ borderColor: 'rgba(131,58,180,0.2)', background: 'linear-gradient(135deg,rgba(131,58,180,0.05),transparent)' }}>
            <span className="card-icon">🎶</span>
            <div className="badge purple">Novo</div>
            <div className="card-title">Até 20 Faixas de Áudio</div>
            <div className="card-desc">Adiciona até 20 faixas de áudio num único Reel, com alinhamento visual entre faixas. Cria camadas de som sem sair do editor do Instagram.</div>
            <ul className="check-list" style={{ marginTop: '1rem' }}>
              <li>Alinhamento visual entre faixas</li>
              <li>Usa apenas áudio licenciado para monetizar</li>
              <li>Mistura voz, música e efeitos sonoros</li>
              <li>Controlo de volume por faixa</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Boas práticas</div></div>
        <h2 className="section-heading reveal">8 REGRAS PARA <span className="g">REELS QUE FUNCIONAM</span></h2>
        <p className="section-sub reveal">As melhores práticas recomendadas diretamente pelo Instagram para maximizar o alcance e o engajamento dos teus Reels.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem' }} className="reveal">
          {[
            { icon: '🫶', title: 'Conteúdo Partilhável', desc: 'Cria conteúdo que as pessoas queiram enviar a amigos. A partilha é um dos sinais mais fortes para o algoritmo.' },
            { icon: '⏱️', title: 'Hook nos Primeiros 3s', desc: 'Prende a atenção imediatamente — nos primeiros 3 segundos decides se alguém continua a ver ou faz scroll.' },
            { icon: '🎥', title: 'Alta Resolução', desc: 'Carrega sempre na maior resolução possível. O Instagram recomenda mínimo 720p e 30fps para boa distribuição.' },
            { icon: '🎵', title: 'Áudio em Alta', desc: 'Usa músicas e sons em tendência. A seta de tendência na biblioteca de sons indica os áudios com melhor desempenho.' },
            { icon: '📝', title: 'Otimiza para Sem Som', desc: '85% das pessoas vê sem som. Adiciona texto e legendas para que a mensagem chegue sempre, com ou sem áudio.' },
            { icon: '🤝', title: 'Responde a Comentários', desc: 'Interage com os comentários nos primeiros dias — é quando o algoritmo ainda está a avaliar o desempenho do post.' },
            { icon: '⏰', title: 'Menos de 3 Minutos', desc: 'Reels com mais de 3 minutos não são recomendados a novos públicos pelo algoritmo. Mantém o conteúdo conciso.' },
            { icon: '🚫', title: 'Não Copies', desc: 'O Instagram recomenda apenas conteúdo original. Copias reduzem drasticamente o alcance — e não valem o risco.' },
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
        <div className="section-label reveal"><div className="line"></div><div className="text">Estratégia</div></div>
        <h2 className="section-heading reveal">DIVERSIFICA O <span className="g">TEU CONTEÚDO</span></h2>
        <p className="section-sub reveal">Não depencas de um só formato. Cada tipo de conteúdo tem uma função diferente na tua estratégia.</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }} className="reveal">
          <div className="card">
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <span style={{ fontSize: '2rem' }}>📱</span>
              <div>
                <div className="badge yellow">Formatos</div>
                <div className="card-title">Variedade no Feed</div>
              </div>
            </div>
            <div className="card-desc" style={{ marginBottom: '1rem' }}>Usa todos os formatos disponíveis — fotos, carrosséis, Reels, Stories e transmissões ao vivo. Cada um serve um propósito diferente na jornada da audiência.</div>
            <ul className="check-list">
              <li>Reels: alcance e descoberta por novos públicos</li>
              <li>Carrosséis: saves e valor educativo</li>
              <li>Stories: proximidade e interação diária</li>
              <li>Lives: conversão e comunidade em tempo real</li>
            </ul>
          </div>
          <div className="card">
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <span style={{ fontSize: '2rem' }}>💬</span>
              <div>
                <div className="badge pink">Conexão</div>
                <div className="card-title">Cultiva a Audiência</div>
              </div>
            </div>
            <div className="card-desc" style={{ marginBottom: '1rem' }}>A conexão real constrói-se na consistência e na resposta genuína. Evita "isca de engajamento" — o algoritmo penaliza interações artificiais.</div>
            <ul className="check-list">
              <li>Responde a comentários e DMs</li>
              <li>Usa Stories para criar proximidade diária</li>
              <li>Lives para conversas em tempo real</li>
              <li>Canais de transmissão para atualizações exclusivas</li>
            </ul>
          </div>
          <div className="info-box reveal" style={{ gridColumn: 'span 2' }}>
            <div style={{ fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: '0.8rem' }}>♿ Acessibilidade</div>
            <div style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>Cria conteúdo para todos</div>
            <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.65 }}>O Instagram recomenda o uso de recursos de acessibilidade — legendas automáticas nos Reels, texto sincronizado com o áudio e descrições de imagem nos posts. Para além de ser a coisa certa a fazer, melhora o desempenho (mais pessoas conseguem consumir o conteúdo).</div>
          </div>
        </div>
      </div>
    </>
  );
}
