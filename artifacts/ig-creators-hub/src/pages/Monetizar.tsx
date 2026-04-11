import { useLang } from '../contexts/LanguageContext';

export default function Monetizar() {
  const { t } = useLang();
  const p = t.monetizar;
  const audBadge = ['yellow','pink','purple'];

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

        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1.2rem' }} className="reveal">
          {p.audience.map(({ icon, badge, title, desc, items }, i) => (
            <div key={title} className="card" style={i === 0 ? { borderColor:'rgba(254,218,119,0.25)', background:'linear-gradient(135deg,rgba(254,218,119,0.06),transparent)' } : {}}>
              <span className="card-icon">{icon}</span>
              <div className={`badge ${audBadge[i]}`}>{badge}</div>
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

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.5rem' }} className="reveal">
          {p.brands.map(({ icon, badge, title, desc, items }, i) => (
            <div key={title} className="card" style={i === 1 ? { borderColor:'rgba(131,58,180,0.25)', background:'linear-gradient(135deg,rgba(131,58,180,0.06),transparent)' } : {}}>
              <span className="card-icon">{icon}</span>
              <div className={`badge ${i === 0 ? 'pink' : 'purple'}`}>{badge}</div>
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
        <div className="section-label reveal"><div className="line"></div><div className="text">{p.s3_label}</div></div>
        <h2 className="section-heading reveal">{p.s3_heading} <span className="g">{p.s3_grad}</span></h2>

        <div className="info-box reveal" style={{ marginBottom:'2rem' }}>
          <span style={{ fontSize:'2.5rem', display:'block', marginBottom:'1rem' }}>🎁</span>
          <div style={{ fontSize:'1.1rem', fontWeight:700, marginBottom:'0.6rem' }}>{p.bonus_title}</div>
          <div style={{ fontSize:'0.88rem', color:'rgba(255,255,255,0.45)', lineHeight:1.65, marginBottom:'1.2rem' }}>{p.bonus_desc}</div>
          <ul className="check-list">
            {p.bonus_items.map(item => <li key={item}>{item}</li>)}
          </ul>
        </div>

        <div className="section-label reveal"><div className="line"></div><div className="text">{p.s4_label}</div></div>
        <h2 className="section-heading reveal">{p.s4_heading} <span className="g">{p.s4_grad}</span></h2>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1rem' }} className="reveal">
          {p.tips.map(({ icon, title, desc }) => (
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
