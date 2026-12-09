import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import CryptoCard from '../components/CryptoCard';
import type { Crypto } from '../types/crypto';

const bitcoin = {
  id: 'bitcoin',
  name: 'Bitcoin',
  symbol: 'BTC',
  price: 45000,
  icon: '₿',
} satisfies Crypto;

function renderCard(isFavorite = false) {
  const onToggleFavorite = vi.fn();

  render(
    <MemoryRouter>
      <CryptoCard
        crypto={bitcoin}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
      />
    </MemoryRouter>
  );

  return onToggleFavorite;
}

describe('Componente CryptoCard', () => {
  it('muestra el nombre y símbolo de la criptomoneda', () => {
    renderCard();

    expect(screen.getByText('Bitcoin')).toBeInTheDocument();
    expect(screen.getByText('BTC')).toBeInTheDocument();
  });

  it('muestra el precio en dólares estadounidenses', () => {
    renderCard();

    expect(screen.getByText('$45,000.00')).toBeInTheDocument();
    expect(screen.getByText('USD')).toBeInTheDocument();
  });

  it('permite agregar una criptomoneda a favoritos', async () => {
    const user = userEvent.setup();
    const onToggleFavorite = renderCard();

    const button = screen.getByRole('button', {
      name: 'Agregar Bitcoin de favoritos',
    });

    await user.click(button);

    expect(onToggleFavorite).toHaveBeenCalledWith('bitcoin');
  });

  it('representa correctamente el estado de favorito', () => {
    renderCard(true);

    const button = screen.getByRole('button', {
      name: 'Quitar Bitcoin de favoritos',
    });

    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toHaveTextContent('★');
  });

  it('permite quitar una criptomoneda de favoritos', async () => {
    const user = userEvent.setup();
    const onToggleFavorite = renderCard(true);

    await user.click(
      screen.getByRole('button', {
        name: 'Quitar Bitcoin de favoritos',
      })
    );

    expect(onToggleFavorite).toHaveBeenCalledWith('bitcoin');
  });

  it('genera correctamente el enlace al detalle', () => {
    renderCard();

    expect(
      screen.getByRole('link', { name: /ver detalle/i })
    ).toHaveAttribute('href', '/crypto/bitcoin');
  });

  it('permite activar favoritos mediante el teclado', async () => {
    const user = userEvent.setup();
    const onToggleFavorite = renderCard();

    await user.tab();

    expect(screen.getByRole('button')).toHaveFocus();

    await user.keyboard('{Enter}');

    expect(onToggleFavorite).toHaveBeenCalledWith('bitcoin');
  });
});