import { useContactForm } from '../features/contact/hooks/useContactForm';

export function ContactPage() {
  const { formData, handleChange, handleSubmit, isSubmitting } = useContactForm();

  return (
    <section id="contacto" className="contact">
      <div className="container">
        <h2 className="section-title">Contacto</h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Contáctanos</h3>
            <p>
              Estamos listos para ayudarte con tu proyecto. Te responderemos en
              menos de 24 horas.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <i className="fas fa-map-marker-alt"></i>
                <p>Av. Tecnológica 123, Buenos Aires, Argentina</p>
              </div>
              <div className="contact-item">
                <i className="fas fa-phone"></i>
                <p>+54 11 2345-6789</p>
              </div>
              <div className="contact-item">
                <i className="fas fa-envelope"></i>
                <p>info@techsoluciones.com</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                id="nombre"
                name="nombre"
                placeholder="Nombre completo"
                value={formData.nombre}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Correo electrónico"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="tel"
                id="telefono"
                name="telefono"
                placeholder="Teléfono"
                value={formData.telefono}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <select
                id="servicio"
                name="servicio"
                value={formData.servicio}
                onChange={handleChange}
              >
                <option value="">Selecciona un servicio</option>
                <option value="web">Desarrollo Web</option>
                <option value="app">Aplicaciones</option>
                <option value="marketing">Marketing Digital</option>
              </select>
            </div>
            <div className="form-group">
              <textarea
                id="mensaje"
                name="mensaje"
                placeholder="Contanos tu proyecto..."
                rows="5"
                value={formData.mensaje}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
