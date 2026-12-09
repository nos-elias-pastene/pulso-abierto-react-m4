import { Link } from 'react-router-dom';
import type { Crypto } from '../types/crypto';
import { formatCurrency } from '../utils/formatCurrency';

interface Props {
  crypto: Crypto;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export default function CryptoCard({
  crypto,
  isFavorite,
  onToggleFavorite,
}: Props) {
  return (
    <article className="crypto-card">
      <div className="card-top">
        <span
          className={`crypto-icon ${crypto.id}`}
          aria-hidden="true"
        >
          {crypto.icon}
        </span>

        <button
          type="button"
          className={`favorite-button ${isFavorite ? 'active' : ''}`}
          onClick={() => onToggleFavorite(crypto.id)}
          aria-pressed={isFavorite}
          aria-label={`${isFavorite ? 'Quitar' : 'Agregar'} ${crypto.name} de favoritos`}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </div>

      <h3>{crypto.name}</h3>
      <p className="symbol">{crypto.symbol}</p>

      <p className="price">
        {formatCurrency(crypto.price)}
      </p>

      <p className="currency">USD</p>

      <Link
        className="detail-link"
        to={`/crypto/${crypto.id}`}
      >
        Ver detalle →
      </Link>
    </article>
  );
}