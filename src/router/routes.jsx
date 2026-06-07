import { HomePage } from '../pages/HomePage';
import { AboutPage } from '../pages/AboutPage';
import { PlansPage } from '../pages/PlansPage';
import { ServicesPage } from '../pages/ServicesPage';
import { CartDemoPage } from '../pages/CartDemoPage';
import { MarketingPage } from '../pages/MarketingPage';
import { ReferencesPage } from '../pages/ReferencesPage';
import { ContactPage } from '../pages/ContactPage';
import { LoginPage } from '../pages/LoginPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export const publicRoutes = [
  { path: '/', element: <HomePage />, name: 'Inicio' },
  { path: '/quienes-somos', element: <AboutPage />, name: 'Quiénes Somos' },
  { path: '/planes', element: <PlansPage />, name: 'Planes' },
  { path: '/servicios', element: <ServicesPage />, name: 'Servicios' },
  { path: '/demo-carrito', element: <CartDemoPage />, name: 'Demo Carrito' },
  { path: '/marketing', element: <MarketingPage />, name: 'Marketing' },
  { path: '/referencias', element: <ReferencesPage />, name: 'Referencias' },
  { path: '/contacto', element: <ContactPage />, name: 'Contacto' },
];

export const protectedRoutes = [
  { path: '/admin', element: <LoginPage />, name: 'Admin' },
];

export const allRoutes = [...publicRoutes, ...protectedRoutes];
