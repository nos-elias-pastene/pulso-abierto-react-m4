import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
  afterEach,
} from 'vitest';

import { getCryptoPrices } from '../services/cryptoService';

const fetchMock = vi.fn();

describe('Servicio de precios CoinGecko', () => {
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('consulta correctamente los precios de las criptomonedas', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        bitcoin: { usd: 45000 },
        ethereum: { usd: 1400 },
        solana: { usd: 58 },
      }),
    });

    const result = await getCryptoPrices();

    expect(result).toHaveLength(3);

    expect(result[0]).toEqual({
      id: 'bitcoin',
      name: 'Bitcoin',
      symbol: 'BTC',
      icon: '₿',
      price: 45000,
    });

    expect(result[1].price).toBe(1400);
    expect(result[2].price).toBe(58);
  });

  it('utiliza la URL correcta de CoinGecko', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({}),
    });

    await getCryptoPrices();

    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd'
    );
  });

  it('maneja respuestas HTTP incorrectas', async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: 500,
    });

    await expect(getCryptoPrices()).rejects.toThrow(
      'No fue posible consultar los precios.'
    );
  });

  it('maneja errores de conexión a internet', async () => {
    fetchMock.mockRejectedValue(
      new Error('Error de conexión')
    );

    await expect(getCryptoPrices()).rejects.toThrow(
      'Error de conexión'
    );
  });

  it('devuelve una lista vacía cuando no existen precios', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({}),
    });

    const result = await getCryptoPrices();

    expect(result).toEqual([]);
  });

  it('ignora criptomonedas con precios no numéricos', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        bitcoin: { usd: 45000 },
        ethereum: { usd: 'incorrecto' },
        solana: { usd: null },
      }),
    });

    const result = await getCryptoPrices();

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('bitcoin');
    expect(result[0].price).toBe(45000);
  });

  it('maneja respuestas con datos parciales', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        solana: { usd: 58 },
      }),
    });

    const result = await getCryptoPrices();

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('solana');
    expect(result[0].price).toBe(58);
  });
});