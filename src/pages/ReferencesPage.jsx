import { TestimonialCard } from '../components/features/TestimonialCard';

const testimonials = [
  {
    id: 'maria',
    name: 'María Rodríguez',
    role: 'CEO - TechStart',
    text: 'Excelente trabajo en el desarrollo de nuestra plataforma web. El equipo entendió perfectamente nuestras necesidades.',
    initials: 'MR',
    color: '#3B82F6',
  },
  {
    id: 'carlos',
    name: 'Carlos Mendoza',
    role: 'Director - DigitalPro',
    text: 'La campaña de marketing digital duplicó nuestras ventas online en 3 meses. Muy profesionales.',
    initials: 'CM',
    color: '#10B981',
  },
  {
    id: 'andrea',
    name: 'Andrea García',
    role: 'Gerente - Innovatech',
    text: 'La app móvil que desarrollaron fue un éxito. Los usuarios aman la interfaz.',
    initials: 'AG',
    color: '#F59E0B',
  },
];

export function ReferencesPage() {
  return (
    <section id="referencias" className="references">
      <div className="container">
        <h2 className="section-title">Referencias</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
