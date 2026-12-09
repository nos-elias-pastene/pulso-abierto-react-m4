import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="brand">
          <span className="brand-icon" aria-hidden="true">◈</span>
          <div>
            <h1>Pulso Abierto</h1>
            <p>Monitor de criptomonedas</p>
          </div>
        </Link>

        <nav aria-label="Navegación principal">
          <Link to="/">Inicio</Link>
        </nav>
      </div>
    </header>
  );
}