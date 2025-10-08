import './CTA.css';

export default function CTA() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Obrigado! Entraremos em contato em breve.');
    e.target.reset();
  };

  return (
    <section id="cta" className="section cta">
      <div className="container cta-content">
        <h3>Fale conosco</h3>
        <p>Deixe seu e-mail e entraremos em contato com você.</p>
        <form onSubmit={handleSubmit} className="cta-form">
          <input type="email" name="email" placeholder="Seu e-mail" required />
          <button type="submit" className="btn-primary">Enviar</button>
        </form>
      </div>
    </section>
  );
}
