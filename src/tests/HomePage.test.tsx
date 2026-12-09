import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import { getCryptoPrices } from '../services/cryptoService';
import { useCryptoStore } from '../store/useCryptoStore';
import type { Crypto } from '../types/crypto';

vi.mock('../services/cryptoService', () => ({
  getCryptoPrices: vi.fn(),
}));

const mockedGetCryptoPrices = vi.mocked(getCryptoPrices);

const mockCryptos: Crypto[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    icon: '₿',
    price: 45000,
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    icon: '♦',
    price: 1500,
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    icon: '≋',
    price: 60,
  },
];

function renderHomePage() {
  return render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>
  );
}

describe('Página principal HomePage', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    useCryptoStore.getState().clearFavorites();
    localStorage.clear();
  });

  it('muestra el estado inicial de la aplicación', () => {
    renderHomePage();

    expect(
      screen.getByText(
        'Presiona el botón para consultar los precios.'
      )
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', {
        name: 'Consultar precios',
      })
    ).toBeEnabled();
  });

  it('muestra el estado de carga y bloquea consultas repetidas', async () => {
    const user = userEvent.setup();

    mockedGetCryptoPrices.mockImplementation(
      () => new Promise<Crypto[]>(() => {})
    );

    renderHomePage();

    await user.click(
      screen.getByRole('button', {
        name: 'Consultar precios',
      })
    );

    expect(
      screen.getByText('Consultando precios en CoinGecko...')
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', {
        name: 'Consultando...',
      })
    ).toBeDisabled();

    expect(mockedGetCryptoPrices).toHaveBeenCalledTimes(1);
  });

  it('muestra las criptomonedas después de una consulta exitosa', async () => {
    const user = userEvent.setup();

    mockedGetCryptoPrices.mockResolvedValue(mockCryptos);

    renderHomePage();

    await user.click(
      screen.getByRole('button', {
        name: 'Consultar precios',
      })
    );

    expect(
      await screen.findByText(
        'Consulta realizada correctamente. 3 criptomonedas disponibles.'
      )
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { name: 'Bitcoin' })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { name: 'Ethereum' })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { name: 'Solana' })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', {
        name: 'Actualizar precios',
      })
    ).toBeEnabled();
  });

  it('muestra un mensaje cuando la consulta no devuelve datos', async () => {
    const user = userEvent.setup();

    mockedGetCryptoPrices.mockResolvedValue([]);

    renderHomePage();

    await user.click(
      screen.getByRole('button', {
        name: 'Consultar precios',
      })
    );

    expect(
      await screen.findByText(
        'No se encontraron precios disponibles.'
      )
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', {
        name: 'Reintentar consulta',
      })
    ).toBeEnabled();
  });

  it('muestra un mensaje de error y permite reintentar', async () => {
    const user = userEvent.setup();

    mockedGetCryptoPrices.mockRejectedValue(
      new Error('Error de conexión')
    );

    renderHomePage();

    await user.click(
      screen.getByRole('button', {
        name: 'Consultar precios',
      })
    );

    expect(
      await screen.findByText(
        'No fue posible obtener los precios. Comprueba tu conexión e inténtalo nuevamente.'
      )
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', {
        name: 'Reintentar consulta',
      })
    ).toBeEnabled();
  });

  it('recupera la consulta después de un error', async () => {
    const user = userEvent.setup();

    mockedGetCryptoPrices
      .mockRejectedValueOnce(new Error('Error de conexión'))
      .mockResolvedValueOnce(mockCryptos);

    renderHomePage();

    await user.click(
      screen.getByRole('button', {
        name: 'Consultar precios',
      })
    );

    const retryButton = await screen.findByRole('button', {
      name: 'Reintentar consulta',
    });

    await user.click(retryButton);

    expect(
      await screen.findByText(
        'Consulta realizada correctamente. 3 criptomonedas disponibles.'
      )
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { name: 'Bitcoin' })
    ).toBeInTheDocument();

    expect(
      screen.queryByText(/No fue posible obtener los precios/)
    ).not.toBeInTheDocument();

    expect(mockedGetCryptoPrices).toHaveBeenCalledTimes(2);
  });

  it('permite marcar y desmarcar favoritos desde la interfaz', async () => {
    const user = userEvent.setup();

    mockedGetCryptoPrices.mockResolvedValue(mockCryptos);

    renderHomePage();

    await user.click(
      screen.getByRole('button', {
        name: 'Consultar precios',
      })
    );

    const favoriteButton = await screen.findByRole('button', {
      name: 'Agregar Bitcoin de favoritos',
    });

    await user.click(favoriteButton);

    expect(
      screen.getByText('Favoritos seleccionados: 1')
    ).toBeInTheDocument();

    const removeButton = screen.getByRole('button', {
      name: 'Quitar Bitcoin de favoritos',
    });

    expect(removeButton).toHaveAttribute('aria-pressed', 'true');

    await user.click(removeButton);

    expect(
      screen.getByText('Favoritos seleccionados: 0')
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', {
        name: 'Agregar Bitcoin de favoritos',
      })
    ).toHaveAttribute('aria-pressed', 'false');
  });
});