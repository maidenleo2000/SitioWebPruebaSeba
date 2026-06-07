export function AboutPage() {
  const stats = [
    { value: '5+', label: 'Años de Experiencia' },
    { value: '200+', label: 'Proyectos Completados' },
    { value: '50+', label: 'Clientes Satisfechos' },
    { value: '15', label: 'Profesionales' },
  ];

  return (
    <section id="quienes-somos" className="about">
      <div className="container">
        <h2 className="section-title">Quiénes Somos</h2>
        <div className="about-content">
          <div className="about-text">
            <h3>Nuestra Historia</h3>
            <p>
              Somos un equipo apasionado por la tecnología y la innovación.
              Desde 2018, ayudamos a empresas y emprendedores a transformar
              sus ideas en soluciones digitales efectivas.
            </p>

            <h3>Misión</h3>
            <p>
              Brindar soluciones tecnológicas de alta calidad que impulsen
              el crecimiento de nuestros clientes, combinando creatividad,
              innovación y las últimas tendencias del mercado digital.
            </p>

            <h3>Visión</h3>
            <p>
              Ser líderes en el desarrollo de soluciones digitales integrales,
              reconocidos por nuestra excelencia técnica y compromiso con
              el éxito de nuestros clientes.
            </p>

            <h3>Nuestro Equipo</h3>
            <p>
              Contamos con desarrolladores web, diseñadores UX/UI, especialistas
              en marketing digital y project managers certificados que trabajan
              en conjunto para ofrecer resultados excepcionales.
            </p>
          </div>

          <div className="about-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-item">
                <h4>{stat.value}</h4>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
