export function ServiceCard({ service }) {
  return (
    <div className="service-card">
      <i className={`fas ${service.icon}`}></i>
      <h4>{service.title}</h4>
      <p>{service.description}</p>
      <ul>
        {service.features.map((feature, idx) => (
          <li key={idx}>{feature}</li>
        ))}
      </ul>
    </div>
  );
}
