const marketingCards = [
  {
    id: 'trafico',
    icon: 'fa-chart-simple',
    title: '¿Tenés tu tienda online pero nadie la visita?',
    description:
      'Te ayudamos a atraer tráfico cualificado con campañas de Google Ads y Facebook Ads orientadas a resultados.',
    features: [
      'Segmentación por zona (CABA, GBA, interior)',
      'Anuncios para feriados y fechas especiales argentinas',
      'Remarketing para carritos abandonados',
    ],
  },
  {
    id: 'mercadolibre',
    icon: 'fa-store',
    title: 'Vendé en Mercado Libre / tu propia web',
    description:
      'Unificamos tu estrategia multicanal. Potenciamos tus publicaciones y mejoramos la conversión.',
    features: [
      'Optimización de fichas técnicas',
      'Gestión de reseñas y reputación',
      'Integración con stock centralizado',
    ],
  },
  {
    id: 'whatsapp',
    icon: 'fa-whatsapp',
    title: 'Marketing de WhatsApp y redes',
    description:
      'Aprovechá el canal que más usan los argentinos: WhatsApp Business + Catálogo.',
    features: [
      'Automatización de respuestas',
      'Campañas de difusión segmentadas',
      'Contenido para Instagram y TikTok',
    ],
  },
];

const monthlyPlans = [
  {
    id: 'emprendedor',
    name: 'Plan Emprendedor',
    description: 'Gestión de redes + anuncios básicos en Facebook/Instagram.',
    price: 45000,
  },
  {
    id: 'negocio',
    name: 'Plan Negocio Local',
    description: 'Google Ads + SEO local + 3 publicaciones semanales.',
    price: 85000,
  },
  {
    id: 'ecommerce',
    name: 'Plan Ecommerce Pro',
    description: 'Remarketing, campañas multicanal y consultoría mensual.',
    price: 150000,
  },
];

export function MarketingPage() {
  return (
    <section id="marketing-arg" className="marketing-arg">
      <div className="container">
        <h2 className="section-title">
          📢 Marketing Digital para tu negocio en Argentina
        </h2>

        <div className="marketing-grid">
          {marketingCards.map((card) => (
            <div key={card.id} className="marketing-card">
              <i className={`fas ${card.icon}`}></i>
              <h4>{card.title}</h4>
              <p>{card.description}</p>
              <ul>
                {card.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="paquetes">
          <h3>
            Planes mensuales de marketing (arrancando desde $45.000/mes)
          </h3>
          {monthlyPlans.map((plan) => (
            <div key={plan.id} className="plan-simple">
              <h4>{plan.name}</h4>
              <p>{plan.description}</p>
              <span className="precio">${plan.price.toLocaleString()}</span>
            </div>
          ))}
          <p className="aviso">
            *Precios orientativos, consultar por proyectos personalizados.
          </p>
        </div>
      </div>
    </section>
  );
}
