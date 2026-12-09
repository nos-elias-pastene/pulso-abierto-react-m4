import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCryptoPrices } from '../services/cryptoService';
import StatusMessage from '../components/StatusMessage';
import { useCryptoStore } from '../store/useCryptoStore';
import { formatCurrency } from '../utils/formatCurrency';
import type { Crypto, RequestStatus } from '../types/crypto';

const descriptions: Record<string, string> = {
  bitcoin:
    'Bitcoin es una moneda digital descentralizada que permite realizar transacciones sin intermediarios financieros.',
  ethereum:
    'Ethereum es una plataforma descentralizada que permite ejecutar contratos inteligentes y aplicaciones mediante blockchain.',
  solana:
    'Solana es una plataforma blockchain diseñada para procesar transacciones de manera rápida y con bajos costos.',
};

export default function CryptoDetailPage() {
  const { id } = useParams();
  const [crypto, setCrypto] = useState<Crypto | null>(null);
  const [status, setStatus] = useState<RequestStatus>('loading');
  const [retryCount, setRetryCount] = useState(0);

  const isFavorite = useCryptoStore(
    (state) => id ? state.favorites.includes(id) : false
  );

  const toggleFavorite = useCryptoStore(
    (state) => state.toggleFavorite
  );

  const validId =
    id === 'bitcoin' ||
    id === 'ethereum' ||
    id === 'solana';

  useEffect(() => {
    if (!validId) return;

    let active = true;

    getCryptoPrices()
      .then((data) => {
        if (!active) return;

        const result = data.find((item) => item.id === id);

        setCrypto(result ?? null);
        setStatus(result ? 'success' : 'empty');
      })
      .catch(() => {
        if (active) setStatus('error');
      });

    return () => {
      active = false;
    };
  }, [id, validId, retryCount]);

  function handleRetry() {
    setCrypto(null);
    setStatus('loading');
    setRetryCount((previous) => previous + 1);
  }

  return (
    <main className="container main-content">
      <Link to="/" className="back-link">
        ← Volver al inicio
      </Link>

      <section className="hero detail-section">
        <p className="eyebrow">DETALLE DE CRIPTOMONEDA</p>

        {!validId ? (
          <StatusMessage
            status="error"
            message="La criptomoneda solicitada no existe."
          />
        ) : (
          <>
            {status === 'loading' && (
              <StatusMessage
                status="loading"
                message="Consultando información..."
              />
            )}

            {status === 'error' && (
              <>
                <StatusMessage
                  status="error"
                  message="No fue posible obtener la información. Comprueba tu conexión e inténtalo nuevamente."
                />

                <button
                  type="button"
                  className="primary-button"
                  onClick={handleRetry}
                >
                  Reintentar consulta
                </button>
              </>
            )}

            {status === 'empty' && (
              <>
                <StatusMessage
                  status="empty"
                  message="No hay información disponible."
                />

                <button
                  type="button"
                  className="primary-button"
                  onClick={handleRetry}
                >
                  Reintentar consulta
                </button>
              </>
            )}

            {status === 'success' && crypto && (
              <>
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
                    onClick={() => toggleFavorite(crypto.id)}
                    aria-pressed={isFavorite}
                    aria-label={
                      isFavorite
                        ? `Quitar ${crypto.name} de favoritos`
                        : `Agregar ${crypto.name} a favoritos`
                    }
                  >
                    {isFavorite ? '★' : '☆'}
                  </button>
                </div>

                <h2>{crypto.name}</h2>
                <p className="symbol">{crypto.symbol}</p>

                <p className="price">
                  {formatCurrency(crypto.price)}
                </p>

                <p className="currency">USD</p>

                <p className="description">
                  {descriptions[crypto.id]}
                </p>

                <p className="favorite-count" aria-live="polite">
                  {isFavorite
                    ? 'Criptomoneda guardada en favoritos.'
                    : 'Criptomoneda no guardada en favoritos.'}
                </p>
              </>
            )}
          </>
        )}
      </section>
    </main>
  );
}