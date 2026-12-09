import { useState } from 'react';
import CryptoCard from '../components/CryptoCard';
import FilterForm from '../components/FilterForm';
import StatusMessage from '../components/StatusMessage';
import { getCryptoPrices } from '../services/cryptoService';
import { useCryptoStore } from '../store/useCryptoStore';
import type { Crypto, RequestStatus } from '../types/crypto';
import type { FilterValues } from '../schemas/filterSchema';

export default function HomePage() {
  const [cryptos, setCryptos] = useState<Crypto[]>([]);
  const [status, setStatus] = useState<RequestStatus>('idle');
  const [lastUpdate, setLastUpdate] = useState('');

  const favorites = useCryptoStore((state) => state.favorites);
  const toggleFavorite = useCryptoStore((state) => state.toggleFavorite);

  const [filters, setFilters] = useState<FilterValues>({
    search: '',
    category: 'all',
  });

  async function loadPrices() {
    setStatus('loading');
    setCryptos([]);

    try {
      const data = await getCryptoPrices();

      setCryptos(data);
      setStatus(data.length > 0 ? 'success' : 'empty');
      setLastUpdate(new Date().toLocaleString('es-CL'));
    } catch {
      setStatus('error');
    }
  }

  const filteredCryptos = cryptos.filter((crypto) => {
    const search = filters.search.toLowerCase();

    const matchesSearch =
      crypto.name.toLowerCase().includes(search) ||
      crypto.symbol.toLowerCase().includes(search);

    const matchesCategory =
      filters.category === 'all' ||
      filters.category === crypto.id ||
      (filters.category === 'favorites' &&
        favorites.includes(crypto.id));

    return matchesSearch && matchesCategory;
  });

  const messages: Record<RequestStatus, string> = {
    idle: 'Presiona el botón para consultar los precios.',
    loading: 'Consultando precios en CoinGecko...',
    success: `Consulta realizada correctamente. ${filteredCryptos.length} ${
      filteredCryptos.length === 1
        ? 'criptomoneda disponible'
        : 'criptomonedas disponibles'
    }.`,
    error: 'No fue posible obtener los precios. Comprueba tu conexión e inténtalo nuevamente.',
    empty: 'No se encontraron precios disponibles.',
  };

  const buttonText =
    status === 'loading'
      ? 'Consultando...'
      : status === 'error' || status === 'empty'
        ? 'Reintentar consulta'
        : status === 'success'
          ? 'Actualizar precios'
          : 'Consultar precios';

  return (
    <main className="container main-content">
      <section className="hero">
        <p className="eyebrow">MERCADO CRIPTO</p>

        <h2>Indicadores de criptomonedas</h2>

        <p className="description">
          Consulta el precio actual de Bitcoin, Ethereum
          y Solana expresado en dólares estadounidenses (USD).
        </p>

        <button
          className="primary-button"
          onClick={loadPrices}
          disabled={status === 'loading'}
        >
          {buttonText}
        </button>
      </section>

      <section className="filter-section">
        <h2>Buscar y filtrar</h2>

        <FilterForm onFilter={setFilters} />

        <p className="favorite-count">
          Favoritos seleccionados: {favorites.length}
        </p>
      </section>

      <section className="market-section">
        <h2>Precios del mercado</h2>

        <StatusMessage
          status={status}
          message={messages[status]}
        />

        {status === 'success' && (
          <>
            {filteredCryptos.length === 0 ? (
              <StatusMessage
                status="empty"
                message="No se encontraron criptomonedas con los filtros seleccionados."
              />
            ) : (
              <div className="crypto-grid">
                {filteredCryptos.map((crypto) => (
                  <CryptoCard
                    key={crypto.id}
                    crypto={crypto}
                    isFavorite={favorites.includes(crypto.id)}
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            )}

            <p className="last-update">
              Última consulta: {lastUpdate}
            </p>
          </>
        )}
      </section>
    </main>
  );
}