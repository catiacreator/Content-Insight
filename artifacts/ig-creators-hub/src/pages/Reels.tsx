export default function Reels() {
  return (
    <>
      <div className="page-hero">
        <div className="page-eyebrow">Formato · Vídeo Curto</div>
        <h1>
          <span className="g">GUIA</span><br />
          <span className="o">COMPLETO</span><br />
          <span className="g">DE REELS</span>
        </h1>
        <p>Não existe um jeito certo no Reels — explora, experimenta, colabora e cria várias vezes. O teu próximo Reel pode ser o que chega a milhões.</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4,1fr)',
        gap: '1px',
        background: 'rgba(255,255,255,0.05)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        position: 'relative',
        zIndex: 1,
      }}>
        {[
          { num: '50%', label: 'do tempo no Instagram' },
          { num: '4.5B', label: 'Reels partilhados/dia' },
          { num: '3s', label: 'janela de atenção' },
          { num: '3min', label: 'duração máxima recomendada' },
        ].map(({ num, label }) => (
          <div key={num} style={{ background: 'var(--black)', padding: '2rem', textAlign: 'center' }}>
            <div className="stat-num">{num}</div>
            <div className="stat-label">{label}</div>
          </div>
        ))}
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Mentalidade</div></div>
        <h2 className="section-heading reveal">O QUE FAZ UM <span className="g">BOM REEL</span></h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.2rem' }} className="reveal">
          {[
            { icon: '🪞', badge: 'yellow', badgeLabel: 'Identificação', title: 'Relaciona-se com o Público', desc: 'Se as pessoas pensam "isso sou eu" ou "eu faço exatamente isso", estás no caminho certo. O melhor conteúdo é o que faz alguém sentir que foi criado especificamente para ele.' },
            { icon: '🎭', badge: 'pink', badgeLabel: 'Autenticidade', title: 'Expressa a Tua Perspetiva', desc: 'Mostra a personalidade, partilha paixões, ensina algo que aprendeste. A voz autêntica diferencia — não há dois criadores iguais e isso é uma vantagem, não um problema.' },
            { icon: '🌊', badge: 'purple', badgeLabel: 'Tendências', title: 'Participa na Conversa', desc: 'Dá o teu toque único às tendências do momento. Participar em tendências acelera a descoberta — o teu ângulo pessoal é o que te distingue de outros Reels sobre o mesmo tema.' },
            { icon: '🚀', badge: 'white', badgeLabel: 'Coragem', title: 'Não Tens Medo de Errar', desc: 'Não existe um jeito "certo" de criar um Reel. A perfeição paralisa. O Reel imperfeito publicado supera sempre o Reel perfeito que ficou em rascunho.' },
            { icon: '✨', badge: 'yellow', badgeLabel: 'Criatividade', title: 'Surpreende as Pessoas', desc: 'Grandes revelações, piadas, reviravoltas, transições inesperadas. O elemento surpresa aumenta o tempo de visualização e a probabilidade de partilha espontânea.' },
            { icon: '💡', badge: 'pink', badgeLabel: 'Simplicidade', title: 'Não Pensas Demais', desc: 'Se consegues criar Stories, consegues criar Reels. A câmera já tens. A ideia também. O único obstáculo é o perfeccionismo — e ele nunca fez crescer nenhuma conta.' },
          ].map(({ icon, badge, badgeLabel, title, desc }) => (
            <div key={title} className="card">
              <span className="card-icon">{icon}</span>
              <div className={`badge ${badge}`}>{badgeLabel}</div>
              <div className="card-title">{title}</div>
              <div className="card-desc">{desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Funcionalidades</div></div>
        <h2 className="section-heading reveal">FERRAMENTAS <span className="g">EXCLUSIVAS DE REELS</span></h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="reveal">
          {[
            { icon: '🧪', badge: 'yellow', badgeLabel: 'Novo', title: 'Reels de Teste', desc: 'Partilha com não seguidores primeiro para medir o desempenho antes de comprometeres com a publicação total. Não aparece no perfil. Após 24h tens métricas completas.', items: ['Testa sem pressão ou risco reputacional', 'Dados reais antes de publicares', 'Requer conta profissional', 'Ideal para ideias experimentais'] },
            { icon: '🎶', badge: 'pink', badgeLabel: 'Até 20 faixas', title: 'Múltiplas Faixas de Áudio', desc: 'Combina até 20 faixas de áudio num único Reel — voz, música, efeitos sonoros, tudo com alinhamento visual entre faixas. Sem sair do editor.' },
            { icon: '📝', badge: 'purple', badgeLabel: 'Expressão', title: 'Ferramentas de Texto Avançadas', desc: 'Novas fontes, animações de entrada/saída, texto sincronizado com áudio. Texto não é só informação — é design.' },
            { icon: '💬', badge: 'white', badgeLabel: 'Comunidade', title: 'Resposta com Reel', desc: 'Responde a comentários criando um Reel — o comentário aparece como figurinha no vídeo. Cria conteúdo a partir das perguntas da audiência.' },
            { icon: '🎤', badge: 'yellow', badgeLabel: 'Produção', title: 'Duplo (Câmera Dupla)', desc: 'Grava com câmera frontal e traseira simultaneamente. Reação ao vivo, POV duplo, mostrar e comentar — tudo num único clipe.' },
            { icon: '🎬', badge: 'pink', badgeLabel: 'Biblioteca', title: 'Central de Clipes', desc: 'Pesquisa mídia de programas, filmes e séries para incluir nos Reels. Conteúdo de referência cultural integrado diretamente no editor.' },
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
        <div className="section-label reveal"><div className="line"></div><div className="text">Guia prático</div></div>
        <h2 className="section-heading reveal">DA IDEIA AO <span className="g">REEL PUBLICADO</span></h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: 'rgba(255,255,255,0.05)' }} className="reveal">
          {[
            { num: '01', title: 'Define o hook — a primeira frase', desc: 'Qual é a frase que obriga alguém a parar de fazer scroll? Começa por aqui. Tudo o resto do Reel serve para cumprir a promessa dessa primeira frase.' },
            { num: '02', title: 'Escolhe o formato: falar ou mostrar?', desc: 'Talking head, tutorial, B-roll com voz off, texto com música. Cada formato tem o seu momento — escolhe o que serve melhor a mensagem, não o que é mais fácil.' },
            { num: '03', title: 'Grava em alta qualidade', desc: 'Mínimo 720p. Boa iluminação (natural funciona). Som limpo. O algoritmo favorece vídeo de qualidade — e a audiência também abandona conteúdo com mau áudio imediatamente.' },
            { num: '04', title: 'Adiciona legendas — sempre', desc: '85% vê sem som. As legendas não são opcional — são obrigação. Usa o editor automático do Instagram ou do app Edits. Revê sempre antes de publicar.' },
            { num: '05', title: 'Escolhe o áudio certo', desc: 'Áudio original ou em tendência — ambos têm vantagens. Verifica a seta de tendência na biblioteca. Se usas áudio de terceiros, usa apenas da Coleção de Sons da Meta para poder monetizar.' },
            { num: '06', title: 'Publica e responde nas primeiras 24h', desc: 'Nos primeiros 2 dias o algoritmo está a avaliar. Responde a todos os comentários. Partilha nos Stories. Pede a pessoas próximas que interajam. A janela de oportunidade é curta.' },
          ].map(({ num, title, desc }) => (
            <div key={num} style={{ background: 'var(--gray)', padding: '1.8rem 2rem', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '2rem', alignItems: 'center', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '3rem', background: 'var(--grad)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1, width: '50px', textAlign: 'center' }}>{num}</div>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.4rem' }}>{title}</div>
                <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
