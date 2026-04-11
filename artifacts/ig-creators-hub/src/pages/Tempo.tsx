import { useLang } from '../contexts/LanguageContext';

export default function Tempo() {
  const { t } = useLang();
  const p = t.tempo;
  const badgeColors = ['yellow','pink','purple','white','yellow','pink'];

  return (
    <>
      <div className="page-hero">
        <div className="page-eyebrow">{p.eyebrow}</div>
        <h1>
          <span className="o">{p.h1[0]}</span><br />
          <span className="g">{p.h1[1]}</span><br />
          <span className="o">{p.h1[2]}</span>
        </h1>
        <p>{p.sub}</p>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">{p.s1_label}</div></div>
        <h2 className="section-heading reveal">{p.s1_heading} <span className="g">{p.s1_grad}</span></h2>
        <p className="section-sub reveal">{p.s1_sub}</p>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.5rem' }} className="reveal">
          <div className="info-box" style={{ display:'flex', flexDirection:'column', gap:'1.5rem' }}>
            <div>
              <div style={{ fontSize:'3rem', marginBottom:'0.8rem' }}>📱</div>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'2rem', background:'var(--grad)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', marginBottom:'0.5rem' }}>{p.edits_title}</div>
              <div style={{ fontSize:'0.85rem', color:'rgba(255,255,255,0.45)', lineHeight:1.65 }}>{p.edits_desc}</div>
            </div>
            <a href="https://about.instagram.com/blog/announcements/introducing-edits" target="_blank" rel="noreferrer" className="btn-grad" style={{ alignSelf:'flex-start' }}>{p.edits_btn}</a>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.8rem' }}>
            {p.edits_features.map(({ icon, title, desc }) => (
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
        <div className="section-label reveal"><div className="line"></div><div className="text">{p.s2_label}</div></div>
        <h2 className="section-heading reveal">{p.s2_heading} <span className="g">{p.s2_grad}</span></h2>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1.2rem' }} className="reveal">
          {p.tools.map(({ icon, badge, title, desc, items }, i) => (
            <div key={title} className="card">
              <span className="card-icon">{icon}</span>
              <div className={`badge ${badgeColors[i]}`}>{badge}</div>
              <div className="card-title">{title}</div>
              <div className="card-desc">{desc}</div>
              {items && <ul className="check-list" style={{ marginTop:'1rem' }}>
                {items.map(item => <li key={item}>{item}</li>)}
              </ul>}
            </div>
          ))}
        </div>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">{p.s3_label}</div></div>
        <h2 className="section-heading reveal">{p.s3_heading} <span className="g">{p.s3_grad}</span></h2>

        <div className="info-box reveal" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'2rem', alignItems:'center' }}>
          <div>
            <div style={{ fontSize:'2rem', marginBottom:'1rem' }}>🌍</div>
            <div style={{ fontSize:'1.1rem', fontWeight:700, marginBottom:'0.8rem' }}>{p.ai_title}</div>
            <div style={{ fontSize:'0.85rem', color:'rgba(255,255,255,0.45)', lineHeight:1.65, marginBottom:'1.2rem' }}>{p.ai_desc}</div>
            <ul className="check-list">
              {p.ai_items.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.8rem' }}>
            {[{ num:'PT', label:'Português' },{ num:'EN', label:'English' },{ num:'ES', label:'Español' },{ num:'HI', label:'Hindi' }].map(({ num, label }) => (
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
