import { PlanCard } from '../components/features/PlanCard';

const webPlans = [
  {
    id: 'basic',
    name: 'Plan Básico',
    price: 45000,
    description: 'Pago único o financiado',
    features: [
      'Sitio web responsive (hasta 5 páginas)',
      'Formulario de contacto',
      'Galería de productos/servicios',
      'Integración con WhatsApp',
      '1 año de hosting + dominio .com.ar',
    ],
  },
  {
    id: 'ecommerce',
    name: 'Plan E-commerce',
    price: 120000,
    description: 'Pago único o en 3 cuotas',
    features: [
      'Tienda online completa',
      'Gestión de stock y productos',
      'Carrito de compras',
      'Mercado Pago / Transferencias',
      'Integración con Mercado Envíos',
      'Panel de administración',
    ],
  },
  {
    id: 'mayorista',
    name: 'Plan Mayorista',
    price: 210000,
    description: 'Pago único o consultar financiación',
    features: [
      'Todo lo del plan E-commerce',
      'Precios por niveles (minorista/mayorista)',
      'Sistema de pedidos por volumen',
      'Facturación automática',
      'Módulo de reportes avanzados',
    ],
  },
];

const appOptions = [
  {
    id: 'compra',
    name: 'Compra única',
    price: 350000,
    description:
      'Aplicación a medida, código fuente propio, sin cuotas mensuales obligatorias (solo hosting y soporte opcional).',
  },
  {
    id: 'alquiler',
    name: 'Alquiler mensual',
    price: 25000,
    description:
      'Ideal para empezar sin gran inversión inicial. Incluye mantenimiento, actualizaciones y soporte técnico.',
    isMonthly: true,
  },
];

export function PlansPage() {
  return (
    <section id="planes" className="planes">
      <div className="container">
        <h2 className="section-title">📊 Planes para tu negocio</h2>

        <h3 style={{ textAlign: 'center', marginBottom: '2rem' }}>
          🌐 Planes de página web para comerciantes
        </h3>
        <div className="planes-grid">
          {webPlans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        <div className="apps-pricing">
          <h3>📱 Aplicaciones web y móviles</h3>
          <p>Elegí la opción que mejor se adapte a tu negocio</p>
          <div className="app-options">
            {appOptions.map((option) => (
              <div key={option.id} className="app-option">
                <h4>{option.name}</h4>
                <div className="app-price">
                  Desde ${option.price.toLocaleString()}
                  {option.isMonthly && '/mes'}
                </div>
                <p>{option.description}</p>
                <button
                  className="btn-plan"
                  style={{ marginTop: '1rem' }}
                  onClick={() => alert(`Consultar por ${option.name}`)}
                >
                  Consultar
                </button>
              </div>
            ))}
          </div>
          <p className="aviso">
            *Los precios son referenciales para Argentina. Cada proyecto se
            cotiza según requerimientos específicos.
          </p>
        </div>
      </div>
    </section>
  );
}
