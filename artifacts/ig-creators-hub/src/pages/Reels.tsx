import { useLang } from '../contexts/LanguageContext';

export default function Reels() {
  const { t } = useLang();
  const p = t.reels;
  const mindsetBadge = ['yellow','pink','purple','white','yellow','pink'];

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

      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1px', background:'rgba(255,255,255,0.05)', borderTop:'1px solid rgba(255,255,255,0.05)', position:'relative', zIndex:1 }}>
        {p.stats.map(({ num, label }) => (
          <div key={num} style={{ background:'var(--black)', padding:'2rem', textAlign:'center' }}>
            <div className="stat-num">{num}</div>
            <div className="stat-label">{label}</div>
          </div>
        ))}
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">{p.s1_label}</div></div>
        <h2 className="section-heading reveal">{p.s1_heading} <span className="g">{p.s1_grad}</span></h2>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1.2rem' }} className="reveal">
          {p.mindset.map(({ icon, badge, title, desc }, i) => (
            <div key={title} className="card">
              <span className="card-icon">{icon}</span>
              <div className={`badge ${mindsetBadge[i]}`}>{badge}</div>
              <div className="card-title">{title}</div>
              <div className="card-desc">{desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">{p.s2_label}</div></div>
        <h2 className="section-heading reveal">{p.s2_heading} <span className="g">{p.s2_grad}</span></h2>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.5rem' }} className="reveal">
          {p.features.map(({ icon, badge, title, desc, items }, i) => (
            <div key={title} className="card">
              <span className="card-icon">{icon}</span>
              <div className={`badge ${['yellow','pink','purple','white','yellow','pink'][i]}`}>{badge}</div>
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

        <div style={{ display:'flex', flexDirection:'column', gap:'1px', background:'rgba(255,255,255,0.05)' }} className="reveal">
          {p.steps.map(({ num, title, desc }) => (
            <div key={num} style={{ background:'var(--gray)', padding:'1.8rem 2rem', display:'grid', gridTemplateColumns:'auto 1fr', gap:'2rem', alignItems:'center', border:'1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'3rem', background:'var(--grad)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', lineHeight:1, width:'50px', textAlign:'center' }}>{num}</div>
              <div>
                <div style={{ fontSize:'1rem', fontWeight:700, marginBottom:'0.4rem' }}>{title}</div>
                <div style={{ fontSize:'0.82rem', color:'rgba(255,255,255,0.45)', lineHeight:1.6 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
