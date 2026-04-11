import { Link } from 'wouter';

export default function NotFound() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '8rem', background: 'var(--grad)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1 }}>404</div>
        <div style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Página não encontrada</div>
        <div style={{ color: 'rgba(255,255,255,0.45)', marginBottom: '2rem' }}>Esta secção não existe.</div>
        <Link to="/" className="btn-grad">Voltar ao início →</Link>
      </div>
    </div>
  );
}
