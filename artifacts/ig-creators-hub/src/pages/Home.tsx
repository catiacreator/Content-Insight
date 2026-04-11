import { Link } from 'wouter';
import { useLang } from '../contexts/LanguageContext';

export default function Home() {
  const { t } = useLang();
  const h = t.home;

  return (
    <>
      <div className="home-hero">
        <div className="page-eyebrow">{h.eyebrow}</div>
        <h1>
          <span className="grad-text">{h.h1[0]}</span><br />
          <span style={{ WebkitTextStroke:'1px rgba(255,255,255,0.15)', WebkitTextFillColor:'transparent' }}>{h.h1[1]}</span><br />
          <span className="grad-text">{h.h1[2]}</span>
        </h1>
        <p style={{ fontSize:'0.97rem', lineHeight:1.75, color:'rgba(255,255,255,0.45)', maxWidth:'500px', marginBottom:'2.5rem' }}>{h.sub}</p>
        <div style={{ display:'flex', gap:'0.9rem', flexWrap:'wrap', justifyContent:'center' }}>
          <Link to="/crescer" className="btn-grad">{h.btn_start}</Link>
          <Link to="/reels" className="btn-outline">{h.btn_reels}</Link>
        </div>
      </div>

      <div className="stats-strip s4">
        {h.stats.map(({ num, label, desc }) => (
          <div key={num} className="stats-cell">
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'3rem', background:'var(--grad)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', lineHeight:1 }}>{num}</div>
            <div style={{ fontSize:'0.65rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'rgba(255,255,255,0.3)', marginBottom:'0.3rem' }}>{label}</div>
            <div style={{ fontSize:'0.83rem', fontWeight:600 }}>{desc}</div>
          </div>
        ))}
      </div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">{h.section_label}</div></div>
        <h2 className="section-heading reveal">{h.section_heading} <span className="g">{h.section_heading_grad}</span></h2>
        <p className="section-sub reveal">{h.section_sub}</p>

        <div className="g-3 reveal" style={{ marginBottom:0 }}>
          {[
            { to:'/inspiracao', icon:'💡', badge:'yellow', color:'var(--yellow)', card: h.cards[0] },
            { to:'/conteudo',   icon:'🎨', badge:'pink',   color:'#E879B0',       card: h.cards[1] },
            { to:'/tempo',      icon:'⚡', badge:'purple', color:'#B57BFF',       card: h.cards[2] },
            { to:'/crescer',    icon:'📈', badge:'yellow', color:'var(--yellow)', card: h.cards[3] },
            { to:'/monetizar',  icon:'💰', badge:'green',  color:'#4ADE80',       card: h.cards[4] },
            { to:'/reels',      icon:'🎬', badge:'pink',   color:'#E879B0',       card: h.cards[5] },
          ].map(({ to, icon, badge, color, card }) => (
            <Link key={to} to={to} className="card" style={{ textDecoration:'none', display:'block' }}>
              <span className="card-icon">{icon}</span>
              <div className={`badge ${badge}`}>{card.badge}</div>
              <div className="card-title">{card.title}</div>
              <div className="card-desc">{card.desc}</div>
              <div style={{ marginTop:'1rem', fontSize:'0.73rem', fontWeight:700, color }}>{h.see_section}</div>
            </Link>
          ))}

          <Link to="/seguranca" className="card" style={{ textDecoration:'none', display:'block' }}>
            <span className="card-icon">🔒</span>
            <div className="badge white">{h.cards[6].badge}</div>
            <div className="card-title">{h.cards[6].title}</div>
            <div className="card-desc">{h.cards[6].desc}</div>
            <div style={{ marginTop:'1rem', fontSize:'0.73rem', fontWeight:700, color:'rgba(255,255,255,0.4)' }}>{h.see_section}</div>
          </Link>

          <div className="info-box reveal span-2" style={{ display:'flex', alignItems:'center', gap:'1.5rem', flexWrap:'wrap' }}>
            <div style={{ flex:1, minWidth:'200px' }}>
              <div className="badge yellow">{h.tip_badge}</div>
              <div style={{ fontSize:'0.97rem', fontWeight:700, marginBottom:'0.5rem' }}>{h.tip_title}</div>
              <div style={{ fontSize:'0.81rem', lineHeight:1.65, color:'rgba(255,255,255,0.45)' }}>{h.tip_desc}</div>
            </div>
            <Link to="/crescer" className="btn-grad" style={{ flexShrink:0 }}>{h.tip_btn}</Link>
          </div>
        </div>
      </div>
    </>
  );
}
