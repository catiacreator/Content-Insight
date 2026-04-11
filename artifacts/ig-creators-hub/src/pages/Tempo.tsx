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

        <div className="g-2 reveal">
          <div className="info-box" style={{ display:'flex', flexDirection:'column', gap:'1.3rem' }}>
            <div>
              <div style={{ fontSize:'2.8rem', marginBottom:'0.7rem' }}>📱</div>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'1.9rem', background:'var(--grad)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', marginBottom:'0.5rem' }}>{p.edits_title}</div>
              <div style={{ fontSize:'0.84rem', color:'rgba(255,255,255,0.45)', lineHeight:1.65 }}>{p.edits_desc}</div>
            </div>
            <a href="https://about.instagram.com/blog/announcements/introducing-edits" target="_blank" rel="noreferrer" className="btn-grad" style={{ alignSelf:'flex-start' }}>{p.edits_btn}</a>
          </div>
          <div className="g-2t">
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

        <div className="g-3 reveal">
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

        <div className="info-box reveal">
          <div className="g-inner">
            <div>
              <div style={{ fontSize:'1.8rem', marginBottom:'0.9rem' }}>🌍</div>
              <div style={{ fontSize:'1.05rem', fontWeight:700, marginBottom:'0.7rem' }}>{p.ai_title}</div>
              <div style={{ fontSize:'0.84rem', color:'rgba(255,255,255,0.45)', lineHeight:1.65, marginBottom:'1.1rem' }}>{p.ai_desc}</div>
              <ul className="check-list">
                {p.ai_items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="g-2t">
              {[{ num:'PT', label:'Português' },{ num:'EN', label:'English' },{ num:'ES', label:'Español' },{ num:'HI', label:'Hindi' }].map(({ num, label }) => (
                <div key={num} className="stat-box">
                  <div className="stat-num">{num}</div>
                  <div className="stat-label">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
