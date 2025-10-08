import './Features.css';

export default function Features() {
  const features = [
    { title: 'Design Responsivo', desc: 'Adaptado a todos os dispositivos.' },
    { title: 'Código Simples', desc: 'Fácil de entender e personalizar.' },
    { title: 'Performance', desc: 'Carregamento rápido e leve.' },
  ];

  return (
    <section id="features" className="features">
      <div className="container">
        <h3 className="section-title">Recursos</h3>
        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card">
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
