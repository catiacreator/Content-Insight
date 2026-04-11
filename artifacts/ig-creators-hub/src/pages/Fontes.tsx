import { useLang } from '../contexts/LanguageContext';

export default function Fontes() {
  const { t } = useLang();
  const p = t.fontes;

  const sections = [
    {
      topic: { 'pt-PT': 'Algoritmo & Reels', 'pt-BR': 'Algoritmo & Reels', en: 'Algorithm & Reels', es: 'Algoritmo & Reels', fr: 'Algorithme & Reels' },
      page: { 'pt-PT': 'Reels · Crescer', 'pt-BR': 'Reels · Crescer', en: 'Reels · Grow', es: 'Reels · Crecer', fr: 'Reels · Grandir' },
      color: '#C13584',
      sources: [
        { title: 'Instagram Creators — how the algorithm works', url: 'https://creators.instagram.com/grow/reels', domain: 'creators.instagram.com' },
        { title: 'Meta Newsroom — 4.5 billion Reels per day', url: 'https://about.fb.com/news/2022/10/instagram-reels-growth/', domain: 'about.fb.com' },
        { title: 'Instagram Help — Test Reels', url: 'https://help.instagram.com/1844565519453554', domain: 'help.instagram.com' },
        { title: 'Meta — App Edits (4K export)', url: 'https://about.fb.com/news/2024/04/meta-introduces-edits-app/', domain: 'about.fb.com' },
      ],
    },
    {
      topic: { 'pt-PT': 'Inspiração & Estratégia de Conteúdo', 'pt-BR': 'Inspiração & Estratégia de Conteúdo', en: 'Inspiration & Content Strategy', es: 'Inspiración & Estrategia de Contenido', fr: 'Inspiration & Stratégie de Contenu' },
      page: { 'pt-PT': 'Inspiração · Conteúdo', 'pt-BR': 'Inspiração · Conteúdo', en: 'Inspiration · Content', es: 'Inspiración · Contenido', fr: 'Inspiration · Contenu' },
      color: '#F77737',
      sources: [
        { title: 'Later Blog — Instagram content strategies', url: 'https://later.com/blog/instagram-content-strategy/', domain: 'later.com' },
        { title: 'Hootsuite — Instagram best practices 2024/25', url: 'https://blog.hootsuite.com/instagram-marketing/', domain: 'blog.hootsuite.com' },
        { title: 'Creator Academy — visual storytelling', url: 'https://creators.instagram.com/grow/content', domain: 'creators.instagram.com' },
        { title: 'Buffer — content creation guide', url: 'https://buffer.com/library/instagram-marketing/', domain: 'buffer.com' },
      ],
    },
    {
      topic: { 'pt-PT': 'Poupar Tempo & Ferramentas', 'pt-BR': 'Economizar Tempo & Ferramentas', en: 'Save Time & Tools', es: 'Ahorrar Tiempo & Herramientas', fr: 'Gagner du Temps & Outils' },
      page: { 'pt-PT': 'Poupar Tempo', 'pt-BR': 'Economizar Tempo', en: 'Save Time', es: 'Ahorrar Tiempo', fr: 'Gagner du Temps' },
      color: '#FEDA77',
      sources: [
        { title: 'Meta AI — auto-translation and dubbing of Reels', url: 'https://about.fb.com/news/2024/04/introducing-meta-ai/', domain: 'about.fb.com' },
        { title: 'Instagram Help — scheduling posts', url: 'https://help.instagram.com/1640027563117550', domain: 'help.instagram.com' },
        { title: 'Meta Business Suite — content management', url: 'https://business.meta.com/tools/meta-business-suite/', domain: 'business.meta.com' },
        { title: 'Canva for Content Creators', url: 'https://www.canva.com/learn/instagram-creator/', domain: 'canva.com' },
      ],
    },
    {
      topic: { 'pt-PT': 'Crescimento de Conta', 'pt-BR': 'Crescimento de Conta', en: 'Account Growth', es: 'Crecimiento de Cuenta', fr: 'Croissance du Compte' },
      page: { 'pt-PT': 'Crescer', 'pt-BR': 'Crescer', en: 'Grow', es: 'Crecer', fr: 'Grandir' },
      color: '#833AB4',
      sources: [
        { title: 'Instagram Help — professional accounts and insights', url: 'https://help.instagram.com/502981923235522', domain: 'help.instagram.com' },
        { title: 'Social Blade — growth analysis', url: 'https://socialblade.com/instagram/', domain: 'socialblade.com' },
        { title: 'HypeAuditor — creator metrics', url: 'https://hypeauditor.com/blog/instagram-growth/', domain: 'hypeauditor.com' },
        { title: 'Sprout Social — Instagram engagement study 2025', url: 'https://sproutsocial.com/insights/instagram-stats/', domain: 'sproutsocial.com' },
      ],
    },
    {
      topic: { 'pt-PT': 'Monetização', 'pt-BR': 'Monetização', en: 'Monetization', es: 'Monetización', fr: 'Monétisation' },
      page: { 'pt-PT': 'Monetizar', 'pt-BR': 'Monetizar', en: 'Monetize', es: 'Monetizar', fr: 'Monétiser' },
      color: '#FF5E78',
      sources: [
        { title: 'Instagram for Creators — ways to earn', url: 'https://creators.instagram.com/earn', domain: 'creators.instagram.com' },
        { title: 'Meta — Creator Subscriptions', url: 'https://help.instagram.com/1051823321760399', domain: 'help.instagram.com' },
        { title: 'Meta Business — paid partnerships', url: 'https://business.meta.com/blog/paid-partnerships/', domain: 'business.meta.com' },
        { title: 'Creator Marketplace — brand collaborations', url: 'https://creators.instagram.com/grow/creator-marketplace', domain: 'creators.instagram.com' },
      ],
    },
    {
      topic: { 'pt-PT': 'Segurança & Privacidade', 'pt-BR': 'Segurança & Privacidade', en: 'Safety & Privacy', es: 'Seguridad & Privacidad', fr: 'Sécurité & Confidentialité' },
      page: { 'pt-PT': 'Segurança', 'pt-BR': 'Segurança', en: 'Safety', es: 'Seguridad', fr: 'Sécurité' },
      color: '#4FC3F7',
      sources: [
        { title: 'Instagram Help — protecting your account', url: 'https://help.instagram.com/196883487377501', domain: 'help.instagram.com' },
        { title: 'Meta — two-factor authentication', url: 'https://help.instagram.com/566810106808145', domain: 'help.instagram.com' },
        { title: 'Instagram Help — reporting content and accounts', url: 'https://help.instagram.com/165828726894770', domain: 'help.instagram.com' },
        { title: 'Meta Privacy Center', url: 'https://www.facebook.com/privacy/center/', domain: 'facebook.com' },
      ],
    },
  ];

  const { lang } = useLang();

  return (
    <>
      <div style={{ padding:'6rem 2rem 4rem', maxWidth:'900px', margin:'0 auto', position:'relative', zIndex:1 }}>
        <div className="page-eyebrow">{p.eyebrow}</div>
        <h1 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'clamp(3.5rem,9vw,6rem)', lineHeight:0.9, letterSpacing:'0.02em', marginBottom:'1rem' }}>
          <span className="grad-text">{p.h1}</span>
        </h1>
        <p style={{ fontSize:'1rem', lineHeight:1.75, color:'rgba(255,255,255,0.45)', maxWidth:'600px', marginBottom:'3.5rem' }}>{p.sub}</p>

        <div style={{ display:'flex', flexDirection:'column', gap:'2.5rem' }}>
          {sections.map(s => (
            <div key={s.topic['pt-PT']} style={{ background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:'16px', overflow:'hidden' }}>
              <div style={{ padding:'1.2rem 1.5rem', borderBottom:'1px solid rgba(255,255,255,0.07)', display:'flex', alignItems:'center', gap:'1rem' }}>
                <div style={{ width:'10px', height:'10px', borderRadius:'50%', background:s.color, flexShrink:0 }} />
                <div>
                  <div style={{ fontWeight:700, fontSize:'0.95rem', color:'#fff', letterSpacing:'0.02em' }}>{s.topic[lang as keyof typeof s.topic]}</div>
                  <div style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.3)', letterSpacing:'0.05em', marginTop:'0.1rem', textTransform:'uppercase' }}>{p.page_label} {s.page[lang as keyof typeof s.page]}</div>
                </div>
              </div>
              <div style={{ display:'flex', flexDirection:'column' }}>
                {s.sources.map((src, i) => (
                  <a key={i} href={src.url} target="_blank" rel="noopener noreferrer"
                    style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:'1rem', padding:'1rem 1.5rem', borderBottom:i < s.sources.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none', transition:'background 0.15s', textDecoration:'none' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                    <span style={{ fontSize:'0.88rem', color:'rgba(255,255,255,0.75)', lineHeight:1.4 }}>{src.title}</span>
                    <span style={{ fontSize:'0.68rem', color:s.color, fontWeight:600, letterSpacing:'0.04em', whiteSpace:'nowrap', flexShrink:0, opacity:0.85 }}>↗ {src.domain}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p style={{ marginTop:'3rem', fontSize:'0.8rem', color:'rgba(255,255,255,0.25)', lineHeight:1.7, borderTop:'1px solid rgba(255,255,255,0.07)', paddingTop:'2rem' }}>
          {p.footer_note}
        </p>
      </div>
    </>
  );
}
