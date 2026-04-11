import { useLang } from '../contexts/LanguageContext';

export default function Crescer() {
  const { t } = useLang();
  const p = t.crescer;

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

      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1px', background:'rgba(255,255,255,0.05)', borderTop:'1px solid rgba(255,255,255,0.05)', position:'relative', zIndex:1 }}>
        {p.stats.map(({ num, label, desc }) => (
          <div key={num} style={{ background:'var(--black)', padding:'2rem', textAlign:'center' }}>
            <div className="stat-num">{num}</div>
            <div className="stat-label">{label}</div>
            <div style={{ fontSize:'0.82rem', color:'rgba(255,255,255,0.5)', marginTop:'0.4rem' }}>{desc}</div>
          </div>
        ))}
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">{p.s1_label}</div></div>
        <h2 className="section-heading reveal">{p.s1_heading} <span className="g">{p.s1_grad}</span></h2>
        <p className="section-sub reveal">{p.s1_sub}</p>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.5rem' }} className="reveal">
          {p.algo_cards.map(({ badge, title, desc, items }, i) => (
            <div key={title} className="card" style={i === 0 ? { borderColor:'rgba(254,218,119,0.2)' } : {}}>
              <div style={{ fontSize:'1.5rem', marginBottom:'1rem' }}>{i === 0 ? '⚙️' : '🎯'}</div>
              <div className={`badge ${i === 0 ? 'yellow' : 'pink'}`}>{badge}</div>
              <div className="card-title">{title}</div>
              <div className="card-desc" style={{ marginBottom:'1.2rem' }}>{desc}</div>
              <ul className="check-list">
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

        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1rem', marginBottom:'2.5rem' }} className="reveal">
          {p.boost.map(({ icon, title, desc }) => (
            <div key={title} className="card">
              <span className="card-icon">{icon}</span>
              <div className="card-title">{title}</div>
              <div className="card-desc">{desc}</div>
            </div>
          ))}
        </div>

        <h2 className="section-heading reveal" style={{ marginBottom:'0.5rem' }}>{p.s2b_heading} <span className="g">{p.s2b_grad}</span></h2>
        <p className="section-sub reveal">{p.s2b_sub}</p>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1rem' }} className="reveal">
          {p.harm.map(({ icon, title, desc }) => (
            <div key={title} className="card" style={{ borderColor:'rgba(255,100,100,0.15)' }}>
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

        <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:'1rem' }} className="reveal">
          {p.algos.map(({ icon, title, desc }, i) => (
            <div key={title} className="card" style={{ textAlign:'center', padding:'1.5rem 1rem', ...(i === 3 ? { borderColor:'rgba(197,53,132,0.25)' } : {}) }}>
              <div style={{ fontSize:'2rem', marginBottom:'0.8rem' }}>{icon}</div>
              <div style={{ fontSize:'0.85rem', fontWeight:700 }}>{title}</div>
              <div style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.4)', marginTop:'0.4rem', lineHeight:1.4 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
