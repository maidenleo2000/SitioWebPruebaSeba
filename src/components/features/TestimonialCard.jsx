export function TestimonialCard({ testimonial }) {
  return (
    <div className="testimonial-card">
      <div className="testimonial-header">
        <img
          src={`data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Crect width='80' height='80' fill='%23${testimonial.color.slice(1)}'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-size='30' font-family='Arial'%3E${testimonial.initials}%3C/text%3E%3C/svg%3E`}
          alt={testimonial.name}
        />
        <div>
          <h4>{testimonial.name}</h4>
          <p>{testimonial.role}</p>
        </div>
      </div>
      <p className="testimonial-text">"{testimonial.text}"</p>
      <div className="stars">★★★★★</div>
    </div>
  );
}
