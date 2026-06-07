export function PlanCard({ plan }) {
  return (
    <div className="plan-card">
      <h3>{plan.name}</h3>
      <div className="precio">
        ${plan.price.toLocaleString()} <small>+ IVA</small>
      </div>
      <p>{plan.description}</p>
      <ul>
        {plan.features.map((feature, idx) => (
          <li key={idx}>{feature}</li>
        ))}
      </ul>
      <button
        className="btn-plan"
        onClick={() => alert('Solicitá este plan por WhatsApp')}
      >
        Lo quiero
      </button>
    </div>
  );
}
