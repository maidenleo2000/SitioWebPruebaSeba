import { Link } from 'react-router-dom';

const techLogos = [
  { name: 'React', icon: 'fa-brands fa-react', color: '#61DAFB' },
  { name: 'Node.js', icon: 'fa-brands fa-node-js', color: '#339933' },
  { name: 'MongoDB', icon: 'fa-solid fa-database', color: '#47A248' },
  { name: 'Firebase', icon: 'fa-solid fa-fire', color: '#FFCA28' },
  { name: 'Flutter', icon: 'fa-brands fa-flutter', color: '#02569B' },
  { name: 'WordPress', icon: 'fa-brands fa-wordpress', color: '#21759B' },
  { name: 'Google Cloud', icon: 'fa-brands fa-google', color: '#4285F4' },
  { name: 'Mercado Pago', icon: 'fa-brands fa-cc-mastercard', color: '#00B1EA' },
];

const clientLogos = [
  { name: 'TechStart', initials: 'TS', color: '#3B82F6' },
  { name: 'DigitalPro', initials: 'DP', color: '#10B981' },
  { name: 'InnovaTech', initials: 'IT', color: '#8B5CF6' },
  { name: 'MercadoPyme', initials: 'MP', color: '#F59E0B' },
  { name: 'CloudBase', initials: 'CB', color: '#EC4899' },
];

const workSteps = [
  {
    step: '01',
    title: 'Consultoría',
    description: 'Analizamos tu negocio, objetivos y audience para diseñar la estrategia digital perfecta.',
  },
  {
    step: '02',
    title: 'Diseño',
    description: 'Creamos prototipos visuales intuitivos que reflejan la identidad de tu marca.',
  },
  {
    step: '03',
    title: 'Desarrollo',
    description: 'Implementamos tu solución con tecnología moderna, escalable y optimizada.',
  },
  {
    step: '04',
    title: 'Lanzamiento',
    description: 'Te acompañamos en el inicio con soporte técnico y capacitación incluida.',
  },
];

const whyUsCards = [
  {
    icon: 'fa-bolt',
    title: 'Agilidad',
    description: 'Entregamos proyectos en tiempo récord sin sacrificar calidad.',
  },
  {
    icon: 'fa-comments',
    title: 'Transparencia',
    description: 'Comunicación constante con reportes semanales de avance.',
  },
  {
    icon: 'fa-chart-line',
    title: 'Escalabilidad',
    description: 'Tu solución crece con tu negocio, sin necesidad de rehacer todo.',
  },
  {
    icon: 'fa-headset',
    title: 'Soporte',
    description: 'Acompañamiento post-lanzamiento para que nunca te sientas solo.',
  },
];

const stats = [
  { value: '200+', line1: 'Proyectos', line2: 'completados' },
  { value: '50+', line1: 'Clientes', line2: 'satisfechos' },
  { value: '5+', line1: 'Años de', line2: 'experiencia' },
  { value: '15', line1: 'Equipo de', line2: 'profesionales' },
];

export function HomePage() {
  return (
    <>
      {/* Hero mejorado */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">🎯 Desde 2018 transformando negocios</span>
          <h1>Transformamos tus Ideas en Soluciones Digitales</h1>
          <p>
            Desarrollo web, aplicaciones móviles y marketing digital
            para impulsar tu negocio en Argentina
          </p>
          <div className="hero-ctas">
            <Link to="/planes" className="cta-button">
              Ver Planes y Precios
            </Link>
            <Link to="/contacto" className="cta-button cta-button-secondary">
              Contactar ahora
            </Link>
          </div>
          <div className="hero-services">
            <span><i className="fas fa-globe"></i> Web</span>
            <span><i className="fas fa-mobile-alt"></i> Apps</span>
            <span><i className="fas fa-chart-line"></i> Marketing</span>
            <span><i className="fas fa-shopping-cart"></i> E-commerce</span>
          </div>
        </div>
      </section>

      {/* Cómo trabajamos */}
      <section className="how-we-work">
        <div className="container">
          <h2 className="section-title">¿Cómo trabajamos?</h2>
          <p className="section-subtitle">
            Un proceso transparente de principio a fin
</p>
          <div className="steps-grid">
            {workSteps.map((item) => (
              <div key={item.step} className="step-card">
                <div className="step-number">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Por qué elegirnos */}
      <section className="why-us">
        <div className="container">
          <h2 className="section-title">¿Por qué elegirnos?</h2>
          <p className="section-subtitle">
            Lo que nos diferencia de otras agencias
          </p>
          <div className="why-us-grid">
            {whyUsCards.map((card) => (
              <div key={card.title} className="why-us-card">
                <i className={`fas ${card.icon}`}></i>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tecnologías */}
      <section className="tech-stack">
        <div className="container">
          <h2 className="section-title">Tecnologías que usamos</h2>
          <p className="section-subtitle">
            Herramientas modernas para soluciones robustas
          </p>
          <div className="tech-grid">
            {techLogos.map((tech) => (
              <div key={tech.name} className="tech-item" title={tech.name}>
                <i className={`fas ${tech.icon}`} style={{ color: tech.color }}></i>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="social-proof">
        <div className="container">
          <h2 className="section-title">Ellos ya confiaron en nosotros</h2>
          <div className="stats-grid">
            {stats.map((stat) => (
              <div key={stat.line1} className="stat-item">
                <h4>{stat.value}</h4>
                <p>{stat.line1}</p>
                <p>{stat.line2}</p>
              </div>
            ))}
          </div>
          <div className="clients-logos">
            {clientLogos.map((client) => (
              <div
                key={client.name}
                className="client-logo"
                title={client.name}
              >
                <img
                  src={`data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Crect width='80' height='80' fill='%23${client.color.slice(1)}'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-size='24' font-family='Arial' font-weight='bold'%3E${client.initials}%3C/text%3E%3C/svg%3E`}
                  alt={client.name}
                />
                <span>{client.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="cta-banner">
        <div className="container">
          <div className="cta-banner-content">
            <h2>¿Listo para impulsar tu negocio?</h2>
            <p>
              Agenda una consultoría gratuita y descubrí cómo podemos ayudarte
              a crecer en el mundo digital.
</p>
            <Link to="/contacto" className="cta-button cta-button-large">
              Solicitar consultoría gratis
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
