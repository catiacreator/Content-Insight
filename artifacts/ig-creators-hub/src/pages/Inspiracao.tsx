import { useLang } from '../contexts/LanguageContext';

export default function Inspiracao() {
  const { t } = useLang();
  const p = t.inspiracao;

  return (
    <>
      <div className="page-hero">
        <div className="page-eyebrow">{p.eyebrow}</div>
        <h1>
          <span className="g">{p.h1[0]}</span><br />
          <span className="o">{p.h1[1]}</span><br />
          <span className="g">{p.h1[2]}</span>
        </h1>
        <p>{p.sub}</p>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">{p.s1_label}</div></div>
        <h2 className="section-heading reveal">{p.s1_heading} <span className="g">{p.s1_grad}</span></h2>
        <p className="section-sub reveal">{p.s1_sub}</p>

        <div className="g-2 reveal">
          <div className="card span-2">
            <div className="g-inner">
              <div>
                <span className="badge pink">{p.collabs_badge}</span>
                <div className="card-title" style={{ fontSize:'1.2rem', marginBottom:'0.7rem' }}>{p.collabs_title}</div>
                <div className="card-desc" style={{ marginBottom:'1.3rem' }}>{p.collabs_desc}</div>
                <ul className="check-list">
                  {p.collabs_items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div style={{ background:'linear-gradient(135deg,rgba(197,53,132,0.12),rgba(131,58,180,0.12))', border:'1px solid rgba(197,53,132,0.2)', borderRadius:'12px', padding:'1.8rem', textAlign:'center' }}>
                <div style={{ fontSize:'3.5rem', marginBottom:'0.8rem' }}>🤝</div>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'2.8rem', background:'var(--grad)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>{p.collabs_stat}</div>
                <div style={{ fontSize:'0.76rem', color:'rgba(255,255,255,0.4)', marginTop:'0.4rem' }}>{p.collabs_stat_sub}</div>
              </div>
            </div>
          </div>

          {p.tools.map(({ icon, badge, title, desc, items }) => (
            <div key={title} className="card">
              <span className="card-icon">{icon}</span>
              <div className="badge yellow">{badge}</div>
              <div className="card-title">{title}</div>
              <div className="card-desc">{desc}</div>
              <ul className="check-list" style={{ marginTop:'1rem' }}>
                {items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">{p.s2_label}</div></div>
        <h2 className="section-heading reveal">{p.s2_heading} <span className="g">{p.s2_grad}</span></h2>
        <p className="section-sub reveal">{p.s2_sub}</p>

        <div className="g-4 reveal">
          {p.discover.map(({ icon, title, desc }) => (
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
        <div className="section-label reveal"><div className="line"></div><div className="text">{p.s3_label}</div></div>
        <h2 className="section-heading reveal">{p.s3_heading} <span className="g">{p.s3_grad}</span></h2>
        <p className="section-sub reveal">{p.s3_sub}</p>

        <div className="info-box reveal" style={{ marginBottom:'1.5rem' }}>
          <div style={{ fontSize:'0.68rem', fontWeight:800, letterSpacing:'0.15em', textTransform:'uppercase', color:'rgba(255,255,255,0.35)', marginBottom:'0.8rem' }}>{p.ai_label}</div>
          <div className="g-3">
            {p.ai_prompts.map(text => (
              <div key={text} style={{ background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:'10px', padding:'1.1rem' }}>
                <div style={{ fontSize:'1.3rem', marginBottom:'0.4rem' }}>💬</div>
                <div style={{ fontSize:'0.79rem', fontStyle:'italic', color:'rgba(255,255,255,0.5)', lineHeight:1.5 }}>{text}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="info-box reveal">
          <div style={{ fontSize:'1.8rem', marginBottom:'0.7rem' }}>🎵</div>
          <div style={{ fontSize:'0.97rem', fontWeight:700, marginBottom:'0.4rem' }}>{p.audio_title}</div>
          <div style={{ fontSize:'0.84rem', color:'rgba(255,255,255,0.45)', lineHeight:1.65 }}>{p.audio_desc}</div>
        </div>
      </div>
    </>
  );
}
