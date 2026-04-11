export default function Seguranca() {
  return (
    <>
      <div className="page-hero">
        <div className="page-eyebrow">Proteção · Conta</div>
        <h1>
          <span className="g">SEGURANÇA</span><br />
          <span className="o">E</span><br />
          <span className="g">PROTEÇÃO</span>
        </h1>
        <p>Protege a tua conta, gere interações indesejadas e sabe como denunciar situações problemáticas. A tua segurança é prioridade.</p>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Conta segura</div></div>
        <h2 className="section-heading reveal">PROTEGE A <span className="g">TUA CONTA</span></h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.2rem' }} className="reveal">
          <div className="card" style={{ borderColor: 'rgba(254,218,119,0.2)' }}>
            <span className="card-icon">🔐</span>
            <div className="badge yellow">Essencial</div>
            <div className="card-title">Autenticação em Dois Fatores</div>
            <div className="card-desc">Ativa a autenticação em dois fatores para proteger o acesso à conta. Mesmo que a password seja comprometida, ninguém entra sem o segundo fator.</div>
            <ul className="check-list" style={{ marginTop: '1rem' }}>
              <li>Vai a Definições → Segurança → A2F</li>
              <li>Usa app autenticadora (mais seguro que SMS)</li>
              <li>Guarda os códigos de recuperação</li>
              <li>Ativa também no email e número associados</li>
            </ul>
          </div>
          <div className="card">
            <span className="card-icon">📧</span>
            <div className="badge pink">Acesso</div>
            <div className="card-title">Email e Password Fortes</div>
            <div className="card-desc">Usa um email dedicado à conta do Instagram — diferente do pessoal. Password única, longa e aleatória guardada num gestor de palavras-passe.</div>
            <ul className="check-list" style={{ marginTop: '1rem' }}>
              <li>Email exclusivo para o Instagram</li>
              <li>Password com 16+ caracteres aleatórios</li>
              <li>Nunca reutilizar passwords entre plataformas</li>
              <li>Usa um gestor de passwords (1Password, Bitwarden)</li>
            </ul>
          </div>
          <div className="card">
            <span className="card-icon">🖥️</span>
            <div className="badge purple">Monitorização</div>
            <div className="card-title">Dispositivos Autorizados</div>
            <div className="card-desc">Verifica regularmente quais os dispositivos com acesso à conta. Remove dispositivos desconhecidos imediatamente e altera a password se encontrares algo suspeito.</div>
            <ul className="check-list" style={{ marginTop: '1rem' }}>
              <li>Definições → Segurança → Atividade de login</li>
              <li>Verifica localizações de acesso recentes</li>
              <li>Remove sessões desconhecidas</li>
              <li>Faz isto pelo menos uma vez por mês</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Interações</div></div>
        <h2 className="section-heading reveal">GERE INTERAÇÕES <span className="g">INDESEJADAS</span></h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="reveal">
          <div className="card">
            <span className="card-icon">🔇</span>
            <div className="badge yellow">Controlo</div>
            <div className="card-title">Filtros de Comentários</div>
            <div className="card-desc">Ativa filtros automáticos para esconder comentários ofensivos ou com palavras específicas. Podes também configurar uma lista personalizada de palavras a bloquear.</div>
            <ul className="check-list" style={{ marginTop: '1rem' }}>
              <li>Definições → Privacidade → Comentários</li>
              <li>Filtro automático de linguagem ofensiva</li>
              <li>Lista personalizada de palavras bloqueadas</li>
              <li>Limita quem pode comentar (todos / seguidores / ninguém)</li>
            </ul>
          </div>
          <div className="card">
            <span className="card-icon">🚫</span>
            <div className="badge pink">Proteção</div>
            <div className="card-title">Bloquear e Restringir</div>
            <div className="card-desc">Bloquear impede todo o contacto. Restringir é mais subtil — a pessoa não sabe que foi restringida e os seus comentários ficam pendentes de aprovação.</div>
            <ul className="check-list" style={{ marginTop: '1rem' }}>
              <li>Bloquear: sem acesso ao perfil ou conteúdo</li>
              <li>Restringir: comentários invisíveis para outros</li>
              <li>DMs de contas restritas vão para pedidos</li>
              <li>Ideal para lidar com situações delicadas</li>
            </ul>
          </div>
          <div className="card">
            <span className="card-icon">🔕</span>
            <div className="badge purple">Pausas</div>
            <div className="card-title">Modo Silencioso e Pausas</div>
            <div className="card-desc">Ativa o modo silencioso para pausar notificações durante períodos de foco ou descanso. As pessoas que tentam contactar-te recebem uma resposta automática.</div>
          </div>
          <div className="card">
            <span className="card-icon">⚙️</span>
            <div className="badge white">Privacidade</div>
            <div className="card-title">Controlo de Marcações</div>
            <div className="card-desc">Define quem pode marcar-te em posts e Stories. Podes aprovar manualmente cada marcação antes de aparecer no teu perfil — essencial para contas maiores.</div>
            <ul className="check-list" style={{ marginTop: '1rem' }}>
              <li>Aprovação manual de marcações</li>
              <li>Limita quem pode marcar-te</li>
              <li>Remove marcações indesejadas retroativamente</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">Denúncias</div></div>
        <h2 className="section-heading reveal">DENUNCIA <span className="g">IMPOSTORES</span></h2>

        <div className="info-box reveal" style={{ marginBottom: '1.5rem' }}>
          <span style={{ fontSize: '2rem', display: 'block', marginBottom: '1rem' }}>⚠️</span>
          <div style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.6rem' }}>O que fazer se encontrares uma conta falsa tua</div>
          <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.65, marginBottom: '1.2rem' }}>Contas impostoras que se fazem passar por ti podem prejudicar a tua reputação e enganar a tua audiência. O Instagram tem um processo específico para denunciar e remover estas contas.</div>
          <ul className="check-list">
            <li>Vai ao perfil da conta falsa e prime os três pontos</li>
            <li>Seleciona "Denunciar" → "É uma conta falsa" → "Está a fazer-se passar por mim"</li>
            <li>Para contas verificadas ou com muitos seguidores, o processo é mais rápido</li>
            <li>Guarda capturas de ecrã como evidência antes de denunciar</li>
            <li>Informa a tua audiência nas Stories para evitar confusão</li>
          </ul>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1rem' }} className="reveal">
          {[
            { icon: '📋', title: 'Políticas do Instagram', desc: 'Conhece as Diretrizes da Comunidade e as Políticas de Recomendação para garantires que o teu conteúdo está sempre dentro das regras.' },
            { icon: '👤', title: 'Contas de Adolescentes', desc: 'O Instagram tem proteções especiais para utilizadores menores de 18 anos. Se tens conteúdo direcionado a jovens, conhece as restrições aplicáveis.' },
            { icon: '🆘', title: 'Centro de Ajuda', desc: 'Se a tua conta for comprometida ou banida injustamente, o Centro de Ajuda do Instagram tem formulários de apelação e suporte específico para criadores.' },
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
