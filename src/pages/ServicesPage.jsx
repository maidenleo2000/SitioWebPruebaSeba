import { ServiceCard } from '../components/features/ServiceCard';

const webServices = [
  {
    id: 'corporativo',
    icon: 'fa-laptop-code',
    title: 'Sitios Web Corporativos',
    description: 'Diseño profesional, responsive y optimizado para SEO.',
    features: [
      'Diseño responsive',
      'Optimización SEO',
      'Panel de administración',
      'Integración con redes sociales',
    ],
  },
  {
    id: 'ecommerce',
    icon: 'fa-shopping-cart',
    title: 'E-commerce con Stock y Mercado Envíos',
    description:
      'Tienda online completa con gestión de inventario, carrito de compras y envíos integrados.',
    features: [
      'Carrito de compras',
      'Mercado Pago / Transferencias',
      'Control de stock',
      'Mercado Envíos listo',
    ],
  },
  {
    id: 'custom',
    icon: 'fa-cogs',
    title: 'Aplicaciones Web a medida',
    description:
      'Sistemas personalizados para mayoristas, minoristas y emprendedores.',
    features: [
      'Gestión de pedidos',
      'API REST',
      'Panel de control',
      'Escalabilidad',
    ],
  },
];

const mobileServices = [
  {
    id: 'android',
    icon: 'fa-android',
    title: 'Apps Android',
    description:
      'Aplicaciones nativas con Kotlin/Java. Publicación en Google Play.',
    features: ['Material Design', 'Notificaciones push', 'Rendimiento optimizado'],
  },
  {
    id: 'hibrida',
    icon: 'fa-globe',
    title: 'Apps Híbridas',
    description:
      'React Native / Flutter – una app para Android y iOS con un solo código.',
    features: ['Menor costo', 'Actualizaciones OTA', 'Código único'],
  },
];

const marketingServices = [
  {
    id: 'seo',
    icon: 'fa-search',
    title: 'SEO',
    description: 'Posicioná tu sitio en Google y atraé clientes.',
    features: ['Keywords', 'SEO On/Off Page', 'Informes mensuales'],
  },
  {
    id: 'ads',
    icon: 'fa-ad',
    title: 'Google Ads',
    description: 'Campañas de búsqueda, display y remarketing.',
    features: [
      'Control de presupuesto',
      'Segmentación local',
      'Optimización continua',
    ],
  },
  {
    id: 'social',
    icon: 'fa-hashtag',
    title: 'Redes Sociales',
    description: 'Community manager + pauta en Meta Ads.',
    features: [
      'Contenido semanal',
      'Facebook/Instagram Ads',
      'Analítica',
    ],
  },
];

export function ServicesPage() {
  return (
    <section id="servicios" className="services">
      <div className="container">
        <h2 className="section-title">Nuestros Servicios</h2>

        <div className="service-category">
          <h3>
            <i className="fas fa-code"></i> Desarrollo Web
          </h3>
          <div className="service-grid">
            {webServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>

        <div className="service-category">
          <h3>
            <i className="fas fa-mobile-alt"></i> Desarrollo de Aplicaciones
          </h3>
          <div className="service-grid">
            {mobileServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>

        <div className="service-category">
          <h3>
            <i className="fas fa-chart-line"></i> Marketing Digital
          </h3>
          <div className="service-grid">
            {marketingServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
