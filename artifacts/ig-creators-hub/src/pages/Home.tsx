import { Link } from 'wouter';
import { useLang } from '../contexts/LanguageContext';

export default function Home() {
  const { t } = useLang();
  const h = t.home;

  return (
    <>
      <div style={{ padding:'6rem 3rem 5rem', textAlign:'center', display:'flex', flexDirection:'column', alignItems:'center', maxWidth:'100%', position:'relative', zIndex:1 }}>
        <div className="page-eyebrow">{h.eyebrow}</div>
        <h1 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'clamp(5rem,12vw,9rem)', lineHeight:0.9, letterSpacing:'0.02em', marginBottom:'1.5rem' }}>
          <span className="grad-text">{h.h1[0]}</span><br />
          <span style={{ WebkitTextStroke:'1px rgba(255,255,255,0.15)', WebkitTextFillColor:'transparent' }}>{h.h1[1]}</span><br />
          <span className="grad-text">{h.h1[2]}</span>
        </h1>
        <p style={{ fontSize:'1.05rem', lineHeight:1.75, color:'rgba(255,255,255,0.45)', maxWidth:'520px', marginBottom:'3rem' }}>{h.sub}</p>
        <div style={{ display:'flex', gap:'1rem', flexWrap:'wrap', justifyContent:'center' }}>
          <Link to="/crescer" className="btn-grad">{h.btn_start}</Link>
          <Link to="/reels" className="btn-outline">{h.btn_reels}</Link>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1px', background:'rgba(255,255,255,0.05)', borderTop:'1px solid rgba(255,255,255,0.05)', borderBottom:'1px solid rgba(255,255,255,0.05)', position:'relative', zIndex:1 }}>
        {h.stats.map(({ num, label, desc }) => (
          <div key={num} style={{ background:'var(--black)', padding:'2rem', transition:'background 0.3s' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(254,218,119,0.04)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'var(--black)')}>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'3.5rem', background:'var(--grad)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', lineHeight:1 }}>{num}</div>
            <div style={{ fontSize:'0.68rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'rgba(255,255,255,0.3)', marginBottom:'0.4rem' }}>{label}</div>
            <div style={{ fontSize:'0.85rem', fontWeight:600 }}>{desc}</div>
          </div>
        ))}
      </div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">{h.section_label}</div></div>
        <h2 className="section-heading reveal">{h.section_heading} <span className="g">{h.section_heading_grad}</span></h2>
        <p className="section-sub reveal">{h.section_sub}</p>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1.2rem' }} className="index-grid">
          {[
            { to:'/inspiracao', icon:'💡', badge:'yellow', color:'var(--yellow)', card: h.cards[0] },
            { to:'/conteudo',   icon:'🎨', badge:'pink',   color:'#E879B0',       card: h.cards[1] },
            { to:'/tempo',      icon:'⚡', badge:'purple', color:'#B57BFF',       card: h.cards[2] },
            { to:'/crescer',    icon:'📈', badge:'yellow', color:'var(--yellow)', card: h.cards[3] },
            { to:'/monetizar',  icon:'💰', badge:'green',  color:'#4ADE80',       card: h.cards[4] },
            { to:'/reels',      icon:'🎬', badge:'pink',   color:'#E879B0',       card: h.cards[5] },
          ].map(({ to, icon, badge, color, card }) => (
            <Link key={to} to={to} className="card reveal" style={{ textDecoration:'none', display:'block' }}>
              <span className="card-icon">{icon}</span>
              <div className={`badge ${badge}`}>{card.badge}</div>
              <div className="card-title">{card.title}</div>
              <div className="card-desc">{card.desc}</div>
              <div style={{ marginTop:'1.2rem', fontSize:'0.75rem', fontWeight:700, color }}>{h.see_section}</div>
            </Link>
          ))}

          <Link to="/seguranca" className="card reveal" style={{ textDecoration:'none', display:'block', gridColumn:'span 1' }}>
            <span className="card-icon">🔒</span>
            <div className="badge white">{h.cards[6].badge}</div>
            <div className="card-title">{h.cards[6].title}</div>
            <div className="card-desc">{h.cards[6].desc}</div>
            <div style={{ marginTop:'1.2rem', fontSize:'0.75rem', fontWeight:700, color:'rgba(255,255,255,0.4)' }}>{h.see_section}</div>
          </Link>

          <div className="info-box reveal" style={{ gridColumn:'span 2', display:'flex', alignItems:'center', gap:'2rem', flexWrap:'wrap' }}>
            <div style={{ flex:1, minWidth:'220px' }}>
              <div className="badge yellow">{h.tip_badge}</div>
              <div style={{ fontSize:'1rem', fontWeight:700, marginBottom:'0.6rem' }}>{h.tip_title}</div>
              <div style={{ fontSize:'0.82rem', lineHeight:1.65, color:'rgba(255,255,255,0.45)' }}>{h.tip_desc}</div>
            </div>
            <Link to="/crescer" className="btn-grad" style={{ flexShrink:0 }}>{h.tip_btn}</Link>
          </div>
        </div>
      </div>

      <style>{`@media(max-width:768px){.index-grid{grid-template-columns:1fr!important}}`}</style>
    </>
  );
}
