import './Hero.css';
import heroImg from '../assets/hero.jpg';

export default function Hero() {
  return (
    <section className="section hero">
      <div className="container hero-content">
        <div className="hero-text">
          <h2>Construa sua presença online com estilo</h2>
          <p>Landing pages modernas, rápidas e responsivas <br/>— criadas com React.js e CSS puro.</p>
          <a href="#cta" className="btn-primary">Começar agora</a>
        </div>
        <img src={heroImg} alt="Exemplo de landing" className="hero-image" />
      </div>
    </section>
  );
}
