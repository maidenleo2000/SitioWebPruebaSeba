import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="hero" style={{ minHeight: 'calc(100vh - 70px)' }}>
      <div className="hero-content">
        <h1>404</h1>
        <p>Página no encontrada</p>
        <Link to="/" className="cta-button">
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}
