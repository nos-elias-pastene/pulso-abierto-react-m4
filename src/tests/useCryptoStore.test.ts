import { beforeEach, describe, expect, it } from 'vitest';
import { useCryptoStore } from '../store/useCryptoStore';

describe('Store global de favoritos', () => {
  beforeEach(() => {
    localStorage.clear();
    useCryptoStore.getState().clearFavorites();
  });

  it('agrega una criptomoneda a favoritos', () => {
    useCryptoStore.getState().toggleFavorite('bitcoin');

    expect(useCryptoStore.getState().favorites)
      .toContain('bitcoin');
  });

  it('elimina una criptomoneda de favoritos', () => {
    useCryptoStore.getState().toggleFavorite('bitcoin');
    useCryptoStore.getState().toggleFavorite('bitcoin');

    expect(useCryptoStore.getState().favorites)
      .not.toContain('bitcoin');
  });

  it('permite almacenar varios favoritos', () => {
    useCryptoStore.getState().toggleFavorite('bitcoin');
    useCryptoStore.getState().toggleFavorite('solana');

    expect(useCryptoStore.getState().favorites)
      .toEqual(['bitcoin', 'solana']);
  });

  it('permite limpiar todos los favoritos', () => {
    useCryptoStore.getState().toggleFavorite('bitcoin');
    useCryptoStore.getState().toggleFavorite('ethereum');
    useCryptoStore.getState().clearFavorites();

    expect(useCryptoStore.getState().favorites)
      .toEqual([]);
  });

  it('persiste los favoritos en localStorage', () => {
    useCryptoStore.getState().toggleFavorite('bitcoin');

    const stored = localStorage.getItem(
      'pulso-abierto-favorites'
    );

    expect(stored).not.toBeNull();
    expect(JSON.parse(stored!).state.favorites)
      .toContain('bitcoin');
  });
});