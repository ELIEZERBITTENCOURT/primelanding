import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} PrimeLanding — Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
