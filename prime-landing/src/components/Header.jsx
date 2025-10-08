import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="container header-content">
        <h1 className="logo">PrimeLanding</h1>
        <nav className="nav">
          <a href="#features">Recursos</a>
          <a href="#contact">Contato</a>
          <a href="#cta" className="btn-primary">Começar</a>
        </nav>
      </div>
    </header>
  );
}
