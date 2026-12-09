import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="container main-content">
      <section className="hero not-found">
        <p className="eyebrow">ERROR 404</p>

        <h2>Página no encontrada</h2>

        <p className="description">
          La página que estás buscando no existe
          o no se encuentra disponible.
        </p>

        <Link to="/" className="primary-button">
          Volver al inicio
        </Link>
      </section>
    </main>
  );
}