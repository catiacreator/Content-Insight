import { useLang } from '../contexts/LanguageContext';

export default function Conteudo() {
  const { t } = useLang();
  const p = t.conteudo;
  const badgeColors = ['yellow', 'pink', 'purple'];

  return (
    <>
      <div className="page-hero">
        <div className="page-eyebrow">{p.eyebrow}</div>
        <h1>
          <span className="g">{p.h1[0]}</span><br />
          <span className="o">{p.h1[1]}</span>
        </h1>
        <p>{p.sub}</p>
      </div>

      <div className="grad-divider"></div>

      <div className="section">
        <div className="section-label reveal"><div className="line"></div><div className="text">{p.s1_label}</div></div>
        <h2 className="section-heading reveal">{p.s1_heading} <span className="g">{p.s1_grad}</span></h2>
        <p className="section-sub reveal">{p.s1_sub}</p>

        <div className="g-3 reveal">
          {p.tools.map(({ badge, title, desc, items }, i) => (
            <div key={title} className="card" style={
              i === 0 ? { borderColor:'rgba(254,218,119,0.2)', background:'linear-gradient(135deg,rgba(254,218,119,0.05),transparent)' }
              : i === 2 ? { borderColor:'rgba(131,58,180,0.2)', background:'linear-gradient(135deg,rgba(131,58,180,0.05),transparent)' }
              : {}
            }>
              <span className="card-icon">{i === 0 ? '🧪' : i === 1 ? '📝' : '🎶'}</span>
              <div className={`badge ${badgeColors[i]}`}>{badge}</div>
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
          {p.rules.map(({ icon, title, desc }) => (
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

        <div className="g-2 reveal">
          <div className="card">
            <div style={{ display:'flex', gap:'0.9rem', alignItems:'flex-start', marginBottom:'0.9rem' }}>
              <span style={{ fontSize:'1.8rem' }}>📱</span>
              <div>
                <div className="badge yellow">{p.format_badge}</div>
                <div className="card-title">{p.format_title}</div>
              </div>
            </div>
            <div className="card-desc" style={{ marginBottom:'0.9rem' }}>{p.format_desc}</div>
            <ul className="check-list">
              {p.format_items.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="card">
            <div style={{ display:'flex', gap:'0.9rem', alignItems:'flex-start', marginBottom:'0.9rem' }}>
              <span style={{ fontSize:'1.8rem' }}>💬</span>
              <div>
                <div className="badge pink">{p.conn_badge}</div>
                <div className="card-title">{p.conn_title}</div>
              </div>
            </div>
            <div className="card-desc" style={{ marginBottom:'0.9rem' }}>{p.conn_desc}</div>
            <ul className="check-list">
              {p.conn_items.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="info-box span-2">
            <div style={{ fontSize:'0.66rem', fontWeight:800, letterSpacing:'0.15em', textTransform:'uppercase', color:'rgba(255,255,255,0.35)', marginBottom:'0.7rem' }}>{p.access_label}</div>
            <div style={{ fontSize:'0.97rem', fontWeight:700, marginBottom:'0.4rem' }}>{p.access_title}</div>
            <div style={{ fontSize:'0.84rem', color:'rgba(255,255,255,0.45)', lineHeight:1.65 }}>{p.access_desc}</div>
          </div>
        </div>
      </div>
    </>
  );
}
